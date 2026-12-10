import { BookCall } from "@/components/book-call";
import { Strings } from "@/components/strings";

/*
 * Direction D: Swiss editorial. Light grey ground, one large grotesque statement set on a
 * twelve-column grid, small labels in the margin column, and one saturated panel carrying
 * the image: threads that wander in, pass through one narrow point, and leave in order.
 */

export default function D() {
  return (
    <main className="min-h-[100svh] bg-[#f3f3f1] font-[family-name:var(--font-tight)] text-[#0b0b0c] antialiased">
      <header className="grid grid-cols-2 gap-6 px-5 pt-5 text-[15px] sm:grid-cols-12 sm:px-6">
        <span className="font-medium sm:col-span-6">Behold Labs</span>
        <span className="hidden text-[#0b0b0c]/45 sm:col-span-4 sm:block">Private preview, 2026</span>
        <span className="text-right sm:col-span-2">
          <BookCall variant="text" />
        </span>
      </header>

      <section className="grid grid-cols-12 gap-x-6 px-5 pt-[9vh] sm:px-6 sm:pt-[11vh]">
        <p className="rise col-span-12 mb-4 text-[15px] text-[#0b0b0c]/45 sm:col-span-3 sm:mb-0 sm:pt-[0.9vw]">What we&apos;re building</p>
        <h1
          className="rise col-span-12 text-[clamp(2.6rem,5.5vw,5.75rem)] font-medium leading-[0.98] tracking-[-0.045em] sm:col-span-9 sm:indent-[18%]"
          style={{ ["--d" as string]: "80ms" }}
        >
          The control layer <span className="text-[#ff4f00]">→</span> for AI spend in software factories.
        </h1>
      </section>

      <section className="px-5 pt-[7vh] sm:px-6">
        <div className="rise relative h-[50vh] min-h-[420px] overflow-hidden bg-[#ff4f00]" style={{ ["--d" as string]: "220ms" }}>
          <Strings className="absolute inset-0 h-full w-full" interactive={false} />
          <div className="absolute inset-x-0 bottom-0 grid grid-cols-12 items-end gap-6 p-5 text-white sm:p-7">
            <p className="col-span-12 max-w-[26rem] text-[17px] leading-snug sm:col-span-6 sm:text-[19px]">
              Software is now built by fleets of AI agents. Behold decides where that spend goes, and proves what it returns.
            </p>
            <div className="col-span-12 sm:col-span-6 sm:text-right">
              <BookCall variant="on-color" />
            </div>
          </div>
        </div>
      </section>

      <footer className="grid grid-cols-12 gap-x-6 gap-y-3 px-5 pb-6 pt-8 text-[15px] sm:px-6">
        <span className="col-span-12 text-[#0b0b0c]/45 sm:col-span-3">Built by people from</span>
        <span className="col-span-12 sm:col-span-7">Carnegie Mellon, Stanford, Google, Microsoft</span>
        <span className="col-span-12 text-[#0b0b0c]/45 sm:col-span-2 sm:text-right">© 2026 Behold Labs</span>
      </footer>
    </main>
  );
}
