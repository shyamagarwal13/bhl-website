import { Logomark } from "@/components/brand";
import { BookCall } from "@/components/book-call";
import { CarnegieMellonMark, GoogleMark, MicrosoftMark, StanfordMark } from "@/components/logos";
import { Strings } from "@/components/strings";

/*
 * Direction 1: Swiss editorial. Light grey ground, one large grotesque statement on a
 * twelve-column grid, and one orange panel carrying the image: threads that wander in, pass
 * through a single point, and leave in order. The point follows the pointer.
 */

export default function One() {
  return (
    <main className="min-h-[100svh] bg-[#f3f3f1] font-[family-name:var(--font-tight)] text-[#0b0b0c] antialiased">
      <header className="flex items-center justify-between px-5 pt-5 text-[15px] sm:px-6">
        <span className="flex items-center gap-3">
          <Logomark size={17} />
          <span className="h-4 w-px bg-black/15" aria-hidden="true" />
          <span className="font-medium tracking-tight">Behold Labs</span>
        </span>
        <BookCall variant="text" />
      </header>

      <section className="px-5 pt-[9vh] sm:px-6 sm:pt-[11vh]">
        <h1
          className="rise mx-auto max-w-[22ch] text-center text-[clamp(2.6rem,6vw,6.25rem)] font-medium leading-[0.98] tracking-[-0.045em] text-balance lg:max-w-none"
          style={{ ["--d" as string]: "80ms" }}
        >
          The control layer for <span className="text-[#ff4f00]">AI&nbsp;spend</span>{" "}
          <br className="hidden lg:block" />
          in software factories.
        </h1>
      </section>

      <section className="px-5 pt-[7vh] sm:px-6">
        <div className="rise relative h-[50vh] min-h-[420px] overflow-hidden bg-[#ff4f00]" style={{ ["--d" as string]: "220ms" }}>
          <Strings className="absolute inset-0 h-full w-full cursor-crosshair touch-none" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 grid grid-cols-12 items-end gap-6 p-5 text-white sm:p-7">
            <p className="col-span-12 max-w-[26rem] text-[17px] leading-snug sm:col-span-6 sm:text-[19px]">
              Software is now built by fleets of AI agents. Behold decides where that spend goes, and proves what it returns.
            </p>
            <div className="pointer-events-auto col-span-12 sm:col-span-6 sm:text-right">
              <BookCall variant="on-color" />
            </div>
          </div>
        </div>
      </section>

      <footer className="grid grid-cols-12 items-center gap-x-6 gap-y-5 px-5 pb-7 pt-8 sm:px-6">
        <span className="col-span-12 text-[15px] text-black/45 md:col-span-3">Built by people from</span>
        <ul className="col-span-12 flex flex-wrap items-center gap-x-10 gap-y-4 text-[#0b0b0c]/75 md:col-span-7">
          <li><CarnegieMellonMark height={20} className="h-[16px] w-auto sm:h-[20px]" /></li>
          <li><StanfordMark height={18} className="h-[14px] w-auto sm:h-[18px]" /></li>
          <li><GoogleMark height={21} className="h-[17px] w-auto sm:h-[21px]" /></li>
          <li><MicrosoftMark height={20} className="h-[16px] w-auto sm:h-[20px]" /></li>
        </ul>
        <span className="col-span-12 text-[15px] text-black/45 md:col-span-2 md:text-right">© 2026 Behold Labs</span>
      </footer>
    </main>
  );
}
