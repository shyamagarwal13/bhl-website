import type { Metadata } from "next";
import { Instrument_Serif, Inter, Inter_Tight, JetBrains_Mono, Source_Serif_4 } from "next/font/google";
import { ContactProvider } from "@/components/contact";
import "./globals.css";

/*
 * Three voices, and they are meant to disagree.
 *
 * One family doing everything is what made the old page read as competent and anonymous:
 * a single grotesque at 800 says "software company" and nothing else. The argument here is
 * that measurement is an instrument rather than a dashboard, so the display face is an
 * engraved high-contrast serif — the lettering of a plate, a scale, a scientific
 * instrument — set against a plain working grotesque that carries the reading.
 */
const display = Instrument_Serif({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

// The working voice. Archivo is a grotesque with square-ish counters that holds its shape
// at 13px in a dense table, which is most of what this site is.
// Display grotesque for the Swiss-style direction.
const tight = Inter_Tight({
  variable: "--font-tight",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

// Only for the Stanford wordmark in the affiliations row.
const wordmarkSerif = Source_Serif_4({
  variable: "--font-wordmark-serif",
  subsets: ["latin"],
  weight: "600",
  display: "swap",
});

// Eyebrows, metrics, deltas — anything that behaves like an instrument reading.
const mono = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin"],
  display: "swap",
});

const title = "Behold Labs: the control layer for AI spend in software factories";
const description =
  "The control layer for AI spend in software factories. Built by researchers and engineers from Carnegie Mellon, Stanford, Google and Microsoft. In private preview.";

export const metadata: Metadata = {
  metadataBase: new URL("https://beholdlabs.dev"),
  title: {
    default: title,
    template: "%s · Behold",
  },
  description,
  keywords: [
    "AI impact measurement",
    "engineering intelligence",
    "AI coding ROI",
    "AI code quality",
    "developer productivity",
    "AI spend monitoring",
    "agent observability",
    "model routing",
    "software engineering metrics",
  ],
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Behold Labs",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} ${mono.variable} ${wordmarkSerif.variable} ${tight.variable}`}
    >
      <body className="min-h-screen bg-[#07080a]">
        {/* holds the single contact dialog, so the nav can open it without a pill */}
        <ContactProvider>{children}</ContactProvider>
      </body>
    </html>
  );
}
