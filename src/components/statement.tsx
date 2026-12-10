
/*
 * The statement, as a contained dark card on the light page.
 *
 * Previously a full-bleed band that pinned for a screen and a half. As a card it uses the
 * language the page already has — the CTA is a rounded ink panel with the prism glow — and
 * costs no extra page height, because the reveal is driven by the card's own travel
 * through the viewport rather than by a tall spacer holding it pinned.
 *
 * Words light as the card rises, with a faint halo on the lit ones so the sentence reads
 * as filling with light rather than only changing opacity.
 *
 * No citation line: the card no longer quotes a figure, only characterises the situation,
 * so a source note under it read as a footnote to nothing. The adoption claim is backed by
 * Google's DORA (as cited in our own 2x mandate paper) if it is ever challenged.
 */
const LEAD =
  "Every company is racing to become a software factory, and each one is trying something different. Most of it runs on hype and gut feel.";
const BODY =
  "Almost none of it has been studied carefully, and by the time a company sees what went wrong, it is too late. Every organization has different constraints, so no single metric can tell you how yours is performing. It takes causal analysis, run on your own data and re-run as tools and models change. We have spent more than a decade doing this science by hand. Behold's agents do it for every team.";


export function Statement() {
  return (
    <section className="mx-auto max-w-[var(--maxw)] px-4 py-24 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow">The problem</p>
        <p className="h2 mt-4 text-balance text-[1.9rem] text-ink sm:text-[2.6rem]">{LEAD}</p>
        <p className="mx-auto mt-6 max-w-2xl text-balance text-[1.0625rem] leading-relaxed text-ink-3">{BODY}</p>
      </div>
    </section>
  );
}
