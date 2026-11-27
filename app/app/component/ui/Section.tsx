"use client";

import { Box, Heading, Text, type BoxProps } from "@chakra-ui/react";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/** Fluid vertical rhythm shared by every section. */
export const SECTION_PY = "clamp(4rem, 2.5rem + 6vw, 8rem)";
/** Side gutters incl. safe-area insets on notched phones. */
export const SECTION_PX = {
  base: "max(1.25rem, env(safe-area-inset-left))",
  md: "2.5rem",
  lg: "3rem",
};

type SectionProps = BoxProps & {
  id: string;
  labelledBy?: string;
  /** Soft gradient hairline at the top, used to separate sections without color jumps */
  divider?: boolean;
  children: ReactNode;
};

export function Section({ id, labelledBy, divider = true, children, ...rest }: SectionProps) {
  return (
    <Box
      as="section"
      id={id}
      aria-labelledby={labelledBy}
      position="relative"
      py={SECTION_PY}
      px={SECTION_PX}
      {...rest}
    >
      {divider && (
        <Box
          aria-hidden
          position="absolute"
          top="0"
          left="50%"
          transform="translateX(-50%)"
          w="min(1200px, 90%)"
          h="1px"
          bg="linear-gradient(90deg, transparent, {colors.accent.border}, transparent)"
        />
      )}
      <Box maxW="1200px" mx="auto">
        {children}
      </Box>
    </Box>
  );
}

type SectionHeadingProps = {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "start";
};

/** The one heading style used by every section (same size, same underline accent). */
export function SectionHeading({ id, eyebrow, title, subtitle, align = "center" }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <Reveal>
      <Box
        textAlign={centered ? "center" : "start"}
        mb="clamp(2rem, 1.5rem + 2vw, 3.5rem)"
        maxW={centered ? "720px" : undefined}
        mx={centered ? "auto" : undefined}
      >
        {eyebrow && (
          <Text textStyle="eyebrow" color="accent.fg" mb="3">
            {eyebrow}
          </Text>
        )}
        <Heading as="h2" id={id} textStyle="sectionTitle" color="text.heading">
          {title}
        </Heading>
        <Box
          aria-hidden
          mt="4"
          mx={centered ? "auto" : undefined}
          w="64px"
          h="4px"
          borderRadius="full"
          bg="linear-gradient(90deg, {colors.accent.brand}, {colors.accent.soft}, {colors.warm.solid})"
        />
        {subtitle && (
          <Text textStyle="lead" color="text.muted" mt="5">
            {subtitle}
          </Text>
        )}
      </Box>
    </Reveal>
  );
}

type RevealProps = {
  children: ReactNode;
  /** Stagger: delay in seconds */
  delay?: number;
  y?: number;
} & Pick<
  BoxProps,
  "h" | "w" | "minW" | "maxW" | "mx" | "mt" | "mb" | "display" | "flexDirection" | "flex" | "gridColumn" | "gridRow" | "position" | "zIndex"
>;

const MotionBox = motion.create(Box);

/**
 * Fade-up once when scrolled into view. Transform/opacity only (no layout shift);
 * with prefers-reduced-motion the content is simply shown.
 */
export function Reveal({ children, delay = 0, y = 24, ...rest }: RevealProps) {
  const reduced = useReducedMotion();
  if (reduced) return <Box {...rest}>{children}</Box>;
  return (
    <MotionBox
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      {...rest}
    >
      {children}
    </MotionBox>
  );
}
