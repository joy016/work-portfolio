"use client";

import { Box, ClientOnly, IconButton } from "@chakra-ui/react";
import { useTheme } from "next-themes";
import { LuMoon, LuSun } from "react-icons/lu";

const TOGGLE_SIZE = "44px"; // minimum touch target

const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const label = isDark
    ? "Dark mode on. Switch to light mode"
    : "Light mode on. Switch to dark mode";

  const handleToggle = () => {
    // Enable the short color transition only for this switch (see globals.css)
    const root = document.documentElement;
    root.classList.add("theme-transition");
    setTheme(isDark ? "light" : "dark");
    window.setTimeout(() => root.classList.remove("theme-transition"), 350);
  };

  return (
    // The theme is unknown during SSR, so render a same-size placeholder there
    // to avoid a hydration mismatch and any layout shift.
    <ClientOnly fallback={<Box w={TOGGLE_SIZE} h={TOGGLE_SIZE} flexShrink={0} />}>
      <IconButton
        type="button"
        onClick={handleToggle}
        aria-label={label}
        title={label}
        variant="ghost"
        w={TOGGLE_SIZE}
        minW={TOGGLE_SIZE}
        h={TOGGLE_SIZE}
        flexShrink={0}
        borderRadius="full"
        color="accent.fg"
        _hover={{ bg: "accent.subtle", color: "accent.strong" }}
        _focusVisible={{
          outline: "2px solid",
          outlineColor: "accent.fg",
          outlineOffset: "2px",
        }}
        css={{ _icon: { width: "5", height: "5" } }}
      >
        {isDark ? <LuSun aria-hidden /> : <LuMoon aria-hidden />}
      </IconButton>
    </ClientOnly>
  );
};

export default ThemeToggle;
