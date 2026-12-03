import Link from "next/link";
import { LANDINGS } from "@/lib/landing-pages";
import { ArrowUpRight } from "./Icons";

/** Contextual links to the keyword landing pages, shown on hub pages. */
export function LandingLinks({ kind, heading, eyebrow }: { kind?: "service" | "location"; heading: string; eyebrow: string }) {
  const items = kind ? LANDINGS.filter((l) => l.kind === kind) : LANDINGS;
  return (
    <section className="bg-a1-paper py-14 text-a1-ink md:py-20">
      <div className="wrap">
        <p className="eyebrow text-a1-pink">{eyebrow}</p>
        <h2 className="section-title mt-4 max-w-[20ch]">{heading}</h2>
        <ul className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((l) => (
            <li key={l.slug}>
              <Link href={`/${l.slug}`} className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-black/10 bg-white px-5 py-4 transition hover:border-a1-ink">
                <span>
                  <span className="block font-display text-[1.05rem] font-bold">{l.name}</span>
                  <span className="mt-0.5 block text-[0.85rem] text-a1-stone">{l.serviceType} · {l.city}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-a1-stone transition group-hover:text-a1-pink" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
