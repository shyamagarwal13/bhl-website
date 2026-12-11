import { Logomark } from "@/components/brand";
import { BookCall } from "@/components/book-call";
import { CarnegieMellonMark, GoogleMark, MicrosoftMark, StanfordMark } from "@/components/logos";
import { Strings } from "@/components/strings";

/*
 * Home (preview 14): the headline, who built it, and one image. Disordered threads (spend arriving
 * from many agents) pass through a single point and leave in order; the point follows the pointer.
 * The spend line sits in the panel, and the threads fade out behind it so they never cross the text.
 */

export default function Home() {
  return (
    <main className="min-h-[100svh] bg-[#eceee8] font-[family-name:var(--font-tight)] text-[#12171a] antialiased">
      <header className="flex items-center justify-between px-5 pt-5 text-[15px] sm:px-6">
        <span className="flex items-center gap-3">
          <Logomark size={17} />
          <span className="h-4 w-px bg-black/15" aria-hidden="true" />
          <span className="font-medium tracking-tight">Behold Labs</span>
        </span>
        <BookCall variant="text" label="Get in touch" contactOnly />
      </header>

      <section className="px-5 pt-[6vh] sm:px-6 sm:pt-[5vh]">
        <h1
          className="rise mx-auto max-w-[22ch] text-center text-[clamp(2.6rem,6vw,6.25rem)] font-medium leading-[0.98] tracking-[-0.045em] text-balance lg:max-w-none"
          style={{ ["--d" as string]: "80ms" }}
        >
          The improvement engine for <br className="hidden lg:block" />
          <span className="text-[#2b7a66]">human&nbsp;+&nbsp;agent</span> engineering teams.
        </h1>
      </section>

      <section className="rise px-5 pt-[5vh] sm:px-6 sm:pt-[4vh]" style={{ ["--d" as string]: "150ms" }}>
        <p className="text-center text-[15px] text-black/50 sm:text-[16px]">
          From scientists and engineers at the world&rsquo;s leading AI organizations
        </p>
        <ul className="mx-auto mt-5 flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-6 text-black sm:mt-5 sm:gap-x-16">
          <li><CarnegieMellonMark height={30} className="h-[22px] w-auto sm:h-[30px]" /></li>
          <li><StanfordMark height={21} className="h-[15px] w-auto sm:h-[21px]" /></li>
          <li><GoogleMark height={27} className="h-[20px] w-auto sm:h-[27px]" /></li>
          <li><MicrosoftMark height={28} className="h-[20px] w-auto sm:h-[28px]" /></li>
        </ul>
      </section>

      <section className="px-5 pt-[5vh] sm:px-6 sm:pt-[5vh]">
        <div className="rise relative h-[50vh] min-h-[420px] overflow-hidden bg-[#2b7a66]" style={{ ["--d" as string]: "220ms" }}>
          <Strings messy className="absolute inset-0 h-full w-full cursor-crosshair touch-none" />
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(ellipse 55% 60% at 0% 100%, #2b7a66 45%, rgba(43,122,102,0.85) 60%, rgba(43,122,102,0) 100%)" }}
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-start gap-4 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-7">
            <p className="max-w-[18ch] text-[clamp(1.5rem,2.6vw,2.4rem)] font-medium leading-[1.05] tracking-[-0.03em] text-white">
              Know what your AI spend actually does.
            </p>
            <div className="pointer-events-auto">
              <BookCall variant="on-color" />
            </div>
          </div>
        </div>
      </section>

      <footer className="px-5 pb-6 pt-6 sm:px-6">
        <p className="text-center text-[13px] text-black/40">© 2026 Behold Labs</p>
      </footer>
    </main>
  );
}
