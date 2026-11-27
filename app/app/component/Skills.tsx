"use client";

import { Badge, Box, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import Image from "next/image";
import { SiN8N } from "react-icons/si";
import { Reveal, Section, SectionHeading } from "./ui/Section";

// ─── skill data ───────────────────────────────────────────────────────────────
const skillGroups = [
  {
    name: "Frontend",
    items: [
      { label: "React Js", source: "/icons/react.png" },
      { label: "Next Js", source: "/icons/next.png" },
      { label: "HTML", source: "/icons/html.png" },
      { label: "CSS", source: "/icons/css-3.png" },
      { label: "Javascript", source: "/icons/js.png" },
      { label: "Typescript", source: "/icons/typescript.png" },
    ],
  },
  {
    name: "Tools & More",
    items: [
      { label: "Git", source: "/icons/social.png" },
      { label: "GitHub", source: "/icons/github.png" },
      { label: "Agile", source: "/icons/agile.png" },
      { label: "Sonar", source: "/icons/sonar.png" },
      { label: "Figma", source: "/icons/figma.png" },
      { label: "C#", source: "/icons/c-sharp.png" },
    ],
  },
];

const automationSkills = [
  { label: "n8n", level: "Working knowledge", icon: SiN8N },
];

const experiences = [
  {
    title: "Software Engineer",
    company: "United Marine Training Center",
    period: "Jan 2025 – Present",
    tag: "Current",
    color: "var(--chakra-colors-timeline-pink)",
    description:
      "Modernized legacy systems using React and Next.js, consolidating multiple platforms into a single, maintainable solution. Improved system stability by identifying and fixing bugs, and ensured code quality through peer reviews. Continuously adopted new tools and best practices to enhance development efficiency.",
  },
  {
    title: "React Developer",
    company: "M One Marketing International",
    period: "April 2023 – March 2024",
    tag: null,
    color: "var(--chakra-colors-timeline-purple)",
    description:
      "Developed responsive front-end applications based on Figma designs, ensuring accurate implementation of UI/UX specifications. Collaborated with the Product Owner to meet application requirements and integrated APIs to connect with backend services. Resolved bugs to maintain performance and stability, while providing regular progress updates to the Project Manager within an Agile environment",
  },
  {
    title: "Software Engineer Associate",
    company: "Infor PSSC",
    period: "Aug 2022 – Feb 2023",
    tag: null,
    color: "var(--chakra-colors-timeline-amber)",
    description:
      "Developed new features based on client requirements, collaborating with Business Analysts and QA to ensure alignment with specifications. Performed unit testing and participated in code reviews to maintain high code quality. Efficiently debugged and resolved issues, while continuously staying updated with emerging technologies and industry trends.",
  },
  {
    title: "Junior Software Engineer",
    company: "Xytron International Inc.",
    period: "Sep 2021 – July 2022",
    tag: null,
    color: "var(--chakra-colors-timeline-green)",
    description:
      "Developed and maintained applications to process client-provided text and Excel files, generating data for letter creation. Collaborated with cross-functional teams to understand business needs and deliver effective software solutions. Troubleshot and resolved issues, and maintained clear documentation for system design, testing, and support.",
  },
];

const mix = (color: string, pct: number) => `color-mix(in srgb, ${color} ${pct}%, transparent)`;

// ─── small pieces ─────────────────────────────────────────────────────────────
function ColumnTitle({ children }: { children: string }) {
  return (
    <Heading as="h3" textStyle="eyebrow" color="text.section" mb="4" display="flex" alignItems="center" gap="2">
      <Box w="18px" h="2px" borderRadius="full" bg="accent.brand" />
      {children}
    </Heading>
  );
}

function GroupTitle({ children }: { children: string }) {
  return (
    <Heading as="h4" fontFamily="heading" fontSize="15px" fontWeight="600" color="text.title" mb="3">
      {children}
    </Heading>
  );
}

function SkillTile({ label, source }: { label: string; source: string }) {
  return (
    <Flex
      as="li"
      direction="column"
      align="center"
      justify="center"
      gap="2"
      aspectRatio="1"
      minH="84px"
      p="2"
      borderRadius="control"
      bg="surface.card"
      border="1px solid"
      borderColor="line.subtle"
      boxShadow="elev.sm"
      transition="transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease"
      _hover={{ transform: "translateY(-3px)", boxShadow: "elev.md", borderColor: "line.hover" }}
      css={{ "@media (prefers-reduced-motion: reduce)": { _hover: { transform: "none" } } }}
    >
      <Box display="grid" placeItems="center" w="40px" h="40px" borderRadius="10px" bg="surface.iconWell">
        <Image src={source} alt="" width={28} height={28} style={{ width: 28, height: 28, objectFit: "contain" }} />
      </Box>
      <Text fontSize="12px" fontWeight="600" color="text.secondary" textAlign="center" lineHeight="1.2">
        {label}
      </Text>
    </Flex>
  );
}

function ExperienceItem({ exp, index }: { exp: (typeof experiences)[number]; index: number }) {
  return (
    <Box as="li" position="relative" pl={{ base: "2.25rem", md: "2.75rem" }} pb="6">
      {/* glowing dot sitting on the continuous line */}
      <Box
        aria-hidden
        position="absolute"
        left={{ base: "3px", md: "7px" }}
        top="1.4rem"
        w="16px"
        h="16px"
        borderRadius="full"
        bg={exp.color}
        boxShadow={`0 0 0 4px ${mix(exp.color, 18)}, 0 0 16px ${mix(exp.color, 55)}`}
        zIndex={1}
      />
      <Reveal delay={Math.min(index * 0.08, 0.24)}>
        <Box
          as="article"
          p={{ base: "5", md: "6" }}
          borderRadius="card"
          bg="surface.card"
          border="1px solid"
          borderColor="line.subtle"
          boxShadow="elev.sm"
          transition="transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease"
          _hover={{ transform: "translateY(-3px)", boxShadow: "elev.md", borderColor: mix(exp.color, 45) }}
          css={{ "@media (prefers-reduced-motion: reduce)": { _hover: { transform: "none" } } }}
        >
          <Flex justify="space-between" align="center" wrap="wrap" gap="2" mb="2">
            <Text textStyle="eyebrow" fontSize="12px" color={exp.color}>
              {exp.period}
            </Text>
            {exp.tag && (
              <Badge
                px="2.5"
                py="0.5"
                borderRadius="full"
                fontSize="11px"
                fontWeight="700"
                letterSpacing="0.05em"
                bg={mix(exp.color, 12)}
                color={exp.color}
              >
                {exp.tag}
              </Badge>
            )}
          </Flex>
          <Heading as="h4" textStyle="cardTitle" color="text.title">
            {exp.title}
          </Heading>
          <Text fontSize="14px" fontWeight="500" color="text.muted" mt="0.5" mb="3">
            {exp.company}
          </Text>
          <Text textStyle="body" color="text.body">
            {exp.description}
          </Text>
        </Box>
      </Reveal>
    </Box>
  );
}

// ─── main section ─────────────────────────────────────────────────────────────
export default function Skills() {
  return (
    <Section id="section2" labelledBy="skills-title">
      <SectionHeading id="skills-title" eyebrow="Skills & Experience" title="My Tech Skills & Work Experience" />

      <Grid
        templateColumns={{ base: "1fr", lg: "minmax(300px, 380px) 1fr" }}
        gap={{ base: "3.5rem", lg: "4.5rem" }}
        alignItems="start"
      >
        {/* ── LEFT: Skills ── */}
        <Box position={{ lg: "sticky" }} top={{ lg: "calc(var(--nav-offset) + 1rem)" }}>
          <ColumnTitle>Tech Stack</ColumnTitle>
          <Flex direction="column" gap="6">
            {skillGroups.map((group, g) => (
              <Reveal key={group.name} delay={g * 0.08}>
                <GroupTitle>{group.name}</GroupTitle>
                <Grid
                  as="ul"
                  listStyleType="none"
                  templateColumns={{ base: "repeat(3, 1fr)", sm: "repeat(6, 1fr)", lg: "repeat(3, 1fr)" }}
                  gap="2.5"
                >
                  {group.items.map((item) => (
                    <SkillTile key={item.label} {...item} />
                  ))}
                </Grid>
              </Reveal>
            ))}

            <Reveal delay={0.16}>
              <GroupTitle>Automation &amp; AI</GroupTitle>
              <Flex as="ul" direction="column" gap="2.5" listStyleType="none">
                {automationSkills.map(({ label, level, icon: Icon }) => (
                  <Flex
                    as="li"
                    key={label}
                    align="center"
                    gap="3"
                    px="4"
                    minH="56px"
                    borderRadius="control"
                    bg="surface.card"
                    border="1px solid"
                    borderColor="line.subtle"
                    boxShadow="elev.sm"
                  >
                    <Box color="flow.kind.trigger" fontSize="22px" aria-hidden>
                      <Icon />
                    </Box>
                    <Text fontSize="15px" fontWeight="600" color="text.title">
                      {label}
                    </Text>
                    <Badge
                      ml="auto"
                      px="2.5"
                      py="0.5"
                      borderRadius="full"
                      fontSize="11px"
                      fontWeight="700"
                      letterSpacing="0.04em"
                      bg="accent.subtle"
                      color="accent.strong"
                    >
                      {level}
                    </Badge>
                  </Flex>
                ))}
              </Flex>
            </Reveal>
          </Flex>
        </Box>

        {/* ── RIGHT: Experience timeline ── */}
        <Box>
          <ColumnTitle>Work Experience</ColumnTitle>
          <Box as="ol" position="relative" listStyleType="none">
            {/* continuous vertical line */}
            <Box
              aria-hidden
              position="absolute"
              left={{ base: "10px", md: "14px" }}
              top="1.5rem"
              bottom="2.5rem"
              w="2px"
              borderRadius="full"
              bg="linear-gradient(to bottom, {colors.accent.brand}, {colors.accent.border} 70%, transparent)"
            />
            {experiences.map((exp, i) => (
              <ExperienceItem key={exp.company} exp={exp} index={i} />
            ))}
          </Box>
        </Box>
      </Grid>
    </Section>
  );
}
