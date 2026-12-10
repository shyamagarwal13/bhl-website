import type { Metadata } from "next";
import { Inter, Inter_Tight, Source_Serif_4 } from "next/font/google";
import "./preview.css";

/*
 * Unlisted previews of the one-screen page, for the team to compare. Not linked from the
 * site and kept out of search engines.
 */

const inter = Inter({ variable: "--font-pv-sans", subsets: ["latin"], display: "swap" });
const tight = Inter_Tight({ variable: "--font-tight", subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const serif = Source_Serif_4({ variable: "--font-wordmark-serif", subsets: ["latin"], weight: "600", display: "swap" });

export const metadata: Metadata = {
  title: "Behold Labs · preview",
  robots: { index: false, follow: false, nocache: true },
};

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  return <div className={`pv ${inter.variable} ${tight.variable} ${serif.variable}`}>{children}</div>;
}
