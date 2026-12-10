import { Inter, Inter_Tight, Source_Serif_4 } from "next/font/google";
import "./home.css";

/*
 * The one-screen homepage (chosen from preview variant 11 on 2026-12-10). The full earlier site
 * is kept on GitHub: branch `full-site`, tag `full-site-live-2026-12-10`.
 */

const inter = Inter({ variable: "--font-pv-sans", subsets: ["latin"], display: "swap" });
const tight = Inter_Tight({ variable: "--font-tight", subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const serif = Source_Serif_4({ variable: "--font-wordmark-serif", subsets: ["latin"], weight: "600", display: "swap" });

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return <div className={`pv ${inter.variable} ${tight.variable} ${serif.variable}`}>{children}</div>;
}
