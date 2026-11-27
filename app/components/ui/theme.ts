// theme.ts: the single source of truth for the portfolio's look.
//
// Where to change things:
//   • Colors ........ semanticTokens.colors (each has a light `base` and a `_dark` value)
//   • Shadows ....... ELEVATION below + semanticTokens.shadows
//   • Radius ........ tokens.radii (control / card / panel)
//   • Fonts ......... tokens.fonts (font files are loaded in app/layout.tsx)
//   • Type scale .... textStyles (fluid sizes with clamp())
//
// Every semantic token compiles to a CSS variable, e.g. `accent.fg` ->
// `--chakra-colors-accent-fg`, swapped when next-themes puts `dark` on <html>.
// Contrast ratios in comments are WCAG, measured against the page background
// (#F7F8F2 light / #141118 dark) unless noted.
import { createSystem, defaultConfig, defineTextStyles } from "@chakra-ui/react";

// ── Elevation scale (soft, purple-tinted in light; deeper in dark) ───────────
const ELEVATION = {
  sm: {
    base: "0 1px 2px rgba(34,28,46,0.04), 0 2px 8px rgba(80,40,120,0.06)",
    _dark: "0 1px 2px rgba(0,0,0,0.30), 0 2px 8px rgba(0,0,0,0.25)",
  },
  md: {
    base: "0 4px 12px rgba(34,28,46,0.05), 0 12px 32px rgba(80,40,120,0.09)",
    _dark: "0 4px 12px rgba(0,0,0,0.30), 0 12px 32px rgba(0,0,0,0.32)",
  },
  lg: {
    base: "0 8px 20px rgba(34,28,46,0.06), 0 24px 56px rgba(80,40,120,0.15)",
    _dark: "0 8px 20px rgba(0,0,0,0.35), 0 24px 56px rgba(0,0,0,0.45)",
  },
};

const textStyles = defineTextStyles({
  // Hero name line
  display: {
    value: {
      fontFamily: "heading",
      fontSize: "clamp(2.75rem, 1.6rem + 5.6vw, 5.5rem)",
      fontWeight: "600",
      lineHeight: "1.02",
      letterSpacing: "-0.02em",
    },
  },
  // Every section <h2>
  sectionTitle: {
    value: {
      fontFamily: "heading",
      fontSize: "clamp(1.75rem, 1.25rem + 2vw, 2.75rem)",
      fontWeight: "600",
      lineHeight: "1.15",
      letterSpacing: "-0.01em",
    },
  },
  // Card titles
  cardTitle: {
    value: {
      fontFamily: "heading",
      fontSize: "clamp(1.0625rem, 1rem + 0.3vw, 1.25rem)",
      fontWeight: "600",
      lineHeight: "1.25",
    },
  },
  // Small uppercase label above titles
  eyebrow: {
    value: {
      fontFamily: "label",
      fontSize: "0.875rem",
      fontWeight: "600",
      letterSpacing: "0.14em",
      textTransform: "uppercase",
      lineHeight: "1.2",
    },
  },
  // Intro paragraphs
  lead: {
    value: {
      fontFamily: "body",
      fontSize: "clamp(1.0625rem, 1rem + 0.35vw, 1.25rem)",
      lineHeight: "1.65",
    },
  },
  // Regular paragraphs
  body: {
    value: {
      fontFamily: "body",
      fontSize: "clamp(0.9375rem, 0.9rem + 0.15vw, 1rem)",
      lineHeight: "1.7",
    },
  },
  // Buttons, nav, chips (condensed)
  label: {
    value: {
      fontFamily: "label",
      fontSize: "1rem",
      fontWeight: "600",
      letterSpacing: "0.06em",
      lineHeight: "1.2",
    },
  },
});

export const customSystem = createSystem(defaultConfig, {
  cssVarsRoot: ":root",
  theme: {
    textStyles,
    tokens: {
      fonts: {
        heading: { value: "var(--font-heading)" }, // Fredoka
        body: { value: "var(--font-text)" }, // Barlow (paragraphs)
        label: { value: "var(--font-body)" }, // Barlow Condensed (nav, buttons, labels)
      },
      radii: {
        control: { value: "12px" }, // inputs, small buttons, tiles
        card: { value: "20px" }, // cards
        panel: { value: "28px" }, // large panels / featured card
      },
    },
    semanticTokens: {
      colors: {
        // ── Backgrounds ─────────────────────────────────────────────────────
        surface: {
          page: { value: { base: "#F7F8F2", _dark: "#141118" } }, // cream-sage / plum-charcoal
          subtle: { value: { base: "#F7F8F2", _dark: "#141118" } },
          muted: { value: { base: "#F7F8F2", _dark: "#141118" } },
          base: { value: { base: "#F7F8F2", _dark: "#141118" } },
          card: { value: { base: "#FFFFFF", _dark: "#1E1A26" } },
          raised: { value: { base: "#FFFFFF", _dark: "#241F2E" } },
          glass: { value: { base: "rgba(255,255,255,0.72)", _dark: "rgba(30,26,38,0.72)" } },
          tint: { value: { base: "#F1EAFB", _dark: "rgba(207,162,247,0.10)" } }, // lavender
          sage: { value: { base: "#E4EDDF", _dark: "rgba(140,190,150,0.08)" } },
          fade: { value: { base: "rgba(255,255,255,0.9)", _dark: "rgba(30,26,38,0.9)" } },
          spotlight: { value: { base: "rgba(196,150,240,0.38)", _dark: "rgba(207,162,247,0.20)" } },
          // backing for brand icons: invisible in light, a soft light chip in dark
          // (so black logos like Next.js / GitHub stay visible)
          iconWell: { value: { base: "transparent", _dark: "#EDE8F3" } },
          overlay: { value: { base: "rgba(34,28,46,0.35)", _dark: "rgba(0,0,0,0.6)" } }, // behind mobile menu
        },
        // soft blurred background blobs (globals.css)
        blob: {
          sage: { value: { base: "rgba(184,214,180,0.55)", _dark: "rgba(70,110,85,0.20)" } },
          lilac: { value: { base: "rgba(216,190,245,0.55)", _dark: "rgba(130,70,180,0.24)" } },
          peach: { value: { base: "rgba(248,200,180,0.40)", _dark: "rgba(180,90,70,0.12)" } },
        },
        navbar: {
          bg: { value: { base: "rgba(255,255,255,0.62)", _dark: "rgba(30,26,38,0.62)" } },
          scrolled: { value: { base: "rgba(255,255,255,0.82)", _dark: "rgba(30,26,38,0.84)" } },
          drawer: { value: { base: "#FBFAF6", _dark: "#1A1721" } },
          border: { value: { base: "rgba(130,55,189,0.12)", _dark: "rgba(207,162,247,0.14)" } },
          shadow: { value: { base: "rgba(80,40,120,0.10)", _dark: "rgba(0,0,0,0.5)" } },
        },

        // ── Text ────────────────────────────────────────────────────────────
        text: {
          strong: { value: { base: "#221C2E", _dark: "#EEEAF3" } }, // 15.4 / 15.8
          heading: { value: { base: "#221C2E", _dark: "#EEEAF3" } },
          title: { value: { base: "#2A2338", _dark: "#E6E1EE" } },
          section: { value: { base: "#3D3650", _dark: "#D3CCDD" } },
          body: { value: { base: "#4A445A", _dark: "#C9C2D4" } }, // 9.0 / 11
          secondary: { value: { base: "#5E5870", _dark: "#B4ADC2" } }, // 6.3 / 8.6
          label: { value: { base: "#4A445A", _dark: "#C9C2D4" } },
          muted: { value: { base: "#5E5870", _dark: "#B4ADC2" } },
          subtle: { value: { base: "#625C74", _dark: "#A9A2B7" } }, // ≥5.5 on cards
        },

        // ── Purple accent ───────────────────────────────────────────────────
        accent: {
          fg: { value: { base: "#8237BD", _dark: "#CFA2F7" } }, // text: 6.1 / 9.0
          strong: { value: { base: "#6C2BA0", _dark: "#E2C6FB" } },
          heading: { value: { base: "#8237BD", _dark: "#CFA2F7" } },
          brand: { value: { base: "#AD49E1", _dark: "#C27FEC" } }, // decoration & large text only
          soft: { value: { base: "#D17EF5", _dark: "#E3B5F9" } }, // gradient end
          solid: { value: { base: "#8237BD", _dark: "#9446D1" } }, // white text: 6.5 / 5.2
          emphasis: { value: { base: "#6C2BA0", _dark: "#7F38B8" } }, // hover
          contrast: { value: { base: "white", _dark: "white" } },
          subtle: { value: { base: "rgba(130,55,189,0.08)", _dark: "rgba(207,162,247,0.12)" } },
          muted: { value: { base: "rgba(130,55,189,0.16)", _dark: "rgba(207,162,247,0.22)" } },
          border: { value: { base: "rgba(130,55,189,0.22)", _dark: "rgba(207,162,247,0.30)" } },
          glow: { value: { base: "rgba(173,73,225,0.45)", _dark: "rgba(207,162,247,0.55)" } },
          tint: { value: { base: "#F1EAFB", _dark: "rgba(207,162,247,0.12)" } },
        },

        // ── Warm secondary (peach, echoing the flowers); use sparingly ──────
        warm: {
          fg: { value: { base: "#B5532F", _dark: "#F6B49B" } }, // text: 4.6 / 9.7
          solid: { value: { base: "#F4A58A", _dark: "#F6B49B" } }, // decoration
          subtle: { value: { base: "rgba(244,165,138,0.20)", _dark: "rgba(246,180,155,0.14)" } },
        },

        // ── Status ──────────────────────────────────────────────────────────
        status: {
          success: { value: { base: "#15803D", _dark: "#4ADE80" } },
          successBg: { value: { base: "rgba(34,197,94,0.12)", _dark: "rgba(74,222,128,0.12)" } },
          error: { value: { base: "#B42318", _dark: "#FDA29B" } },
          errorBg: { value: { base: "rgba(240,68,56,0.10)", _dark: "rgba(253,162,155,0.12)" } },
        },

        // ── Borders ─────────────────────────────────────────────────────────
        line: {
          subtle: { value: { base: "rgba(34,28,46,0.08)", _dark: "rgba(255,255,255,0.08)" } },
          hover: { value: { base: "rgba(130,55,189,0.35)", _dark: "rgba(207,162,247,0.45)" } },
          input: { value: { base: "rgba(34,28,46,0.18)", _dark: "rgba(255,255,255,0.18)" } },
        },

        // ── Work-experience timeline (all pass AA as small bold text) ───────
        timeline: {
          pink: { value: { base: "#C03A66", _dark: "#F49AB8" } },
          purple: { value: { base: "#8237BD", _dark: "#CFA2F7" } },
          amber: { value: { base: "#A2520A", _dark: "#FBBF24" } },
          green: { value: { base: "#047857", _dark: "#34D399" } },
        },

        // ── Automation workflow diagram (n8n-style) ─────────────────────────
        // Intentionally dark in BOTH site themes, so single values.
        flow: {
          canvas: { value: "#17141D" },
          grid: { value: "#2E2938" },
          node: { value: "#24202C" },
          border: { value: "#3A3446" },
          text: { value: "#EEEAF3" },
          subtext: { value: "#B0A9BD" },
          edge: { value: "#4D4659" },
          success: { value: "#22C55E" },
          accent: { value: "#CFA2F7" },
          haloLilac: { value: "rgba(207,162,247,0.35)" }, // featured card preview glow
          haloPeach: { value: "rgba(246,180,155,0.22)" },
          kind: {
            trigger: { value: "#F472B6" },
            http: { value: "#818CF8" },
            ai: { value: "#CFA2F7" },
            code: { value: "#A3E635" },
            logic: { value: "#FACC15" },
            transform: { value: "#2DD4BF" },
            email: { value: "#F87171" },
            calendar: { value: "#38BDF8" },
          },
          branch: {
            true: { value: "#CFA2F7" },
            false: { value: "#FB923C" },
            interview: { value: "#60A5FA" },
            offer: { value: "#F472B6" },
            onboarding: { value: "#34D399" },
          },
        },
      },

      shadows: {
        elev: {
          sm: { value: ELEVATION.sm },
          md: { value: ELEVATION.md },
          lg: { value: ELEVATION.lg },
        },
        // older names, kept so every component shares the same scale
        drawer: { value: ELEVATION.lg },
        skill: { rest: { value: ELEVATION.sm }, hover: { value: ELEVATION.md } },
        experience: { rest: { value: ELEVATION.sm } },
        project: { rest: { value: ELEVATION.sm }, hover: { value: ELEVATION.lg } },
        contact: { rest: { value: ELEVATION.md } },
      },
    },
  },
});
