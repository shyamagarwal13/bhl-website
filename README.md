# Behold Labs — website

Marketing site for Behold Labs. **Currently a one-screen private-preview page** (`src/app/page.tsx`); the full site with all sections and product pages is archived at the git tag `full-site-2026-12` (and the `revamp` branch). Set `NEXT_PUBLIC_BOOKING_URL` to a Cal.com/Calendly link to make "Book a call" open a scheduler; without it, the button opens the contact form, which saves the lead. Next.js 16 (App Router) + Tailwind v4, deployed on Vercel.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build + type check
```

## Design

Clean light neutral, shared with the product app: white page, `#F7F7F5` bands, hairline
`#E7E7E4` borders, ink `#111418`. One accent, brand orange `#B45309` (tint `#FFF4E8`), used
sparingly for highlights and small marks; primary buttons are ink. Chart series keep their
own fixed order (`--s1`…`--s5`). Tokens live in `src/app/globals.css`.

Type: **Inter** for everything UI and body, **Instrument Serif** only for the hero and section
headlines (matching the pitch deck), **JetBrains Mono** only inside product mocks (URLs,
terminal lines).

## Structure

```
src/app/page.tsx          all sections, composed
src/app/layout.tsx        fonts + metadata
src/components/viz.tsx    the product visuals
src/components/nav.tsx    header (the only stateful component besides the form)
src/components/demo-form.tsx
```

`viz.tsx` deserves a note: the product imagery is **drawn, not screenshotted**. Real SVG
and CSS charts built from real arrays — they scale, they theme, they cost no image
bandwidth, and they can't go stale the way a screenshot of a shipping product does. The
numbers in them are illustrative sample data, chosen to be plausible rather than
flattering.

Two things there are load-bearing and easy to break:

- Charts sharing an axis take an explicit `domain`. Letting each series normalise to its
  own min/max makes their relative position meaningless — the wrong kind of chart for a
  company that sells measurement.
- Bar heights are in pixels, not percentages. A percentage height on a flex child whose
  parent has no resolved height collapses to zero and silently empties the chart.

## Content honesty

There are deliberately **no customer logos and no testimonials** — we don't have permission
for any yet, and inventing them is the fastest way to lose a technical buyer. The hero
strip lists integrations, which is a true statement. `SOC 2 Type II in progress` is
likewise accurate; update it when it isn't.

## Wiring left to do

- **Demo form** composes a `mailto:` draft so it works with no backend. Swap the submit
  handler in `demo-form.tsx` for a POST when there's a CRM; the markup won't change.
- **Domain** — `metadataBase` in `layout.tsx` assumes `beholdlabs.dev`.
- **Legal** — Privacy and Terms in the footer are placeholders.
- **Sign in** points at `#demo` until the app has a public login URL.
