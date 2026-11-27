"use client";

import { Box, chakra, Flex, Text } from "@chakra-ui/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { id: "section1", href: "#section1", label: "About" },
  { id: "section2", href: "#section2", label: "Work Experience" },
  { id: "section3", href: "#section3", label: "Projects" },
  { id: "section4", href: "#section4", label: "Contact" },
];

/** Sections observed for the active highlight. `automation` belongs to Projects. */
const SPY: Record<string, string> = {
  section1: "section1",
  section2: "section2",
  section3: "section3",
  automation: "section3",
  section4: "section4",
};

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const IconBtn = chakra("button", {
  base: {
    display: "grid",
    placeItems: "center",
    w: "44px",
    h: "44px",
    borderRadius: "full",
    color: "accent.fg",
    fontSize: "22px",
    cursor: "pointer",
    _hover: { bg: "accent.subtle" },
  },
});

const Header = () => {
  const reduced = useReducedMotion();
  const [active, setActive] = useState("section1");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Elevated look once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: the section crossing the middle band of the viewport is active
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(SPY[entry.target.id]);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    Object.keys(SPY).forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  // Mobile menu: lock page scroll, focus first item, trap Tab, close on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const items = [...panel.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, closeMenu]);

  // Close the menu if the screen grows to desktop width
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (mq.matches) setMenuOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <>
      <Box
        as="header"
        position="sticky"
        top="0"
        zIndex="100"
        pt="calc(0.625rem + env(safe-area-inset-top))"
        px={{ base: "max(0.75rem, env(safe-area-inset-left))", md: "1.5rem" }}
      >
        <Flex
          as="nav"
          aria-label="Main"
          maxW="1200px"
          mx="auto"
          h="64px"
          px={{ base: "2.5", md: "3" }}
          align="center"
          justify="space-between"
          gap="3"
          borderRadius="full"
          border="1px solid"
          borderColor="navbar.border"
          // phones: solid bar, no backdrop blur (blur was a major main-thread cost)
          bg={{ base: "navbar.drawer", md: scrolled ? "navbar.scrolled" : "navbar.bg" }}
          backdropFilter={{ base: "none", md: "blur(14px)" }}
          boxShadow={scrolled ? "elev.md" : "elev.sm"}
          transition="background-color 0.3s ease, box-shadow 0.3s ease"
        >
          {/* Logo */}
          <chakra.a
            href="#section1"
            onClick={(e) => goTo(e, "section1")}
            aria-label="EL, Edijoy Lejas: back to top"
            display="grid"
            placeItems="center"
            w="44px"
            h="44px"
            borderRadius="full"
            flexShrink={0}
            bg="linear-gradient(135deg, {colors.accent.solid}, {colors.accent.brand} 55%, {colors.warm.solid})"
            color="white"
            fontFamily="heading"
            fontWeight="600"
            fontSize="16px"
            boxShadow="elev.sm"
            transition="transform 0.2s ease"
            _hover={{ transform: "rotate(-6deg) scale(1.05)" }}
          >
            EL
          </chakra.a>

          {/* Desktop links */}
          <Flex as="ul" display={{ base: "none", md: "flex" }} gap="1" listStyleType="none" m="0" p="0">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id} style={{ position: "relative" }}>
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      aria-hidden
                      transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: 999,
                        background: "var(--chakra-colors-accent-subtle)",
                        border: "1px solid var(--chakra-colors-accent-border)",
                      }}
                    />
                  )}
                  <chakra.a
                    href={item.href}
                    onClick={(e) => goTo(e, item.id)}
                    aria-current={isActive ? "location" : undefined}
                    position="relative"
                    display="inline-flex"
                    alignItems="center"
                    minH="44px"
                    px={{ md: "3", lg: "4" }}
                    borderRadius="full"
                    textStyle="label"
                    fontSize={{ md: "16px", lg: "17px" }}
                    color={isActive ? "accent.fg" : "text.section"}
                    transition="color 0.2s ease"
                    _hover={{ color: "accent.fg" }}
                  >
                    {item.label}
                  </chakra.a>
                </li>
              );
            })}
          </Flex>

          <Flex align="center" gap="1">
            <Box display={{ base: "none", md: "block" }}>
              <ThemeToggle />
            </Box>
            <IconBtn
              ref={menuButtonRef}
              type="button"
              display={{ base: "grid", md: "none" }}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <LuMenu aria-hidden />
            </IconBtn>
          </Flex>
        </Flex>
      </Box>

      {/* Mobile slide-in menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="overlay"
              aria-hidden
              onClick={closeMenu}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 110,
                background: "var(--chakra-colors-surface-overlay)",
              }}
            />
            <motion.div
              key="panel"
              ref={panelRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={reduced ? { opacity: 0 } : { x: "100%" }}
              animate={reduced ? { opacity: 1 } : { x: 0 }}
              exit={reduced ? { opacity: 0 } : { x: "100%" }}
              transition={{ duration: reduced ? 0.15 : 0.32, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: "fixed",
                top: 0,
                right: 0,
                zIndex: 120,
                height: "100dvh",
                width: "min(86vw, 360px)",
                display: "flex",
                flexDirection: "column",
                padding:
                  "calc(1rem + env(safe-area-inset-top)) calc(1.25rem + env(safe-area-inset-right)) calc(1.25rem + env(safe-area-inset-bottom)) 1.25rem",
                background: "var(--chakra-colors-navbar-drawer)",
                borderLeft: "1px solid var(--chakra-colors-navbar-border)",
                boxShadow: "var(--chakra-shadows-elev-lg)",
              }}
            >
              <Flex justify="space-between" align="center" mb="6">
                <Text textStyle="eyebrow" color="text.muted">
                  Menu
                </Text>
                <IconBtn type="button" aria-label="Close menu" onClick={closeMenu}>
                  <LuX aria-hidden />
                </IconBtn>
              </Flex>

              <Flex as="ul" direction="column" gap="1" listStyleType="none" m="0" p="0">
                {navItems.map((item, i) => {
                  const isActive = active === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: reduced ? 0 : 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: reduced ? 0 : 0.06 * i + 0.08, duration: 0.25 }}
                    >
                      <chakra.a
                        href={item.href}
                        onClick={(e) => goTo(e, item.id)}
                        aria-current={isActive ? "location" : undefined}
                        display="flex"
                        alignItems="center"
                        minH="52px"
                        px="4"
                        borderRadius="control"
                        fontFamily="heading"
                        fontSize="20px"
                        fontWeight="500"
                        color={isActive ? "accent.fg" : "text.title"}
                        bg={isActive ? "accent.subtle" : "transparent"}
                        _hover={{ bg: "accent.subtle", color: "accent.fg" }}
                      >
                        {item.label}
                      </chakra.a>
                    </motion.li>
                  );
                })}
              </Flex>

              <Flex
                mt="auto"
                pt="5"
                borderTop="1px solid"
                borderColor="line.subtle"
                align="center"
                justify="space-between"
              >
                <Text textStyle="label" color="text.muted">
                  Theme
                </Text>
                <ThemeToggle />
              </Flex>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
