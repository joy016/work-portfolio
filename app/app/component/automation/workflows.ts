/**
 * AI Recruitment Hub: n8n workflow showcase data.
 *
 * Everything shown in the "Behind the UI: Automation" section comes from this
 * file: tabs, pipeline strip, nodes, edges, tooltips, captions and playback.
 * To add a fifth workflow, append an entry to `workflows` (and, if it belongs
 * in the hiring pipeline strip, add its id to `pipeline`).
 *
 * Positions are in diagram pixels (nodes are ~210px wide, ~64px tall).
 * No real URLs, credentials or email addresses: labels only.
 */

export type NodeKind =
  | "trigger"
  | "http"
  | "ai"
  | "code"
  | "logic"
  | "transform"
  | "email"
  | "calendar";

/** Icon keys understood by the diagram (see ICONS in WorkflowDiagram.tsx). */
export type IconKey =
  | "webhook"
  | "download"
  | "pdf"
  | "if"
  | "switch"
  | "openai"
  | "code"
  | "edit"
  | "send"
  | "gmail"
  | "calendar";

/** Edge color: a branch/route name, or "default" for the site purple. */
export type EdgeTone =
  | "default"
  | "true"
  | "false"
  | "interview"
  | "offer"
  | "onboarding";

export interface WorkflowNodeDef {
  id: string;
  kind: NodeKind;
  icon: IconKey;
  label: string;
  subtitle: string;
  /** One plain-English line for non-technical readers (shown as tooltip). */
  description: string;
  position: { x: number; y: number };
  /** Extra output handles (If / Switch). Omit for a single output. */
  outputs?: string[];
}

export interface WorkflowEdgeDef {
  id: string;
  source: string;
  target: string;
  /** Which output of the source node (must match an entry in `outputs`). */
  sourceHandle?: string;
  label?: string;
  tone?: EdgeTone;
  dashed?: boolean;
}

export interface Workflow {
  id: string;
  /** Tab text */
  tabLabel: string;
  /** Text in the "Hiring pipeline" strip */
  pipelineLabel: string;
  /** Caption under the diagram */
  caption: string;
  /** Which part of the app starts this workflow */
  triggeredBy: string;
  /** Below this container width (px) the diagram scrolls sideways instead of shrinking. */
  minWidth: number;
  nodes: WorkflowNodeDef[];
  edges: WorkflowEdgeDef[];
  /**
   * Execution playback. Each run is a list of stages; each stage is a list of
   * edge ids that animate at the same time. Runs play one after another, then loop.
   */
  runs: string[][][];
}

const X = 250; // horizontal spacing between columns

export const workflows: Workflow[] = [
  // ── Tab 1: AI Screening (hero workflow) ───────────────────────────────────
  {
    id: "screening",
    tabLabel: "AI Screening",
    pipelineLabel: "AI Screening",
    caption:
      "When a candidate applies, their resume is downloaded and read. If the text is readable, OpenAI scores it against the job and the result is sent back to the app. If not, the application is flagged for a recruiter to review by hand.",
    triggeredBy: "A new candidate submitting an application in the Recruitment Hub",
    minWidth: 900,
    nodes: [
      {
        id: "webhook",
        kind: "trigger",
        icon: "webhook",
        label: "Webhook",
        subtitle: "POST · new candidate",
        description: "Starts the moment a new candidate applies in the app.",
        position: { x: 0, y: 110 },
      },
      {
        id: "download",
        kind: "http",
        icon: "download",
        label: "Download Resume",
        subtitle: "HTTP Request",
        description: "Fetches the candidate's resume file.",
        position: { x: X, y: 110 },
      },
      {
        id: "extract",
        kind: "transform",
        icon: "pdf",
        label: "Extract Resume",
        subtitle: "Extract From PDF",
        description: "Automatically reads the resume PDF and pulls out the text.",
        position: { x: X * 2, y: 110 },
      },
      {
        id: "if",
        kind: "logic",
        icon: "if",
        label: "If",
        subtitle: "Is the resume readable?",
        description: "Checks whether any usable text came out of the resume.",
        position: { x: X * 3, y: 104 },
        outputs: ["true", "false"],
      },
      {
        id: "ai",
        kind: "ai",
        icon: "openai",
        label: "Message a model",
        subtitle: "OpenAI · analyze resume",
        description: "AI reads the resume and rates how well it fits the job.",
        position: { x: X * 4, y: 0 },
      },
      {
        id: "format",
        kind: "code",
        icon: "code",
        label: "Code in JavaScript",
        subtitle: "Format result",
        description: "Tidies the AI's answer into a clear score and summary.",
        position: { x: X * 5, y: 0 },
      },
      {
        id: "send",
        kind: "http",
        icon: "send",
        label: "HTTP Request",
        subtitle: "Send result to app",
        description: "Sends the screening result back to the recruiter's dashboard.",
        position: { x: X * 6, y: 0 },
      },
      {
        id: "flag",
        kind: "transform",
        icon: "edit",
        label: "Edit Fields",
        subtitle: "Flag as unreadable",
        description: "Marks the application so a recruiter checks it by hand.",
        position: { x: X * 4, y: 220 },
      },
      {
        id: "fallback",
        kind: "http",
        icon: "send",
        label: "HTTP Request",
        subtitle: "Send fallback result",
        description: "Lets the app know this resume needs a human review.",
        position: { x: X * 5, y: 220 },
      },
    ],
    edges: [
      { id: "s1", source: "webhook", target: "download" },
      { id: "s2", source: "download", target: "extract" },
      { id: "s3", source: "extract", target: "if" },
      { id: "s4", source: "if", sourceHandle: "true", target: "ai", label: "true", tone: "true" },
      { id: "s5", source: "ai", target: "format", tone: "true" },
      { id: "s6", source: "format", target: "send", tone: "true" },
      { id: "s7", source: "if", sourceHandle: "false", target: "flag", label: "false", tone: "false", dashed: true },
      { id: "s8", source: "flag", target: "fallback", tone: "false", dashed: true },
    ],
    // Run 1: readable resume (TRUE branch). Run 2: unreadable (FALSE branch).
    runs: [
      [["s1"], ["s2"], ["s3"], ["s4"], ["s5"], ["s6"]],
      [["s1"], ["s2"], ["s3"], ["s7"], ["s8"]],
    ],
  },

  // ── Tab 2: Candidate Events ───────────────────────────────────────────────
  {
    id: "events",
    tabLabel: "Candidate Events",
    pipelineLabel: "Candidate Events",
    caption:
      "When a recruiter moves a candidate forward, the event is routed by type and the right Google Calendar event is created automatically: an interview, a job offer meeting, or an onboarding session.",
    triggeredBy: "A recruiter changing a candidate's stage in the Recruitment Hub",
    minWidth: 640,
    nodes: [
      {
        id: "webhook",
        kind: "trigger",
        icon: "webhook",
        label: "Candidate Event Webhook",
        subtitle: "POST",
        description: "Starts when a candidate moves to a new hiring stage.",
        position: { x: 0, y: 120 },
      },
      {
        id: "switch",
        kind: "logic",
        icon: "switch",
        label: "Event Switch",
        subtitle: "Mode: Rules",
        description: "Looks at the event type and sends it down the matching path.",
        position: { x: 280, y: 106 },
        outputs: ["interview", "offer", "onboarding"],
      },
      {
        id: "interview",
        kind: "calendar",
        icon: "calendar",
        label: "Interview Calendar",
        subtitle: "Google Calendar · create event",
        description: "Books the interview in the shared calendar.",
        position: { x: 600, y: 0 },
      },
      {
        id: "offer",
        kind: "calendar",
        icon: "calendar",
        label: "Job Offer Calendar",
        subtitle: "Google Calendar · create event",
        description: "Schedules the job offer meeting.",
        position: { x: 600, y: 120 },
      },
      {
        id: "onboarding",
        kind: "calendar",
        icon: "calendar",
        label: "Onboarding Calendar",
        subtitle: "Google Calendar · create event",
        description: "Puts the new hire's first-day onboarding on the calendar.",
        position: { x: 600, y: 240 },
      },
    ],
    edges: [
      { id: "e1", source: "webhook", target: "switch" },
      { id: "e2", source: "switch", sourceHandle: "interview", target: "interview", label: "Interview", tone: "interview" },
      { id: "e3", source: "switch", sourceHandle: "offer", target: "offer", label: "Job Offer", tone: "offer" },
      { id: "e4", source: "switch", sourceHandle: "onboarding", target: "onboarding", label: "Onboarding", tone: "onboarding" },
    ],
    // Each route plays one after another so the routing logic is obvious.
    runs: [[["e1"], ["e2"], ["e3"], ["e4"]]],
  },

  // ── Tab 3: Application Form ───────────────────────────────────────────────
  {
    id: "application-form",
    tabLabel: "Application Form",
    pipelineLabel: "Application Form",
    caption:
      "When a recruiter invites someone to apply, the candidate instantly receives an email with a link to the application form.",
    triggeredBy: "A recruiter clicking \"Send application form\" in the Recruitment Hub",
    minWidth: 0,
    nodes: [
      {
        id: "webhook",
        kind: "trigger",
        icon: "webhook",
        label: "Application Form Webhook",
        subtitle: "POST",
        description: "Starts when a recruiter invites a candidate to apply.",
        position: { x: 0, y: 0 },
      },
      {
        id: "gmail",
        kind: "email",
        icon: "gmail",
        label: "Email Application Form",
        subtitle: "Gmail · send message",
        description: "Emails the candidate a link to the application form.",
        position: { x: 300, y: 0 },
      },
    ],
    edges: [{ id: "f1", source: "webhook", target: "gmail" }],
    runs: [[["f1"]]],
  },

  // ── Tab 4: User Activation ────────────────────────────────────────────────
  {
    id: "activation",
    tabLabel: "User Activation",
    pipelineLabel: "User Activation",
    caption:
      "When a new team member's account is created, they get a one-time activation email so they can set their password and sign in.",
    triggeredBy: "An admin creating a new user account in the Recruitment Hub",
    minWidth: 0,
    nodes: [
      {
        id: "webhook",
        kind: "trigger",
        icon: "webhook",
        label: "Webhook",
        subtitle: "POST · new user",
        description: "Starts when a new user account is created.",
        position: { x: 0, y: 0 },
      },
      {
        id: "gmail",
        kind: "email",
        icon: "gmail",
        label: "Send a message",
        subtitle: "Gmail · activation email",
        description: "Sends a one-time link so the new user can activate their account.",
        position: { x: 300, y: 0 },
      },
    ],
    edges: [{ id: "a1", source: "webhook", target: "gmail" }],
    runs: [[["a1"]]],
  },
];

/** Order of the "Hiring pipeline" overview strip (workflow ids). */
export const pipeline = ["application-form", "screening", "events", "activation"];

/** Problem / Solution / Result copy (placeholder numbers, edit freely). */
export const caseStudy = {
  project: "AI Recruitment Hub",
  problem:
    "Recruiters spent hours opening resumes, scheduling interviews and sending follow-up emails by hand. Strong candidates waited days for a reply.",
  solution:
    "I connected the app to n8n workflows that screen resumes with OpenAI, route hiring events to Google Calendar and send emails automatically.",
  result:
    "Screening time dropped from about XX minutes to under X minutes per candidate, and XX% of scheduling now happens without manual work.",
};

export const techChips = [
  "n8n",
  "Webhooks",
  "OpenAI API",
  "Gmail",
  "Google Calendar",
  "REST API",
  "JavaScript",
  "Docker",
];

/** Placeholder links: replace with your real case study / repository. */
export const links = {
  caseStudy: "#",
  github: "#",
};
