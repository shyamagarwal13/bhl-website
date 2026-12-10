import { Logomark } from "@/components/brand";
import { BookCall } from "@/components/book-call";
import { AffiliationRow } from "@/components/affiliation-row";

/*
 * Direction C: the instrument. A fine dial of 240 ticks turns slowly behind the headline, with
 * one warm arc on it: spend, measured and held in range.
 */

const TICKS = 240;

function Dial() {
  const r = 380;
  return (
    <svg viewBox="-420 -420 840 840" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="arc" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f6c08a" stopOpacity="0" />
          <stop offset="60%" stopColor="#e8893a" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#e8893a" stopOpacity="1" />
        </linearGradient>
      </defs>
      <g className="dial-spin">
        {Array.from({ length: TICKS }, (_, i) => {
          const major = i % 10 === 0;
          const a = (i / TICKS) * Math.PI * 2;
          const r1 = major ? r - 22 : r - 10;
          return (
            <line
              key={i}
              x1={Math.cos(a) * r1}
              y1={Math.sin(a) * r1}
              x2={Math.cos(a) * r}
              y2={Math.sin(a) * r}
              stroke="white"
              strokeOpacity={major ? 0.28 : 0.11}
              strokeWidth={major ? 1.4 : 1}
            />
          );
        })}
        <path
          d={`M ${Math.cos(-2.2) * (r + 14)} ${Math.sin(-2.2) * (r + 14)} A ${r + 14} ${r + 14} 0 0 1 ${Math.cos(-0.9) * (r + 14)} ${Math.sin(-0.9) * (r + 14)}`}
          fill="none"
          stroke="url(#arc)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>
      <circle r={r - 60} fill="none" stroke="white" strokeOpacity="0.06" />
      <circle r={r - 160} fill="none" stroke="white" strokeOpacity="0.04" />
    </svg>
  );
}

export default function C() {
  return (
    <main className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#07080a] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[46%] -z-10 aspect-square w-[min(118vw,900px)] -translate-x-1/2 -translate-y-1/2 opacity-90">
        <Dial />
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(7,8,10,0.95)_0%,rgba(7,8,10,0.6)_45%,transparent_70%)]" />
      </div>

      <header className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-6 pt-6 sm:px-10 sm:pt-8">
        <span className="flex items-center gap-3">
          <Logomark size={19} tone="white" />
          <span className="h-4 w-px bg-white/20" aria-hidden="true" />
          <span className="text-[14px] font-medium tracking-tight text-white/75">Behold Labs</span>
        </span>
        <BookCall variant="ghost" />
      </header>

      <section className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col items-center justify-center px-6 py-20 text-center sm:px-10">
        <p className="rise inline-flex items-center gap-2 text-[13px] font-medium text-white/55">
          <span className="pulse h-1.5 w-1.5 rounded-full bg-[#e8893a]" aria-hidden="true" />
          In private preview
        </p>
        <h1
          className="rise mt-6 max-w-[16ch] font-display text-[clamp(2.75rem,5.8vw,5.25rem)] leading-[1.02] tracking-[-0.015em] text-balance"
          style={{ ["--d" as string]: "100ms" }}
        >
          The control layer for <em className="text-[#e8893a]">AI spend</em> in software factories.
        </h1>
        <p
          className="rise mt-6 max-w-[32rem] text-[17px] leading-relaxed text-white/55 sm:text-[18px]"
          style={{ ["--d" as string]: "200ms" }}
        >
          Software is now built by fleets of AI agents. Behold decides where that spend goes, and proves what it returns.
        </p>
        <div className="rise mt-10" style={{ ["--d" as string]: "300ms" }}>
          <BookCall />
        </div>
      </section>

      <footer className="rise mx-auto w-full max-w-[1200px] px-6 pb-12 sm:px-10" style={{ ["--d" as string]: "450ms" }}>
        <AffiliationRow variant="names" tone="dark" />
      </footer>
    </main>
  );
}
