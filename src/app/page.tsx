import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { DemoForm } from "@/components/demo-form";
import { ProductShot } from "@/components/product-shot";
import { Reveal } from "@/components/reveal";
import { Marquee } from "@/components/marquee";
import { Showcase } from "@/components/showcase";
import { UseCases } from "@/components/use-cases";
import { Statement } from "@/components/statement";
import { NumberIsNotAnAnswer } from "@/components/philosophy";
import { SectionHead } from "@/components/section-head";
import { TwoDashboards } from "@/components/two-dashboards";
import { Instruments } from "@/components/instruments";
import { Lifecycle } from "@/components/lifecycle";
import { HowWeSee } from "@/components/how-we-see";
import { HowItWorks } from "@/components/how-it-works";

function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`mx-auto max-w-[var(--maxw)] px-6 ${className}`}>
      {children}
    </section>
  );
}

/* --- hero ----------------------------------------------------------------- */

/*
 * The nav is sticky and transparent, so it occupies 76px of flow in which the flat body paper
 * showed through — a visible band between the black announcement bar and the point where the
 * hero's bloom began. Pull the hero up by exactly that height and pad the content back down,
 * so the gradient starts under the black bar and nothing else moves.
 *
 * `z-0` matters here: the hero is positioned and comes after the header in the DOM, so
 * without an explicit stacking order it would paint over the nav.
 */
function Hero() {
  return (
    <div className="refraction grain relative z-0 -mt-[76px] overflow-hidden pt-[76px]">
      <Section className="relative pt-20 sm:pt-24">
        <div className="mx-auto max-w-5xl text-center">
          <Reveal>
            {/* The category term as a chip rather than a stretched mono eyebrow — the
                phrase is too long to survive 0.16em tracking at 11px, which is what made
                it look cramped. A pill gives it a shape and lets it sit in sentence case. */}
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 py-1.5 pl-2 pr-3.5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-ink" />
              <span className="text-[12.5px] font-semibold tracking-tight text-ink-2">
                Make every AI dollar pay off
              </span>
            </span>
          </Reveal>

          <Reveal delay={80}>
            {/* Sized to hold each line on a single line from lg up; it still wraps on narrow
                screens, where two balanced lines read better than 20px type. */}
            <h1 className="display mx-auto mt-6 max-w-[19ch] text-[2.05rem] sm:max-w-none sm:text-[2.6rem] lg:text-[2.85rem]">
              <span className="block text-balance">
                The control layer for AI spend
              </span>
              {/* The refraction lands on the promise, which is what the rest of the page
                  has to pay off. */}
              <span className="refract block text-balance">
                in software factories.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            {/*
                Two marks, not four: the method and what you walk away with. Marking the
                middle clauses too made the paragraph read as someone else's revision notes —
                when everything is emphasized, nothing is.

                Both in the same amber. A real highlighter is one color; two different
                ones in a single paragraph reads as a color-coding system the reader is
                expected to decode, and there's nothing to decode here.
            */}
            <p className="mx-auto mt-8 max-w-xl text-[1.0625rem] leading-[1.95] text-ink-3">
              Today&apos;s tools show what changed, not why. Behold&apos;s agents learn how your
              people and agents work, measure what creates value, and run{" "}
              <span
                className="mark whitespace-nowrap font-semibold text-ink"
                style={{ background: "color-mix(in srgb, var(--s4) 32%, transparent)" }}
              >
                causal analysis
              </span>{" "}
              on your own data, so every answer comes with{" "}
              <span
                className="mark whitespace-nowrap font-semibold text-ink"
                style={{ background: "color-mix(in srgb, var(--s4) 32%, transparent)" }}
              >
                what to change
              </span>
              .
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex justify-center">
              {/* The relative box wraps only the form. Put it on the flex row instead and
                  `left-full` resolves against the full container width, which pushes the
                  note off the right edge where the section's overflow-hidden silently
                  eats it — no layout overflow to warn you, just missing content.

                  It needs its own width: as a bare flex item it shrank to fit its contents,
                  so the form's `max-w-[440px]` never resolved and the pill sat at 375px.
                  That left the placeholder 20px of slack, which any font fallback ate. */}
              <div className="relative w-full max-w-[440px]">
                <DemoForm />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-full top-1/2 ml-4 hidden -translate-y-1/2 items-center gap-2 lg:flex"
                >
                  {/*
                    Hand-drawn arrow pointing back at the button. The head is built from
                    two barbs rotated ±30° off the *reverse* of the curve's end tangent —
                    the previous one had a barb on the wrong side, which is why it read
                    as a tick rather than an arrowhead.
                  */}
                  <svg width="50" height="30" viewBox="0 0 50 30" fill="none">
                    <path
                      d="M48 23.5C37.5 26.5 15.5 23 4.5 10.5"
                      stroke="var(--ink-4)"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                    <path
                      d="M4.5 10.5 7 18.6M4.5 10.5 12.6 13"
                      stroke="var(--ink-4)"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="hand whitespace-nowrap text-[1.15rem] text-ink-3">
                    we reply within a day
                  </span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={300}>
          <div className="mt-16">
            <ProductShot />
          </div>
        </Reveal>
      </Section>
    </div>
  );
}

/* --- marquee -------------------------------------------------------------- */

function ReadsFrom() {
  return (
    <Section className="py-14">
      <p className="mb-7 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-ink-4">
        Reads from the systems you already run
      </p>
      <Marquee
        items={[
          "GitHub",
          "GitLab",
          "Claude Code",
          "GitHub Copilot",
          "Cursor",
          "Anthropic",
          "OpenAI",
          "AWS Bedrock",
          "Google Vertex",
          "LiteLLM",
          "Jira",
          "Linear",
          "Slack",
        ]}
      />
    </Section>
  );
}

/* --- what we do ----------------------------------------------------------- */

/* The visual proof of the parity claim: the grid above says what we do, this shows it.
   Kept on the same white ground as `Platform` so the two read as one stretch of product
   rather than two competing sections. */
function Product() {
  return (
    <Section id="model" className="pb-24">
      <SectionHead
        width="wide"
        title={<>One view of the whole lifecycle, for people and agents.</>}
      />

      <div className="mt-12">
        <Showcase />
      </div>
    </Section>
  );
}

/* --- CTA ------------------------------------------------------------------ */

function Cta() {
  return (
    <Section className="py-24">
      <Reveal>
        {/* px-8 on a 320px screen leaves the panel 208px of usable width, which is 2px more
            than the email placeholder needs; drop to px-6 there for real headroom */}
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-20 text-center sm:px-8">
          {/* The prism again, this time as light inside the dark. */}
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              background:
                "conic-gradient(from 200deg at 50% -10%, transparent 0deg, color-mix(in srgb, var(--s1) 55%, transparent) 14deg, color-mix(in srgb, var(--s2) 48%, transparent) 22deg, color-mix(in srgb, var(--s3) 42%, transparent) 29deg, color-mix(in srgb, var(--s4) 40%, transparent) 36deg, color-mix(in srgb, var(--s5) 34%, transparent) 43deg, transparent 54deg)",
            }}
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="display text-balance text-[2.4rem] text-white sm:text-[3rem]">
              Bring evidence to the next budget conversation.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-[1.0625rem] leading-relaxed text-white/70">
              We&apos;re working with a small number of engineering organizations. Each one
              starts with a question about its AI rollout, answered from its own data, and the
              answer stays live on the platform.
            </p>
            <div id="demo" className="mt-9 flex scroll-mt-32 justify-center">
              <DemoForm tone="dark" />
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

/* --- page ----------------------------------------------------------------- */

export default function Home() {
  return (
    <>
      <Nav />
      {/*
        Section order is the argument, and the background bands alternate across it so no
        two adjacent sections share a ground:

          problem → how the agents answer it, on a real example → why the answer is
          company-specific → questions we answer → the full surface, stated then
          shown → who uses it → who we are → the evidence → ask.
      */}
      <main>
        <Hero />
        <ReadsFrom />
        <TwoDashboards />
        <HowItWorks />
        <HowWeSee />
        <Instruments />
        <Lifecycle />
        <Product />
        <UseCases />
        <Statement />
        <NumberIsNotAnAnswer />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
