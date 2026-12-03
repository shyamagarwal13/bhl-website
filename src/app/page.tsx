import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { DemoForm } from "@/components/demo-form";
import { ProductShot } from "@/components/product-shot";
import { Reveal } from "@/components/reveal";
import { Marquee } from "@/components/marquee";
import { UseCases } from "@/components/use-cases";
import { Statement } from "@/components/statement";
import { NumberIsNotAnAnswer } from "@/components/philosophy";
import { SectionHead } from "@/components/section-head";
import { TwoDashboards } from "@/components/two-dashboards";
import { Instruments } from "@/components/instruments";
import { Lifecycle } from "@/components/lifecycle";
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
    <div className="refraction grain relative z-0 -mt-16 overflow-hidden pt-16">
      <Section className="relative pb-16 pt-20 sm:pb-20 sm:pt-28">
        <div className="mx-auto max-w-5xl text-center">
          <Reveal>
            {/* The category term as a chip rather than a stretched mono eyebrow — the
                phrase is too long to survive 0.16em tracking at 11px, which is what made
                it look cramped. A pill gives it a shape and lets it sit in sentence case. */}
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-tint py-1 pl-2.5 pr-3">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="text-[13px] font-medium text-accent-2">
                Make every AI dollar pay off
              </span>
            </span>
          </Reveal>

          <Reveal delay={80}>
            {/* Sized to hold each line on a single line from lg up; it still wraps on narrow
                screens, where two balanced lines read better than 20px type. */}
            <h1 className="display mx-auto mt-7 max-w-[16ch] text-[2.6rem] sm:max-w-none sm:text-[3.6rem] lg:text-[4.4rem]">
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
            <p className="mx-auto mt-7 max-w-[34rem] text-[1.0625rem] leading-[1.7] text-ink-3 sm:text-[1.125rem]">
              Today&apos;s tools show what changed, not why. Behold&apos;s agents learn how your
              people and agents work, measure what creates value, and run{" "}
              <span className="font-medium text-ink">
                causal analysis
              </span>{" "}
              on your own data, so every answer comes with{" "}
              <span className="font-medium text-ink">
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
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={300}>
          <div className="mt-16 sm:mt-20">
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
      <p className="mb-7 text-center text-[12.5px] font-semibold text-ink-4">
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

/* --- CTA ------------------------------------------------------------------ */

function Cta() {
  return (
    <Section className="py-24">
      <Reveal>
        {/* px-8 on a 320px screen leaves the panel 208px of usable width, which is 2px more
            than the email placeholder needs; drop to px-6 there for real headroom */}
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-20 text-center sm:px-8">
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
        <Statement />
        <TwoDashboards />
        <HowItWorks />
        <Instruments />
        <Lifecycle />
        <UseCases />
        <NumberIsNotAnAnswer />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
