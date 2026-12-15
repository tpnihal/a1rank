"use client";

import Link from "next/link";
import { SERVICES, TOOLS, serviceHref } from "@/lib/site";
import { ArrowUpRight } from "./Icons";
import { Reveal } from "./Reveal";
import { ServiceArc } from "./ServiceArc";

const ITEMS = SERVICES.map((s) => ({ slug: s.slug, href: serviceHref(s), icon: s.icon, label: s.label, title: s.menuTitle, line: s.menuLine }));

/** Services as a curved shelf receding into depth: drag, swipe, arrows or keys turn the centre card to face you. */
export function Services() {
  return (
    <section id="services" className="bg-a1-ink px-2 py-3 md:px-4" data-glow>
      <div className="relative overflow-clip rounded-[2rem] bg-white py-14 text-a1-ink md:rounded-[2.75rem] md:py-20">
        <div className="wrap relative">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
            <Reveal>
              <p className="eyebrow text-a1-pink">What we do</p>
              <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-extrabold">
                Complete digital marketing, <span className="grad-text">one team.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link href="/services" className="inline-flex items-center gap-2 rounded-full bg-a1-ink px-5 py-2.5 text-[0.9rem] font-bold text-white transition hover:-translate-y-0.5 hover:bg-a1-pink">
                Explore all services <ArrowUpRight />
              </Link>
            </Reveal>
          </div>

          <ServiceArc items={ITEMS} open="Open service" prev="Previous service" next="Next service" />

          <Reveal className="mt-9 flex flex-wrap items-center gap-2">
            <span className="eyebrow mr-2 text-a1-stone">Powered by</span>
            {TOOLS.map((t) => (
              <span key={t} className="rounded-full bg-white px-3 py-1 text-[0.8rem] font-semibold text-a1-ink ring-1 ring-black/15">
                {t}
              </span>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
