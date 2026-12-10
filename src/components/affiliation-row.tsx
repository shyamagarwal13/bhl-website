import { CarnegieMellonMark, GoogleMark, MicrosoftMark, StanfordMark } from "./logos";

/*
 * Where the team comes from. Two treatments:
 *   "logos"  the institutions' own marks in one ink, optically sized
 *   "names"  the names set in type, which keeps four very different marks from fighting
 */

const NAMES = ["Carnegie Mellon", "Stanford", "Google", "Microsoft"];

export function AffiliationRow({
  variant = "logos",
  tone = "light",
  align = "center",
}: {
  variant?: "logos" | "names";
  tone?: "light" | "dark";
  align?: "center" | "start";
}) {
  const label = tone === "dark" ? "text-white/40" : "text-[#6b7177]";
  const ink = tone === "dark" ? "text-white/50" : "text-[#4b5157]";
  const justify = align === "center" ? "justify-center text-center" : "justify-start";

  return (
    <div className={align === "center" ? "text-center" : ""}>
      <p className={`text-[11.5px] font-medium uppercase tracking-[0.18em] ${label}`}>
        Built by researchers and engineers from
      </p>
      {variant === "logos" ? (
        <ul className={`mt-6 flex flex-wrap items-center gap-x-12 gap-y-6 ${justify} ${ink}`}>
          <li><CarnegieMellonMark height={21} className="h-[16px] w-auto sm:h-[21px]" /></li>
          <li><StanfordMark height={19} className="h-[15px] w-auto sm:h-[19px]" /></li>
          <li><GoogleMark height={22} className="h-[17px] w-auto sm:h-[22px]" /></li>
          <li><MicrosoftMark height={21} className="h-[16px] w-auto sm:h-[21px]" /></li>
        </ul>
      ) : (
        <ul className={`mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 ${justify} ${ink}`}>
          {NAMES.map((n, i) => (
            <li key={n} className="flex items-center gap-3 text-[15px] font-medium tracking-tight">
              {i > 0 && <span aria-hidden="true" className="opacity-40">·</span>}
              {n}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
