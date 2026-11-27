"use client";

import { Box, Button, chakra, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { LuArrowRight, LuChevronDown } from "react-icons/lu";

// PLACEHOLDER: edit or remove the status badge text.
const STATUS = "Open to opportunities";

// Roles taken from your existing copy (title, bio and experience); edit freely.
// The first one is shown when reduced motion is on.
const ROLES = ["Front End Developer", "React & Next.js Engineer", "Software Engineer"];

const BIO =
  "React.js-focused software engineer with 3+ years of experience who enjoys turning ideas into clean, user-friendly interfaces. Passionate about continuous growth, I'm always learning—whether it's improving my technical skills, communication, or exploring new experiences outside of work.";


function RotatingRole() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % ROLES.length), 2800);
    return () => window.clearInterval(t);
  }, [reduced]);

  return (
    <Text
      as="p"
      fontFamily="heading"
      fontWeight="500"
      fontSize="clamp(1.25rem, 1rem + 1vw, 1.75rem)"
      color="text.title"
      // fixed line box: rotating text never shifts the layout below it
      h="1.4em"
      lineHeight="1.4"
      position="relative"
      overflow="hidden"
    >
      {/* Screen readers get the main role once, not every rotation */}
      <chakra.span srOnly>{ROLES[0]}</chakra.span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={ROLES[reduced ? 0 : i]}
          aria-hidden
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: "inline-block" }}
        >
          {ROLES[reduced ? 0 : i]}
        </motion.span>
      </AnimatePresence>
    </Text>
  );
}

const Hero = () => {
  const reduced = useReducedMotion();

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <Box
      as="section"
      id="section1"
      aria-labelledby="hero-title"
      position="relative"
      minH={{ lg: "calc(100dvh - 74px)" }}
      display="flex"
      alignItems="center"
      px={{ base: "max(1.25rem, env(safe-area-inset-left))", md: "2.5rem", lg: "3rem" }}
      pt={{ base: "2rem", md: "3rem", lg: "2rem" }}
      pb={{ base: "3.5rem", md: "5rem", lg: "6rem" }}
      overflow="hidden"
    >
      {/* Subtle dot-grid texture (md+), fading out toward the edges */}
      <Box
        aria-hidden
        display={{ base: "none", md: "block" }}
        position="absolute"
        inset="0"
        pointerEvents="none"
        opacity={0.55}
        bgImage="radial-gradient({colors.accent.border} 1px, transparent 1.2px)"
        bgSize="22px 22px"
        css={{ maskImage: "radial-gradient(ellipse 70% 60% at 50% 45%, black 20%, transparent 75%)" }}
      />

      <Grid
        position="relative"
        maxW="1200px"
        mx="auto"
        w="100%"
        templateColumns={{ base: "1fr", lg: "1.05fr 0.95fr" }}
        alignItems="center"
        gap={{ base: "2rem", md: "2.5rem", lg: "3rem" }}
      >
        {/* ── Avatar (first on mobile) ── */}
        <Box order={{ base: -1, lg: 2 }}>
        {/* LCP image: CSS scale-in only (never hidden), so it paints before JS loads */}
        <div className="hero-enter-img" style={{ display: "flex", justifyContent: "center" }}>
          <Box
            position="relative"
            w={{ base: "min(68vw, 260px)", sm: "300px", md: "360px", lg: "min(100%, 540px)" }}
            aspectRatio="1"
          >
            {/* soft glow blob behind the avatar */}
            <Box
              aria-hidden
              position="absolute"
              inset="6%"
              borderRadius="full"
              bg="radial-gradient(closest-side at 50% 48%, {colors.surface.spotlight}, transparent), radial-gradient(closest-side at 34% 66%, {colors.blob.sage}, transparent), radial-gradient(closest-side at 70% 72%, {colors.warm.subtle}, transparent)"
              filter={{ base: "none", md: "blur(6px)" }}
            />
            <Box className="hero-float" position="relative" w="100%" h="100%">
              <Image
                src="/here-image.png"
                alt="3D illustration of Joy in a blue blazer, surrounded by doodles of a laptop, flowers, a mouse and a pointer"
                fill
                priority
                sizes="(min-width: 1024px) 540px, (min-width: 768px) 360px, (min-width: 480px) 300px, 68vw"
                style={{ objectFit: "contain" }}
              />
            </Box>
          </Box>
        </div>
        </Box>

        {/* ── Text ── */}
        <Flex
          direction="column"
          align={{ base: "center", lg: "flex-start" }}
          textAlign={{ base: "center", lg: "start" }}
          gap={{ base: "4", md: "5" }}
        >
          <div className="hero-enter" style={{ animationDelay: "0.05s" }}>
            <Flex
              display="inline-flex"
              align="center"
              gap="2"
              px="3.5"
              py="1.5"
              borderRadius="full"
              bg="surface.glass"
              border="1px solid"
              borderColor="line.subtle"
              boxShadow="elev.sm"
              textStyle="label"
              fontSize="14px"
              color="text.section"
            >
              <Box className="status-dot" w="8px" h="8px" borderRadius="full" bg="status.success" />
              {STATUS}
            </Flex>
          </div>

          <div className="hero-enter" style={{ animationDelay: "0.12s" }}>
            <Heading as="h1" id="hero-title" textStyle="display" color="text.heading">
              <Box as="span" display="block" fontSize="0.55em" fontWeight="500" letterSpacing="0" mb="1">
                Hi I am
              </Box>
              <Box as="span" position="relative" display="inline-block" zIndex={0}>
                <Box
                  as="span"
                  bgImage="linear-gradient(100deg, {colors.accent.fg}, {colors.accent.brand})"
                  bgClip="text"
                  color="transparent"
                  fontSize="1.35em"
                  lineHeight="1"
                >
                  Joy
                </Box>
                {/* peach highlight swash under the name */}
                <motion.span
                  aria-hidden
                  initial={{ scaleX: reduced ? 1 : 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: reduced ? 0 : 0.6 }}
                  style={{
                    position: "absolute",
                    left: "-4%",
                    right: "-6%",
                    bottom: "0.06em",
                    height: "0.26em",
                    zIndex: -1,
                    borderRadius: "999px",
                    transformOrigin: "left",
                    background:
                      "linear-gradient(90deg, var(--chakra-colors-warm-subtle), var(--chakra-colors-accent-muted))",
                  }}
                />
              </Box>
            </Heading>
          </div>

          <div className="hero-enter" style={{ animationDelay: "0.2s" }}>
            <RotatingRole />
          </div>

          <div className="hero-enter" style={{ animationDelay: "0.28s" }}>
            <Text textStyle="lead" color="text.body" maxW="34rem">
              {BIO}
            </Text>
          </div>

          <div className="hero-enter" style={{ width: "100%", animationDelay: "0.36s" }}>
            <Flex
              gap="3"
              direction={{ base: "column", sm: "row" }}
              justify={{ base: "center", lg: "flex-start" }}
              mt="2"
            >
              <Button
                asChild
                size="xl"
                minH="52px"
                px="7"
                borderRadius="full"
                textStyle="label"
                fontSize="17px"
                bg="accent.solid"
                color="accent.contrast"
                boxShadow="elev.md"
                transition="transform 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease"
                _hover={{ bg: "accent.emphasis", transform: "translateY(-2px)", boxShadow: "elev.lg" }}
              >
                <a href="#section4" onClick={(e) => scrollTo(e, "section4")}>
                  Find me anywhere <LuArrowRight aria-hidden />
                </a>
              </Button>
              <Button
                asChild
                size="xl"
                minH="52px"
                px="7"
                borderRadius="full"
                variant="outline"
                textStyle="label"
                fontSize="17px"
                borderColor="accent.fg"
                borderWidth="1.5px"
                color="accent.fg"
                bg="surface.glass"
                transition="transform 0.2s ease, background-color 0.2s ease, color 0.2s ease"
                _hover={{ bg: "accent.solid", color: "accent.contrast", borderColor: "accent.solid", transform: "translateY(-2px)" }}
              >
                <a href="#section3" onClick={(e) => scrollTo(e, "section3")}>
                  See Works
                </a>
              </Button>
            </Flex>
          </div>
        </Flex>
      </Grid>

      {/* Scroll cue (md+, hidden on short screens via minH above) */}
      <chakra.a
        href="#section2"
        onClick={(e) => scrollTo(e, "section2")}
        aria-label="Scroll to work experience"
        display={{ base: "none", md: "grid" }}
        placeItems="center"
        position="absolute"
        left="50%"
        bottom={{ md: "1rem", lg: "1.5rem" }}
        transform="translateX(-50%)"
        w="44px"
        h="44px"
        borderRadius="full"
        color="accent.fg"
        border="1px solid"
        borderColor="accent.border"
        bg="surface.glass"
        fontSize="20px"
        _hover={{ bg: "accent.subtle" }}
      >
        <chakra.span className="cue-bob" display="grid">
          <LuChevronDown aria-hidden />
        </chakra.span>
      </chakra.a>
    </Box>
  );
};

export default Hero;
