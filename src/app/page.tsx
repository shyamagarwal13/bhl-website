import { Logomark } from "@/components/brand";
import { BookCall } from "@/components/book-call";
import { Field } from "@/components/field";
import { CarnegieMellonMark, GoogleMark, MicrosoftMark, StanfordMark } from "@/components/logos";

/*
 * The whole site is one screen while we are in private preview: what we are, who is behind
 * it, and a way to talk to us. The full site is archived at the git tag full-site-2026-12.
 */

const MARKS = [
  { key: "cmu", el: <CarnegieMellonMark height={24} className="h-[17px] w-auto sm:h-[24px]" /> },
  { key: "stanford", el: <StanfordMark height={24} className="h-[18px] w-auto sm:h-[24px]" /> },
  { key: "google", el: <GoogleMark height={23} className="h-[17px] w-auto sm:h-[23px]" /> },
  { key: "microsoft", el: <MicrosoftMark height={23} className="h-[16px] w-auto sm:h-[23px]" /> },
];

export default function Home() {
  return (
    <main className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#07080a] text-white">
      <Field />
      {/* keeps the copy legible over the field: darker on the left where the text sits */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_22%_50%,rgba(7,8,10,0.92)_0%,rgba(7,8,10,0.55)_55%,rgba(7,8,10,0)_100%)]"
      />

      <header className="relative z-10 mx-auto flex w-full max-w-[1240px] items-center justify-between px-6 pt-6 sm:px-10 sm:pt-8">
        <span className="flex items-center gap-3">
          <Logomark size={20} tone="white" />
          <span className="h-4 w-px bg-white/20" aria-hidden="true" />
          <span className="text-[14px] font-medium tracking-tight text-white/75">Behold Labs</span>
        </span>
        <BookCall variant="ghost" />
      </header>

      <section className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-1 flex-col justify-center px-6 py-16 sm:px-10">
        <p
          className="rise inline-flex w-fit items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11.5px] uppercase tracking-[0.14em] text-white/60 backdrop-blur"
          style={{ ["--d" as string]: "0ms" }}
        >
          <span className="pulse h-1.5 w-1.5 rounded-full bg-[#e8893a]" aria-hidden="true" />
          In private preview
        </p>

        <h1
          className="rise mt-7 max-w-[15ch] font-display text-[clamp(2.9rem,7.2vw,6.4rem)] leading-[0.98] tracking-[-0.02em] text-balance"
          style={{ ["--d" as string]: "120ms" }}
        >
          The control layer for <em className="shimmer italic">AI spend</em> in software factories.
        </h1>

        <p
          className="rise mt-7 max-w-[34rem] text-[clamp(1rem,1.35vw,1.1875rem)] leading-relaxed text-white/60"
          style={{ ["--d" as string]: "240ms" }}
        >
          Software is now built by fleets of AI agents. Behold decides where that spend goes, and proves what it returns.
        </p>

        <div className="rise mt-10" style={{ ["--d" as string]: "360ms" }}>
          <BookCall />
        </div>
      </section>

      <footer className="relative z-10 mx-auto w-full max-w-[1240px] px-6 pb-8 sm:px-10 sm:pb-10">
        <div className="rise border-t border-white/10 pt-7" style={{ ["--d" as string]: "520ms" }}>
          <p className="text-[12px] uppercase tracking-[0.14em] text-white/40">Built by researchers and engineers from</p>
          <ul className="mt-5 flex flex-wrap items-center gap-x-10 gap-y-5 text-white/55 sm:gap-x-14">
            {MARKS.map((m) => (
              <li key={m.key} className="transition-colors duration-300 hover:text-white/90">
                {m.el}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[12px] text-white/30">© {new Date().getFullYear()} Behold Labs</p>
        </div>
      </footer>
    </main>
  );
}
