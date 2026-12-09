"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import { Check } from "./Icons";

type ListProps = { items: string[]; hot?: boolean; highlightFirst?: boolean; className?: string };

/** Check list of plan features. Lines ending in ":" ("Everything in Launch, plus:") render as a small label. */
export function PlanFeatureList({ items, hot, highlightFirst, className = "" }: ListProps) {
  return (
    <ul className={`flex flex-col gap-3 text-[1rem] leading-snug ${className}`}>
      {items.map((item, i) =>
        item.trim().endsWith(":") ? (
          <li key={item} className={`pt-1 text-[0.82rem] font-bold uppercase tracking-[0.08em] ${hot ? "text-white" : "text-[#ff8a8f]"}`}>
            {item}
          </li>
        ) : (
          <li key={item} className="grid grid-cols-[1.25rem_1fr] items-start gap-2.5">
            <Check className={`mt-0.5 h-5 w-5 ${hot ? "text-white" : "text-[#ff8a8f]"}`} />
            <span className={highlightFirst && i === 0 ? "font-bold" : undefined}>{item}</span>
          </li>
        ),
      )}
    </ul>
  );
}

type CardProps = {
  className?: string;
  hot?: boolean;
  head: ReactNode;
  toggleLabel: string;
  children: ReactNode;
};

/**
 * Plan card whose feature list opens on hover (desktop), tap (touch) or keyboard focus.
 * The motion is CSS only (.plan-card / .plan-reveal in globals.css); state is just the tap toggle.
 */
export function PlanCard({ className = "", hot, head, toggleLabel, children }: CardProps) {
  const [open, setOpen] = useState(false);
  const onCard = (e: MouseEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("a,button")) return;
    setOpen((o) => !o);
  };
  return (
    <article onClick={onCard} className={`plan-card ${hot ? "plan-card-hot" : ""} ${open ? "is-open" : ""} ${className}`}>
      {head}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center justify-between gap-2 text-start text-[0.82rem] font-bold uppercase tracking-[0.1em] ${hot ? "text-white" : "text-[#e4dcde]"}`}
      >
        {toggleLabel}
        <span className={`plan-plus grid h-7 w-7 shrink-0 place-items-center rounded-full border text-[1rem] leading-none ${hot ? "border-white/60" : "border-white/25"}`} aria-hidden>
          +
        </span>
      </button>
      <div className="plan-reveal">
        <div>{children}</div>
      </div>
    </article>
  );
}

/** "Year-End Offer" ribbon label with a short two-or-three word note beside it. */
export function OfferBadge({ hot, note, label = "Year-End Offer" }: { hot?: boolean; note: string; label?: string }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 whitespace-nowrap text-[0.7rem] font-extrabold uppercase leading-none tracking-[0.03em] sm:text-[0.76rem] sm:tracking-[0.06em]">
      <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 ${hot ? "bg-white text-a1-pink" : "bg-a1-gradient text-white"}`}>
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" fill="currentColor" aria-hidden>
          <path d="M8 1l1.9 4.4 4.6.4-3.5 3.1 1.1 4.6L8 11.1 3.9 13.5 5 8.9 1.5 5.8l4.6-.4z" />
        </svg>
        {label}
      </span>
      <span className={hot ? "text-white" : "text-[#ff8a8f]"}>{note}</span>
    </span>
  );
}
