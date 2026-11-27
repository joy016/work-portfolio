import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed, Fredoka } from "next/font/google";
import "./globals.css";
import { Provider } from "../components/ui/provider";

// Labels, nav, buttons
const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-body",
});

// Paragraphs (regular width reads better than condensed on small screens)
const barlowText = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-text",
});

// Headings
const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Edijoy Lejas · Front End Developer",
  description:
    "Portfolio of Edijoy (Joy) Lejas, a React.js-focused front end developer building clean, user-friendly interfaces.",
  openGraph: {
    title: "Edijoy Lejas · Front End Developer",
    description:
      "React.js-focused front end developer building clean, user-friendly interfaces.",
    type: "website",
    // PLACEHOLDER: add `url` and an `images` entry (1200×630) once the site has a domain.
  },
  twitter: {
    card: "summary",
    title: "Edijoy Lejas · Front End Developer",
    description:
      "React.js-focused front end developer building clean, user-friendly interfaces.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // enables env(safe-area-inset-*) on notched phones
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F8F2" },
    { media: "(prefers-color-scheme: dark)", color: "#141118" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${barlow.variable} ${barlowText.variable} ${fredoka.variable}`}
    >
      <body className="min-h-full flex flex-col">
        <Provider>{children} </Provider>
      </body>
    </html>
  );
}
