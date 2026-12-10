import { Logomark } from "@/components/brand";
import { BookCall } from "@/components/book-call";
import { AffiliationRow } from "@/components/affiliation-row";

/* Direction B: dark, with a slow warm glow behind a centred sans headline. */

export default function B() {
  return (
    <main className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#050506] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="aurora-1 absolute left-1/2 top-[38%] h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,137,58,0.34)_0%,rgba(232,137,58,0)_62%)] blur-2xl" />
        <div className="aurora-2 absolute left-[58%] top-[52%] h-[34rem] w-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(146,64,14,0.38)_0%,rgba(146,64,14,0)_65%)] blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <div className="grain absolute inset-0 opacity-[0.07] mix-blend-overlay" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_45%,transparent_40%,#050506_100%)]" />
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
        <p className="rise inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[12.5px] font-medium text-white/65 backdrop-blur">
          <span className="pulse h-1.5 w-1.5 rounded-full bg-[#e8893a]" aria-hidden="true" />
          In private preview
        </p>
        <h1
          className="rise mt-7 max-w-[16ch] bg-gradient-to-b from-white to-white/70 bg-clip-text text-[clamp(2.6rem,6vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-transparent text-balance"
          style={{ ["--d" as string]: "100ms" }}
        >
          The control layer for <span className="bg-gradient-to-r from-[#f6c08a] to-[#e8893a] bg-clip-text">AI spend</span> in software factories.
        </h1>
        <p
          className="rise mt-6 max-w-[33rem] text-[17px] leading-relaxed text-white/55 sm:text-[18px]"
          style={{ ["--d" as string]: "200ms" }}
        >
          Software is now built by fleets of AI agents. Behold decides where that spend goes, and proves what it returns.
        </p>
        <div className="rise mt-10" style={{ ["--d" as string]: "300ms" }}>
          <BookCall />
        </div>
      </section>

      <footer className="rise mx-auto w-full max-w-[1200px] px-6 pb-12 sm:px-10" style={{ ["--d" as string]: "450ms" }}>
        <AffiliationRow variant="logos" tone="dark" />
      </footer>
    </main>
  );
}
