"use client";

import "@xyflow/react/dist/style.css";
import "./workflow-diagram.css";

import {
  Background,
  BackgroundVariant,
  BaseEdge,
  EdgeLabelRenderer,
  getBezierPath,
  Handle,
  Position,
  ReactFlow,
  type Edge,
  type EdgeProps,
  type Node,
  type NodeProps,
  type ReactFlowInstance,
} from "@xyflow/react";
import { useReducedMotion } from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { IconType } from "react-icons";
import {
  LuCalendarPlus,
  LuCheck,
  LuCode,
  LuFileDown,
  LuFileText,
  LuGitBranch,
  LuPause,
  LuPlay,
  LuRotateCcw,
  LuSend,
  LuSplit,
  LuSquarePen,
  LuWebhook,
} from "react-icons/lu";
import { SiGmail, SiOpenai } from "react-icons/si";
import type {
  EdgeTone,
  IconKey,
  Workflow,
  WorkflowEdgeDef,
  WorkflowNodeDef,
} from "./workflows";

// ── Timing (ms) ──────────────────────────────────────────────────────────────
const TRIGGER_MS = 700; // trigger node "fires"
const STEP_MS = 1200; // dot travels along one edge
const HOLD_MS = 1800; // pause on the finished run before looping

// ── Static maps (module level so React Flow never sees new objects) ─────────
const ICONS: Record<IconKey, IconType> = {
  webhook: LuWebhook,
  download: LuFileDown,
  pdf: LuFileText,
  if: LuGitBranch,
  switch: LuSplit,
  openai: SiOpenai,
  code: LuCode,
  edit: LuSquarePen,
  send: LuSend,
  gmail: SiGmail,
  calendar: LuCalendarPlus,
};

/** Chakra token path -> CSS variable, e.g. "flow.kind.ai" -> var(--chakra-colors-flow-kind-ai) */
const tokenVar = (path: string) =>
  `var(--chakra-colors-${path.replace(/\./g, "-")})`;

const toneColor = (tone: EdgeTone = "default") =>
  tone === "default" ? tokenVar("flow.accent") : tokenVar(`flow.branch.${tone}`);

// ── Playback model ───────────────────────────────────────────────────────────
type NodeStatus = "idle" | "active" | "done";
type EdgeStatus = "idle" | "running" | "done";
/** stage -1 = trigger firing, 0..n-1 = edges of that stage running, n = finished hold */
type PlayState = { run: number; stage: number };
const START: PlayState = { run: 0, stage: -1 };

function durationFor(wf: Workflow, s: PlayState) {
  if (s.stage < 0) return TRIGGER_MS;
  if (s.stage >= wf.runs[s.run].length) return HOLD_MS;
  return STEP_MS;
}

function nextState(wf: Workflow, s: PlayState): PlayState {
  if (s.stage < wf.runs[s.run].length) return { run: s.run, stage: s.stage + 1 };
  return { run: (s.run + 1) % wf.runs.length, stage: -1 };
}

function computeStatuses(wf: Workflow, s: PlayState, complete: boolean) {
  const nodes = new Map<string, NodeStatus>();
  const edges = new Map<string, EdgeStatus>();
  if (complete) {
    wf.nodes.forEach((n) => nodes.set(n.id, "done"));
    wf.edges.forEach((e) => edges.set(e.id, "done"));
    return { nodes, edges };
  }
  const stages = wf.runs[s.run];
  const edgeById = new Map(wf.edges.map((e) => [e.id, e]));
  const trigger = edgeById.get(stages[0]?.[0])?.source;
  if (trigger) nodes.set(trigger, s.stage < 0 ? "active" : "done");
  stages.forEach((ids, i) => {
    ids.forEach((id) => {
      const e = edgeById.get(id);
      if (!e) return;
      if (i < s.stage) {
        edges.set(id, "done");
        // targets of the stage that just finished glow; earlier ones are done
        nodes.set(e.target, i === s.stage - 1 ? "active" : "done");
      } else if (i === s.stage) {
        edges.set(id, "running");
      }
    });
  });
  return { nodes, edges };
}

// ── Tooltip (shared by all nodes via context) ───────────────────────────────
type TooltipApi = {
  show: (def: WorkflowNodeDef, el: HTMLElement) => void;
  hide: (id: string) => void;
  toggle: (def: WorkflowNodeDef, el: HTMLElement) => void;
};
const TooltipContext = createContext<TooltipApi | null>(null);

type TooltipState = {
  id: string;
  text: string;
  left: number;
  top: number;
  below: boolean;
} | null;

// ── Custom node ──────────────────────────────────────────────────────────────
type FlowNodeData = { def: WorkflowNodeDef; status: NodeStatus; playing: boolean };
type FlowNode = Node<FlowNodeData, "workflow">;

function WorkflowNode({ data }: NodeProps<FlowNode>) {
  const { def, status, playing } = data;
  const tooltip = useContext(TooltipContext);
  const pointerType = useRef<string>("mouse");
  const Icon = ICONS[def.icon];
  const outputs = def.outputs ?? ["out"];
  const isTrigger = def.kind === "trigger";

  return (
    <div
      className={[
        "wf-node",
        `wf-node--${status}`,
        isTrigger ? "wf-node--trigger" : "",
        playing && status === "idle" ? "wf-node--dim" : "",
      ].join(" ")}
      style={
        {
          "--wf-accent": tokenVar(`flow.kind.${def.kind}`),
          minHeight: outputs.length > 1 ? 40 + outputs.length * 18 : undefined,
        } as CSSProperties
      }
      role="button"
      tabIndex={0}
      // name comes from the visible label + subtitle; the explanation is the description
      aria-describedby={`wf-desc-${def.id}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          tooltip?.toggle(def, e.currentTarget);
        } else if (e.key === "Escape") {
          tooltip?.hide(def.id);
        }
      }}
      onPointerDown={(e) => (pointerType.current = e.pointerType)}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") tooltip?.show(def, e.currentTarget);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") tooltip?.hide(def.id);
      }}
      onClick={(e) => {
        // touch / pen: tap toggles the tooltip (mouse already uses hover)
        if (pointerType.current !== "mouse") tooltip?.toggle(def, e.currentTarget);
      }}
      onFocus={(e) => {
        // keyboard focus only; a tap also focuses but is handled by onClick
        if (e.currentTarget.matches(":focus-visible")) tooltip?.show(def, e.currentTarget);
      }}
      onBlur={() => tooltip?.hide(def.id)}
    >
      {!isTrigger && (
        <Handle type="target" position={Position.Left} isConnectable={false} />
      )}

      <span className="wf-node__icon" aria-hidden>
        <Icon />
      </span>
      <span className="wf-node__text">
        <span className="wf-node__label">{def.label}</span>
        <span className="wf-node__sub">{def.subtitle}</span>
      </span>
      <span id={`wf-desc-${def.id}`} className="wf-sr-only">
        {def.description}
      </span>

      {status !== "idle" && (
        <span className="wf-node__check" aria-hidden>
          <LuCheck />
        </span>
      )}

      {outputs.map((out, i) => (
        <Handle
          key={out}
          id={def.outputs ? out : undefined}
          type="source"
          position={Position.Right}
          isConnectable={false}
          style={{ top: `${((i + 1) / (outputs.length + 1)) * 100}%` }}
        />
      ))}
    </div>
  );
}

// ── Custom animated edge ─────────────────────────────────────────────────────
type FlowEdgeData = {
  def: WorkflowEdgeDef;
  status: EdgeStatus;
  animate: boolean; // false when reduced motion is on
  dotKey: string; // changes every time the dot must restart
};
type FlowEdge = Edge<FlowEdgeData, "workflow">;

function TravelDot({ path, color }: { path: string; color: string }) {
  const motionRef = useRef<SVGAnimateMotionElement>(null);
  // Dynamically inserted SMIL animations must be started explicitly.
  useEffect(() => {
    motionRef.current?.beginElement();
  }, []);
  return (
    <g className="wf-dot" style={{ color }}>
      <circle r={10} className="wf-dot__halo" />
      <circle r={4.5} className="wf-dot__core" />
      <animateMotion
        ref={motionRef}
        path={path}
        dur={`${STEP_MS}ms`}
        begin="indefinite"
        fill="freeze"
        calcMode="spline"
        keyTimes="0;1"
        keyPoints="0;1"
        keySplines="0.45 0 0.25 1"
      />
    </g>
  );
}

function WorkflowEdge(props: EdgeProps<FlowEdge>) {
  const { id, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, data } = props;
  const [path, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });
  if (!data) return null;
  const { def, status, animate, dotKey } = data;
  const color = toneColor(def.tone);
  const lit = status !== "idle";

  return (
    <>
      <BaseEdge
        id={id}
        path={path}
        className="wf-edge"
        style={{
          stroke: lit ? color : tokenVar("flow.edge"),
          strokeDasharray: def.dashed ? "7 6" : undefined,
        }}
      />
      {animate && (
        <path
          d={path}
          fill="none"
          className={`wf-edge-flow ${status === "running" ? "wf-edge-flow--running" : ""}`}
          style={{ stroke: color, opacity: lit ? 0.9 : 0.3 }}
        />
      )}
      {animate && status === "running" && (
        <TravelDot key={dotKey} path={path} color={color} />
      )}
      {def.label && (
        <EdgeLabelRenderer>
          <div
            className={`wf-edge-label nodrag nopan ${lit ? "wf-edge-label--lit" : ""}`}
            style={{
              transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
              color,
            }}
          >
            {def.label}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
}

const nodeTypes = { workflow: WorkflowNode };
const edgeTypes = { workflow: WorkflowEdge };
// Explicit px padding: a bare number was not applied in @xyflow/react v13,
// which left the diagram flush against the canvas edge.
const fitViewOptions = { padding: "28px" as const, maxZoom: 1 };

// Canvas sizing: the canvas takes the diagram's own aspect ratio (clamped in CSS),
// so it never shows a large empty band above/below the nodes.
const NODE_W = 210;
const nodeHeight = (def: WorkflowNodeDef) =>
  def.outputs && def.outputs.length > 1 ? 40 + def.outputs.length * 18 : 64;
function canvasAspect(wf: Workflow) {
  const xs = wf.nodes.map((n) => n.position.x);
  const ys = wf.nodes.map((n) => n.position.y);
  const w = Math.max(...xs.map((x) => x + NODE_W)) - Math.min(...xs);
  const h = Math.max(...wf.nodes.map((n) => n.position.y + nodeHeight(n))) - Math.min(...ys);
  const PAD = 90; // room for padding, labels and success checks
  return `${w + PAD} / ${h + PAD}`;
}
const proOptions = { hideAttribution: false };

// ── Diagram ──────────────────────────────────────────────────────────────────
export default function WorkflowDiagram({ workflow }: { workflow: Workflow }) {
  const reducedMotion = useReducedMotion() ?? false;
  const [play, setPlay] = useState<PlayState>(START);
  const [playId, setPlayId] = useState(0); // bumps on Replay to restart dots
  const [userPaused, setUserPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [tooltip, setTooltip] = useState<TooltipState>(null);
  const paused = userPaused || hoverPaused;

  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const flowRef = useRef<ReactFlowInstance<FlowNode, FlowEdge> | null>(null);
  const remainingRef = useRef<number | null>(null);
  const tooltipIdRef = useRef<string | null>(null);

  // ── Scheduler: advance one stage at a time; pausing keeps the remaining time
  useEffect(() => {
    if (reducedMotion || paused) return;
    const total = remainingRef.current ?? durationFor(workflow, play);
    const startedAt = performance.now();
    let fired = false;
    const timer = window.setTimeout(() => {
      fired = true;
      remainingRef.current = null;
      setPlay((s) => nextState(workflow, s));
    }, total);
    return () => {
      window.clearTimeout(timer);
      if (!fired) remainingRef.current = Math.max(0, total - (performance.now() - startedAt));
    };
  }, [workflow, play, paused, reducedMotion]);

  // Freeze / resume the SMIL dots together with the scheduler
  useEffect(() => {
    canvasRef.current?.querySelectorAll("svg").forEach((svg) => {
      if (paused) svg.pauseAnimations();
      else svg.unpauseAnimations();
    });
  }, [paused, play]);

  const replay = () => {
    remainingRef.current = null;
    setPlay(START);
    setPlayId((n) => n + 1);
    setUserPaused(false);
  };

  // ── Build React Flow nodes / edges from data + playback state
  const { nodes, edges } = useMemo(() => {
    const st = computeStatuses(workflow, play, reducedMotion);
    const playing = !reducedMotion;
    const nodes: FlowNode[] = workflow.nodes.map((def) => ({
      id: def.id,
      type: "workflow",
      position: def.position,
      data: { def, status: st.nodes.get(def.id) ?? "idle", playing },
    }));
    const edges: FlowEdge[] = workflow.edges.map((def) => ({
      id: def.id,
      type: "workflow",
      source: def.source,
      target: def.target,
      sourceHandle: def.sourceHandle,
      data: {
        def,
        status: st.edges.get(def.id) ?? "idle",
        animate: !reducedMotion,
        dotKey: `${playId}-${play.run}-${play.stage}`,
      },
    }));
    return { nodes, edges };
  }, [workflow, play, playId, reducedMotion]);

  // ── Tooltip positioning (relative to the wrapper, clamped inside it)
  const tooltipApi = useMemo<TooltipApi>(() => {
    const show = (def: WorkflowNodeDef, el: HTMLElement) => {
      const wrap = wrapperRef.current;
      if (!wrap) return;
      const w = wrap.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      const half = Math.min(130, w.width / 2 - 8);
      const center = r.left + r.width / 2 - w.left;
      const below = r.top - w.top < 90;
      setTooltip({
        id: def.id,
        text: def.description,
        left: Math.min(Math.max(center, half + 8), w.width - half - 8),
        top: below ? r.bottom - w.top + 10 : r.top - w.top - 10,
        below,
      });
    };
    return {
      show,
      hide: (id) => setTooltip((t) => (t?.id === id ? null : t)),
      toggle: (def, el) => {
        if (tooltipIdRef.current === def.id) setTooltip(null);
        else show(def, el);
      },
    };
  }, []);
  useEffect(() => {
    tooltipIdRef.current = tooltip?.id ?? null;
  }, [tooltip]);

  // Close a tapped tooltip when tapping anywhere outside the diagram
  useEffect(() => {
    if (!tooltip) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapperRef.current?.contains(e.target as globalThis.Node)) setTooltip(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [tooltip]);

  // Keep the diagram fitted when its container is resized
  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => flowRef.current?.fitView(fitViewOptions));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const onInit = useCallback((inst: ReactFlowInstance<FlowNode, FlowEdge>) => {
    flowRef.current = inst;
  }, []);

  const stepsId = `wf-steps-${workflow.id}`;
  let statusText = "Running";
  if (reducedMotion) statusText = "Static view (reduced motion)";
  else if (userPaused) statusText = "Paused";
  else if (hoverPaused) statusText = "Paused while hovering";

  return (
    <TooltipContext.Provider value={tooltipApi}>
      <div
        ref={wrapperRef}
        className="wf-wrapper"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHoverPaused(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHoverPaused(false)}
      >
        {/* Toolbar */}
        <div className="wf-toolbar">
          <span className="wf-toolbar__status" aria-live="polite">
            {statusText}
          </span>
          {!reducedMotion && (
            <span className="wf-toolbar__buttons">
              <button type="button" className="wf-btn" onClick={replay}>
                <LuRotateCcw aria-hidden /> Replay
              </button>
              <button
                type="button"
                className="wf-btn"
                onClick={() => setUserPaused((p) => !p)}
                aria-pressed={userPaused}
                aria-label={userPaused ? "Play animation" : "Pause animation"}
              >
                {userPaused ? <LuPlay aria-hidden /> : <LuPause aria-hidden />}
                {userPaused ? "Play" : "Pause"}
              </button>
            </span>
          )}
        </div>

        {/* Diagram: scrolls sideways inside its own box on narrow screens */}
        <div
          className="wf-scroll"
          onScroll={() => setTooltip(null)}
        >
          <div
            ref={canvasRef}
            className={`wf-canvas ${paused ? "wf-canvas--paused" : ""}`}
            style={{ minWidth: workflow.minWidth || undefined, aspectRatio: canvasAspect(workflow) }}
            role="group"
            aria-label={`${workflow.tabLabel} workflow diagram`}
            aria-describedby={stepsId}
          >
            <ReactFlow<FlowNode, FlowEdge>
              nodes={nodes}
              edges={edges}
              nodeTypes={nodeTypes}
              edgeTypes={edgeTypes}
              onInit={onInit}
              onPaneClick={() => setTooltip(null)}
              forceColorMode="dark" // canvas stays dark in both site themes
              fitView
              fitViewOptions={fitViewOptions}
              minZoom={0.3}
              maxZoom={1}
              // static diagram: never hijack scrolling or touch gestures
              nodesDraggable={false}
              nodesConnectable={false}
              elementsSelectable={false}
              nodesFocusable={false}
              edgesFocusable={false}
              panOnDrag={false}
              panOnScroll={false}
              zoomOnScroll={false}
              zoomOnPinch={false}
              zoomOnDoubleClick={false}
              preventScrolling={false}
              proOptions={proOptions}
            >
              <Background variant={BackgroundVariant.Dots} gap={20} size={1.4} />
            </ReactFlow>
          </div>
        </div>

        {tooltip && (
          <div
            role="tooltip"
            className={`wf-tooltip ${tooltip.below ? "wf-tooltip--below" : ""}`}
            style={{ left: tooltip.left, top: tooltip.top }}
          >
            {tooltip.text}
          </div>
        )}

        {/* Screen-reader version of the workflow */}
        <div id={stepsId} className="wf-sr-only">
          <p>Workflow steps:</p>
          <ol>
            {workflow.nodes.map((n) => {
              const outgoing = workflow.edges.filter((e) => e.source === n.id);
              const next = outgoing
                .map((e) => {
                  const target = workflow.nodes.find((t) => t.id === e.target);
                  return `${e.label ? `if ${e.label}, ` : ""}goes to ${target?.label} (${target?.subtitle})`;
                })
                .join("; ");
              return (
                <li key={n.id}>
                  {n.label} ({n.subtitle}): {n.description}
                  {next ? ` Then ${next}.` : " End of workflow."}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </TooltipContext.Provider>
  );
}
