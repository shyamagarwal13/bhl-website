import { Logomark } from "@/components/brand";
import { BookCall } from "@/components/book-call";
import { AffiliationRow } from "@/components/affiliation-row";

/* Direction A: editorial, light. Paper ground, one serif headline, nothing moving but the entrance. */

export default function A() {
  return (
    <main className="relative isolate flex min-h-[100svh] flex-col bg-[#f7f7f5] text-[#111418]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(#e7e7e4_1px,transparent_1px),linear-gradient(90deg,#e7e7e4_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_42%,black,transparent_75%)] opacity-70"
      />
      <header className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-6 pt-6 sm:px-10 sm:pt-8">
        <span className="flex items-center gap-3">
          <Logomark size={19} />
          <span className="h-4 w-px bg-[#d6d6d2]" aria-hidden="true" />
          <span className="text-[14px] font-medium tracking-tight text-[#2b3036]">Behold Labs</span>
        </span>
        <BookCall variant="ghost-light" />
      </header>

      <section className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col items-center justify-center px-6 py-20 text-center sm:px-10">
        <p className="rise inline-flex items-center gap-2 text-[13px] font-medium text-[#6b7177]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#b45309]" aria-hidden="true" />
          In private preview
        </p>
        <h1
          className="rise mt-6 max-w-[17ch] font-display text-[clamp(2.75rem,5.8vw,5.25rem)] leading-[1.02] tracking-[-0.015em] text-balance"
          style={{ ["--d" as string]: "100ms" }}
        >
          The control layer for <em className="text-[#b45309]">AI spend</em> in software factories.
        </h1>
        <p
          className="rise mt-6 max-w-[33rem] text-[17px] leading-relaxed text-[#4b5157] sm:text-[18px]"
          style={{ ["--d" as string]: "200ms" }}
        >
          Software is now built by fleets of AI agents. Behold decides where that spend goes, and proves what it returns.
        </p>
        <div className="rise mt-10" style={{ ["--d" as string]: "300ms" }}>
          <BookCall variant="ink" />
        </div>
      </section>

      <footer className="rise mx-auto w-full max-w-[1200px] px-6 pb-12 sm:px-10" style={{ ["--d" as string]: "450ms" }}>
        <AffiliationRow variant="logos" tone="light" />
      </footer>
    </main>
  );
}
