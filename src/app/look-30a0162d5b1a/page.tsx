import Link from "next/link";

const VARIANTS = [
  { n: 1, name: "Swiss editorial", note: "Large grotesque type on a light grid, one orange panel with threads that pass through a single point." },
  { n: 2, name: "Instrument dial", note: "Dark, serif headline, a slowly turning dial of fine ticks with one orange arc." },
  { n: 3, name: "Warm glow", note: "Dark, bold sans headline over a slow amber glow." },
  { n: 4, name: "Editorial light", note: "Off-white paper, serif headline, black button, institution logos." },
  { n: 5, name: "Swiss editorial, revised", note: "Variant 1 with the edits: centred headline, AI spend in orange, logos above the panel, threads follow the pointer." },
  { n: 6, name: "Swiss editorial, 3D", note: "Variant 5 with a 3D image: scattered spend passes through one glass plane and leaves in ordered lanes; some is stopped. Move the pointer to orbit." },
  { n: 7, name: "Swiss editorial, Behold green", note: "Variant 5 in the original site's colours: sage paper, green accent, petrol panel." },
  { n: 8, name: "Behold green, calmer threads", note: "Variant 7 with the disordered threads gathered into a cloud mid-left instead of covering the whole left side." },
  { n: 9, name: "Behold green, messier threads", note: "Variant 7 with the disordered threads spread over the full height and crossing more." },
  { n: 10, name: "One green", note: "Variant 9 with the panel in the same green as \u201cAI spend\u201d." },
  { n: 11, name: "One green, balanced logos", note: "Variant 10 with the four logos sized to look equal, and \u201cthe world\u2019s leading AI organizations\u201d." },
  { n: 12, name: "Improvement engine, subline below", note: "Variant 11 with the new headline; the spend line sits under it." },
  { n: 13, name: "Improvement engine, line in the panel", note: "Variant 11 with the new headline; the spend line sits in the green panel." },
  { n: 14, name: "Line in the panel, threads fade behind", note: "Variant 13 with the threads fading out under the spend line." },
];

export default function Index() {
  return (
    <main className="min-h-[100svh] bg-[#f3f3f1] px-6 py-16 font-[family-name:var(--font-tight)] text-[#0b0b0c] sm:px-12">
      <p className="text-[15px] text-black/45">Behold Labs · one-screen page, fourteen directions</p>
      <ul className="mt-10 divide-y divide-black/10 border-y border-black/10">
        {VARIANTS.map((v) => (
          <li key={v.n}>
            <Link href={`/look-30a0162d5b1a/${v.n}`} className="grid grid-cols-12 gap-4 py-6 hover:bg-black/[0.03]">
              <span className="col-span-2 text-[clamp(2rem,4vw,3.5rem)] font-medium leading-none tracking-[-0.04em] sm:col-span-1">{v.n}</span>
              <span className="col-span-10 sm:col-span-11">
                <span className="block text-[22px] font-medium tracking-tight">{v.name} →</span>
                <span className="mt-1 block max-w-xl text-[15px] text-black/55">{v.note}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
