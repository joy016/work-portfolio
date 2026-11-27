"use client";

import { ChakraProvider } from "@chakra-ui/react";
import { ColorModeProvider, type ColorModeProviderProps } from "./color-mode";
import { EmotionRegistry } from "./emotion-registry";
import { customSystem } from "./theme";

export function Provider(props: Readonly<ColorModeProviderProps>) {
  return (
    <EmotionRegistry>
      <ChakraProvider value={customSystem}>
        {/* next-themes: follows prefers-color-scheme until the user toggles,
            persists the choice in localStorage ("theme") and injects a blocking
            script that sets the class before paint (no flash). color-scheme is
            handled in globals.css; transitions are opt-in via ThemeToggle. */}
        <ColorModeProvider
          defaultTheme="system"
          enableSystem
          enableColorScheme={false}
          disableTransitionOnChange={false}
          {...props}
        />
      </ChakraProvider>
    </EmotionRegistry>
  );
}
