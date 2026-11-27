"use client";

import { Box, Button, Flex, Grid, Text, chakra } from "@chakra-ui/react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import dynamic from "next/dynamic";
import { useRef, useState, type KeyboardEvent } from "react";
import { LuArrowRight, LuCircleAlert, LuExternalLink, LuGithub, LuLightbulb, LuTrendingUp } from "react-icons/lu";
import { caseStudy, links, pipeline, techChips, workflows } from "./automation/workflows";
import { Reveal, Section, SectionHeading } from "./ui/Section";

function DiagramPlaceholder() {
  return (
    <Box
      minH="300px"
      borderRadius="card"
      bg="flow.canvas"
      border="1px solid"
      borderColor="flow.border"
      display="grid"
      placeItems="center"
      color="flow.subtext"
      textStyle="label"
    >
      Loading workflow…
    </Box>
  );
}

// React Flow measures the DOM, so render it on the client only (no hydration mismatch).
// It is also only requested once the section is near the viewport (see `near` below),
// so it never weighs on the initial page load.
const WorkflowDiagram = dynamic(() => import("./automation/WorkflowDiagram"), {
  ssr: false,
  loading: DiagramPlaceholder,
});

const psr = [
  { label: "Problem", text: caseStudy.problem, icon: LuCircleAlert, color: "warm.fg", bg: "warm.subtle" },
  { label: "Solution", text: caseStudy.solution, icon: LuLightbulb, color: "accent.fg", bg: "accent.subtle" },
  { label: "Result", text: caseStudy.result, icon: LuTrendingUp, color: "status.success", bg: "status.successBg" },
];

const Automation = () => {
  const reduced = useReducedMotion();
  const [activeId, setActiveId] = useState(workflows[0].id);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const panelRef = useRef<HTMLDivElement>(null);
  const near = useInView(panelRef, { once: true, margin: "600px 0px" });
  const active = workflows.find((w) => w.id === activeId) ?? workflows[0];

  // Roving focus for the tablist: ←/→ move, Home/End jump; selection follows focus
  const onTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = workflows.findIndex((w) => w.id === activeId);
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % workflows.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + workflows.length) % workflows.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = workflows.length - 1;
    if (next < 0) return;
    e.preventDefault();
    const id = workflows[next].id;
    setActiveId(id);
    tabRefs.current[id]?.focus();
  };

  return (
    <Section id="automation" labelledBy="automation-title">
      <SectionHeading
        id="automation-title"
        eyebrow={caseStudy.project}
        title="Behind the UI: Automation"
        subtitle="The n8n workflows that run behind the app."
      />

      {/* ── Problem / Solution / Result ── */}
      <Grid templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }} gap={{ base: "4", md: "5" }} mb="clamp(2rem, 1.5rem + 2vw, 3rem)">
        {psr.map(({ label, text, icon: Icon, color, bg }, i) => (
          <Reveal key={label} delay={i * 0.08} h="100%">
            <Box
              h="100%"
              p={{ base: "5", md: "6" }}
              borderRadius="card"
              bg="surface.card"
              border="1px solid"
              borderColor="line.subtle"
              boxShadow="elev.sm"
            >
              <Flex align="center" gap="2.5" mb="3">
                <Box display="grid" placeItems="center" w="36px" h="36px" borderRadius="control" bg={bg} color={color} fontSize="18px">
                  <Icon aria-hidden />
                </Box>
                <Text as="h3" textStyle="eyebrow" fontSize="13px" color={color}>
                  {label}
                </Text>
              </Flex>
              <Text textStyle="body" color="text.body">
                {text}
              </Text>
            </Box>
          </Reveal>
        ))}
      </Grid>

      <Reveal>
        {/* ── Hiring pipeline overview strip ── */}
        <Text as="h3" textStyle="eyebrow" fontSize="13px" color="text.section" mb="3">
          Hiring pipeline
        </Text>
        <Flex as="ol" align="center" gap="1.5" overflowX="auto" pb="2" mb="5" listStyleType="none" css={{ scrollbarWidth: "thin" }}>
          {pipeline.map((id, i) => {
            const wf = workflows.find((w) => w.id === id);
            if (!wf) return null;
            const isActive = wf.id === activeId;
            return (
              <Flex as="li" key={id} align="center" gap="1.5" flexShrink={0}>
                {i > 0 && (
                  <Box color="text.subtle" aria-hidden>
                    <LuArrowRight />
                  </Box>
                )}
                <chakra.button
                  type="button"
                  onClick={() => setActiveId(wf.id)}
                  aria-current={isActive ? "step" : undefined}
                  aria-label={`Step ${i + 1}: ${wf.pipelineLabel}. Show workflow`}
                  display="inline-flex"
                  alignItems="center"
                  gap="2"
                  minH="44px"
                  pl="1.5"
                  pr="4"
                  borderRadius="full"
                  border="1px solid"
                  borderColor={isActive ? "accent.solid" : "line.subtle"}
                  bg={isActive ? "accent.solid" : "surface.card"}
                  color={isActive ? "accent.contrast" : "text.section"}
                  boxShadow={isActive ? "elev.md" : "elev.sm"}
                  textStyle="label"
                  fontSize="15px"
                  whiteSpace="nowrap"
                  cursor="pointer"
                  transition="background-color 0.2s, border-color 0.2s, color 0.2s, box-shadow 0.2s"
                  _hover={isActive ? undefined : { borderColor: "line.hover", color: "accent.fg" }}
                >
                  <Box
                    as="span"
                    display="grid"
                    placeItems="center"
                    w="30px"
                    h="30px"
                    borderRadius="full"
                    fontSize="13px"
                    bg={isActive ? "whiteAlpha.300" : "accent.subtle"}
                    color={isActive ? "accent.contrast" : "accent.fg"}
                  >
                    {i + 1}
                  </Box>
                  {wf.pipelineLabel}
                </chakra.button>
              </Flex>
            );
          })}
        </Flex>

        {/* ── Tabs: segmented pill control, scrolls sideways if it doesn't fit ── */}
        <Box overflowX="auto" mb="4" pb="1" css={{ scrollbarWidth: "thin" }}>
          <Flex
            role="tablist"
            aria-label="n8n workflows"
            onKeyDown={onTabKeyDown}
            display="inline-flex"
            gap="1"
            p="1"
            borderRadius="full"
            bg="surface.glass"
            border="1px solid"
            borderColor="line.subtle"
            boxShadow="elev.sm"
          >
            {workflows.map((wf) => {
              const isActive = wf.id === activeId;
              return (
                <chakra.button
                  type="button"
                  key={wf.id}
                  ref={(el: HTMLButtonElement | null) => {
                    tabRefs.current[wf.id] = el;
                  }}
                  role="tab"
                  id={`wf-tab-${wf.id}`}
                  aria-selected={isActive}
                  aria-controls="wf-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveId(wf.id)}
                  position="relative"
                  flexShrink={0}
                  minH="44px"
                  px="4"
                  borderRadius="full"
                  textStyle="label"
                  fontSize={{ base: "15px", md: "16px" }}
                  whiteSpace="nowrap"
                  cursor="pointer"
                  color={isActive ? "accent.contrast" : "text.secondary"}
                  transition="color 0.2s"
                  _hover={isActive ? undefined : { color: "accent.fg" }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="wf-tab-pill"
                      aria-hidden
                      transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: 999,
                        background: "var(--chakra-colors-accent-solid)",
                        boxShadow: "var(--chakra-shadows-elev-sm)",
                      }}
                    />
                  )}
                  <span style={{ position: "relative" }}>{wf.tabLabel}</span>
                </chakra.button>
              );
            })}
          </Flex>
        </Box>
      </Reveal>

      {/* ── Tab panel: diagram + caption ── */}
      <Box ref={panelRef} role="tabpanel" id="wf-panel" aria-labelledby={`wf-tab-${active.id}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: reduced ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -8 }}
            transition={{ duration: reduced ? 0.01 : 0.25, ease: "easeOut" }}
          >
            {/* key: remount per tab so playback restarts from the beginning */}
            {near ? <WorkflowDiagram key={active.id} workflow={active} /> : <DiagramPlaceholder />}

            <Box mt="5" px={{ md: "1" }}>
              <Text textStyle="body" fontSize={{ base: "15px", md: "16px" }} color="text.body">
                {active.caption}
              </Text>
              <Text mt="2" fontSize="14px" color="text.muted">
                <Text as="span" fontWeight="700" color="accent.fg">
                  Triggered by:
                </Text>{" "}
                {active.triggeredBy}
              </Text>
            </Box>
          </motion.div>
        </AnimatePresence>
      </Box>

      {/* ── Tech chips + links ── */}
      <Flex
        mt="clamp(2rem, 1.5rem + 2vw, 3rem)"
        pt="6"
        borderTop="1px solid"
        borderColor="line.subtle"
        direction={{ base: "column", md: "row" }}
        justify="space-between"
        align={{ base: "stretch", md: "center" }}
        gap="5"
      >
        <Flex as="ul" gap="1.5" wrap="wrap" listStyleType="none" aria-label="Technologies used">
          {techChips.map((chip) => (
            <Box
              as="li"
              key={chip}
              px="3"
              py="1"
              borderRadius="full"
              fontSize="13px"
              fontWeight="600"
              bg="accent.subtle"
              color="accent.strong"
              border="1px solid"
              borderColor="accent.border"
            >
              {chip}
            </Box>
          ))}
        </Flex>

        <Flex gap="2.5" flexShrink={0} direction={{ base: "column", sm: "row" }}>
          {/* PLACEHOLDER links: set real URLs in workflows.ts → links */}
          <Button
            asChild
            size="lg"
            minH="48px"
            borderRadius="full"
            textStyle="label"
            bg="accent.solid"
            color="accent.contrast"
            _hover={{ bg: "accent.emphasis" }}
          >
            <a href={links.caseStudy}>
              View Case Study <LuExternalLink aria-hidden />
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            minH="48px"
            borderRadius="full"
            variant="outline"
            textStyle="label"
            borderColor="accent.fg"
            color="accent.fg"
            _hover={{ bg: "accent.solid", color: "accent.contrast", borderColor: "accent.solid" }}
          >
            <a href={links.github} {...(links.github === "#" ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
              <LuGithub aria-hidden /> GitHub
            </a>
          </Button>
        </Flex>
      </Flex>
    </Section>
  );
};

export default Automation;
