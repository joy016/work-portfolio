"use client";

import { IconButton } from "@chakra-ui/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { LuArrowUp } from "react-icons/lu";

/** Small floating "back to top" button that appears after scrolling one screen. */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduced ? 0 : 12 }}
          transition={{ duration: 0.2 }}
          style={{
            position: "fixed",
            right: "max(1rem, env(safe-area-inset-right))",
            bottom: "max(1rem, env(safe-area-inset-bottom))",
            zIndex: 90,
          }}
        >
          <IconButton
            aria-label="Back to top"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
              document.getElementById("main")?.focus({ preventScroll: true });
            }}
            w="48px"
            h="48px"
            minW="48px"
            borderRadius="full"
            bg="surface.glass"
            backdropFilter={{ base: "none", md: "blur(10px)" }}
            border="1px solid"
            borderColor="accent.border"
            color="accent.fg"
            boxShadow="elev.md"
            _hover={{ bg: "accent.solid", color: "accent.contrast", borderColor: "accent.solid" }}
          >
            <LuArrowUp />
          </IconButton>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
