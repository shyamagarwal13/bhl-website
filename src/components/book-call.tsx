"use client";

import { useContact } from "./contact";

/*
 * "Book a call". With NEXT_PUBLIC_BOOKING_URL set (a Cal.com or Calendly link) it opens the
 * scheduler in a new tab; without one it opens the contact dialog, which saves the lead.
 */
const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL;

const styles = {
  solid:
    "group inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-6 text-[14.5px] font-semibold text-[#07080a] shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_8px_30px_-8px_rgba(232,137,58,0.45)] transition-[transform,box-shadow] duration-300 hover:scale-[1.03] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_10px_44px_-6px_rgba(232,137,58,0.65)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white",
  ink:
    "group inline-flex h-12 items-center gap-2.5 rounded-full bg-[#111418] px-6 text-[14.5px] font-semibold text-white shadow-[0_1px_0_rgba(255,255,255,0.1)_inset,0_10px_30px_-12px_rgba(17,20,24,0.6)] transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111418]",
  "ghost-light":
    "group inline-flex h-10 items-center gap-2 rounded-full border border-[#d6d6d2] bg-white/70 px-4.5 text-[13.5px] font-medium text-[#2b3036] backdrop-blur transition-colors hover:border-[#111418] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111418]",
  text:
    "group inline-flex items-center gap-1.5 text-[15px] text-inherit underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4",
  "on-color":
    "group inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-6 text-[15px] font-medium text-[#0b0b0c] transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white",
  ghost:
    "group inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4.5 text-[13.5px] font-medium text-white/85 backdrop-blur transition-colors hover:border-white/30 hover:bg-white/[0.07] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white",
};

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">
      <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BookCall({
  variant = "solid",
  label = "Book a call",
  contactOnly = false,
}: {
  variant?: keyof typeof styles;
  label?: string;
  /** Always open the contact dialog, even when a booking link is configured. */
  contactOnly?: boolean;
}) {
  const open = useContact();
  const className = styles[variant];
  if (BOOKING_URL && !contactOnly) {
    return (
      <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={className}>
        {label} <Arrow />
      </a>
    );
  }
  return (
    <button type="button" onClick={() => open()} className={className}>
      {label} <Arrow />
    </button>
  );
}
