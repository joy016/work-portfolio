"use client";

import { Box, chakra, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import { LuArrowRight, LuBrainCircuit, LuCalendarPlus, LuFileText, LuWebhook } from "react-icons/lu";
import { caseStudy, techChips } from "./automation/workflows";
import { Reveal, Section, SectionHeading } from "./ui/Section";

// ── Data ──────────────────────────────────────────────────────────────────────
const workExperience = [
  {
    key: 12,
    imgSrc: "/itemInventory.png",
    companyName: "United Marine Training Center",
    project: "Inventory System",
    position: "Software Engineer",
    workDesc: `I participated in building a system used by our partner suppliers. I built an Item Inventory module where users can track stocks of available items, add stocks, search stocks through item batch, and add or delete a batch.`,
    techStacks: ["React Js", "Next Js", "Material UI", "MNCore component", "Typescript", "Git", "Agile"],
  },
  {
    key: 1,
    imgSrc: "/balanghai.png",
    companyName: "United Marine Training Center",
    project: "Employee Portal",
    position: "Software Engineer / Frontend focused",
    workDesc: `A software engineer focused on front-end development, working across multiple modules used by different departments, including visa ordering, visa administration, visa supplier management, loan ordering, and loan administration. Also participated in peer code reviews and collaborated with Business Analysts to clarify and validate module requirements.`,
    techStacks: ["React Js", "Next Js", "Redux", "Material UI", "Jira", "Agile", "Git"],
  },
  {
    key: 2,
    imgSrc: "/infor.png",
    companyName: "Infor Pssc",
    project: "Infor CloudSuite PLM for Fashion",
    position: "Junior Software Engineer / Full Stack Engineer",
    workDesc: `Worked as a Junior Full-Stack Engineer within a fashion line of business, contributing to a multitenant account management system. Collaborated closely with Business Analysts and QA engineers to gather and clarify feature requirements, ensuring deliverables aligned with business needs. Participated in Agile ceremonies and peer code reviews, developed new features, resolved reported bugs, and wrote unit tests using Jest to maintain code reliability.`,
    techStacks: ["C#", ".Net core web api", "React Js", "Javascript", "MySql", "Redux", "Git", "Jira", "saas", "Jest testing"],
  },
  {
    key: 3,
    imgSrc: "/xytron.png",
    project: "Maintaining Existing System",
    companyName: "Xytron International Inc.",
    position: "Junior Software Engineer",
    workDesc: `Contributed to building and maintaining internal tools that streamlined operations across multiple departments — reducing manual workloads and improving data accuracy in critical business workflows. Responsibilities included maintaining the SOA data generation system, developing cross-department tools, resolving bugs, and documenting systems for long-term maintainability.`,
    techStacks: ["C#", "Vb.net", "Press Printing (internal tools)", "Microsoft db access", "MySql"],
  },
];

// Shared card chrome: gradient border on hover, lift, soft shadow
const cardCss = {
  border: "1px solid transparent",
  background:
    "linear-gradient({colors.surface.card}, {colors.surface.card}) padding-box, linear-gradient({colors.line.subtle}, {colors.line.subtle}) border-box",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  "&:hover, &:focus-within": {
    transform: "translateY(-4px)",
    boxShadow: "{shadows.elev.lg}",
    background:
      "linear-gradient({colors.surface.card}, {colors.surface.card}) padding-box, linear-gradient(135deg, {colors.accent.brand}, {colors.accent.soft}, {colors.warm.solid}) border-box",
  },
  "&:hover .card-img, &:focus-within .card-img": { transform: "scale(1.05)" },
  "@media (prefers-reduced-motion: reduce)": {
    "&:hover, &:focus-within": { transform: "none" },
    "&:hover .card-img, &:focus-within .card-img": { transform: "none" },
  },
} as const;

function Tag({ children }: { children: string }) {
  return (
    <Box
      as="li"
      px="2.5"
      py="1"
      borderRadius="full"
      fontSize="12px"
      fontWeight="600"
      lineHeight="1.3"
      bg="accent.subtle"
      color="accent.strong"
      border="1px solid"
      borderColor="accent.border"
      maxW="100%"
      overflow="hidden"
      textOverflow="ellipsis"
      whiteSpace="nowrap"
    >
      {children}
    </Box>
  );
}

// ── Regular project card ──────────────────────────────────────────────────────
function ProjectCard({ item, index }: { item: (typeof workExperience)[number]; index: number }) {
  const titleId = `project-${item.key}`;
  return (
    <Reveal
      delay={(index % 3) * 0.08}
      // 1 / 2 / 3 per row; gap is 24px, so subtract its share from each card
      w={{ base: "100%", md: "calc(50% - 12px)", lg: "calc(33.333% - 16px)" }}
    >
      <Flex
        as="article"
        aria-labelledby={titleId}
        direction="column"
        h="100%"
        borderRadius="card"
        overflow="hidden"
        boxShadow="elev.sm"
        css={cardCss}
      >
        <Box position="relative" aspectRatio="16 / 9" overflow="hidden" bg="surface.tint" flexShrink={0}>
          <Image
            className="card-img"
            src={item.imgSrc}
            alt={`Screenshot of ${item.project}`}
            fill
            sizes="(min-width: 1280px) 380px, (min-width: 1024px) 31vw, (min-width: 768px) 46vw, 92vw"
            style={{ objectFit: "cover", objectPosition: "top", transition: "transform 0.5s ease" }}
          />
        </Box>

        <Flex direction="column" flex="1" gap="1.5" p="5">
          <Text textStyle="eyebrow" fontSize="12px" color="accent.fg">
            {item.companyName}
          </Text>
          <Heading as="h4" id={titleId} textStyle="cardTitle" color="text.title">
            {item.project}
          </Heading>
          <Text fontSize="14px" fontStyle="italic" color="text.muted">
            {item.position}
          </Text>
          <Text textStyle="body" fontSize="14px" lineHeight="1.65" color="text.body" mt="1">
            {item.workDesc}
          </Text>
          <Flex as="ul" aria-label="Technologies" listStyleType="none" gap="1.5" wrap="wrap" mt="auto" pt="4">
            {item.techStacks.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </Flex>
        </Flex>
      </Flex>
    </Reveal>
  );
}

// ── Featured card: AI Recruitment Hub (links to the automation section) ─────
const previewSteps = [
  { icon: LuWebhook, label: "Webhook", color: "flow.kind.trigger" },
  { icon: LuFileText, label: "Read resume", color: "flow.kind.transform" },
  { icon: LuBrainCircuit, label: "AI screening", color: "flow.kind.ai" },
  { icon: LuCalendarPlus, label: "Calendar", color: "flow.kind.calendar" },
];

function FeaturedCard() {
  const reduced = useReducedMotion();
  return (
    <Reveal h="100%">
      <Grid
        as="article"
        aria-labelledby="project-featured"
        h="100%"
        templateColumns={{ base: "1fr", md: "1fr 1fr", lg: "1.1fr 1fr" }}
        borderRadius="panel"
        overflow="hidden"
        boxShadow="elev.md"
        css={cardCss}
      >
        {/* Styled preview graphic (not a screenshot) */}
        <Flex
          aria-hidden
          className="card-img"
          position="relative"
          minH={{ base: "200px", lg: "100%" }}
          align="center"
          justify="center"
          p="6"
          bg="radial-gradient(closest-side at 30% 30%, {colors.flow.haloLilac}, transparent), radial-gradient(closest-side at 80% 80%, {colors.flow.haloPeach}, transparent), {colors.flow.canvas}"
          transition="transform 0.5s ease"
        >
          <Box
            position="absolute"
            inset="0"
            opacity={0.5}
            bgImage="radial-gradient({colors.flow.grid} 1px, transparent 1.2px)"
            bgSize="18px 18px"
          />
          {/* row on narrow cards, vertical flow on the tall desktop card */}
          <Flex position="relative" direction={{ base: "row", lg: "column" }} wrap={{ base: "wrap", lg: "nowrap" }} justify="center" align="center" gap={{ base: "2", lg: "0" }}>
            {previewSteps.map(({ icon: Icon, label, color }, i) => (
              <Flex key={label} direction={{ base: "row", lg: "column" }} align="center">
                {i > 0 && (
                  <Box
                    display={{ base: "none", lg: "block" }}
                    w="2px"
                    h="22px"
                    borderRadius="full"
                    bg="linear-gradient(to bottom, {colors.flow.accent}, transparent)"
                    opacity={0.8}
                  />
                )}
                <Flex
                  minW={{ lg: "180px" }}
                  align="center"
                  gap="2"
                  px="3"
                  py="2"
                  borderRadius="control"
                  bg="flow.node"
                  border="1px solid"
                  borderColor="flow.border"
                  color="flow.text"
                  fontSize="13px"
                  fontWeight="600"
                >
                  <Box color={color} fontSize="16px">
                    <Icon />
                  </Box>
                  {label}
                </Flex>
              </Flex>
            ))}
          </Flex>
        </Flex>

        <Flex direction="column" gap="3" p={{ base: "6", md: "8" }} bg="surface.card">
          <Text textStyle="eyebrow" fontSize="12px" color="warm.fg">
            Personal project · Automation
          </Text>
          <Heading as="h4" id="project-featured" fontFamily="heading" fontWeight="600" fontSize="clamp(1.375rem, 1.1rem + 1vw, 1.875rem)" color="text.title">
            {caseStudy.project}
          </Heading>
          <Text textStyle="body" color="text.body">
            {caseStudy.solution}
          </Text>
          <Flex as="ul" aria-label="Technologies" listStyleType="none" gap="1.5" wrap="wrap" mt="1">
            {techChips.slice(0, 5).map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </Flex>
          <chakra.a
            href="#automation"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("automation")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
            }}
            mt="auto"
            pt="3"
            alignSelf="flex-start"
            display="inline-flex"
            alignItems="center"
            gap="2"
            minH="44px"
            textStyle="label"
            fontSize="17px"
            color="accent.fg"
            css={{ "& svg": { transition: "transform 0.2s ease" }, "&:hover svg": { transform: "translateX(4px)" } }}
            _hover={{ color: "accent.strong" }}
          >
            View project: see the live workflows <LuArrowRight aria-hidden />
          </chakra.a>
        </Flex>
      </Grid>
    </Reveal>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
function GroupHeading({ id, title, note }: { id: string; title: string; note: string }) {
  return (
    <Reveal>
      <Flex align="baseline" gap="3" wrap="wrap" mb="5">
        <Heading as="h3" id={id} display="flex" alignItems="center" gap="2.5" fontFamily="heading" fontWeight="600" fontSize="clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)" color="text.title">
          <Box aria-hidden w="18px" h="3px" borderRadius="full" bg="accent.brand" />
          {title}
        </Heading>
        <Text fontSize="14px" color="text.muted">
          {note}
        </Text>
      </Flex>
    </Reveal>
  );
}

const Projects = () => (
  <Section id="section3" labelledBy="projects-title">
    <SectionHeading id="projects-title" eyebrow="Selected work" title="Projects I've worked on" />

    {/* ── Personal ── */}
    <Box as="section" aria-labelledby="projects-personal" mb="clamp(3rem, 2rem + 3vw, 4.5rem)">
      <GroupHeading id="projects-personal" title="Personal project" note="Designed and built on my own" />
      <FeaturedCard />
    </Box>

    {/* ── Work ── */}
    <Box as="section" aria-labelledby="projects-work">
      <GroupHeading id="projects-work" title="Work projects" note="Built as part of my roles at the companies below" />
      {/* flex-wrap + center: the 4th card sits centered on its own row on desktop */}
      <Flex wrap="wrap" justify="center" gap="24px" align="stretch">
        {workExperience.map((item, index) => (
          <ProjectCard key={item.key} item={item} index={index} />
        ))}
      </Flex>
    </Box>
  </Section>
);

export default Projects;
