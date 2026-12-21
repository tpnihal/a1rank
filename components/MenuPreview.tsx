import Link from "next/link";
import { serviceHref, type Service } from "@/lib/site";
import { ArrowUpRight } from "./Icons";

/** Right-hand column of the services menu: the hovered service in words, plus one clear next step. */
export function MenuPreview({ service, onNavigate }: { service: Service; onNavigate: () => void }) {
  return (
    <div className="flex flex-col rounded-2xl border border-black/[0.06] bg-neutral-50 p-5">
      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-a1-stone">{service.label}</p>
      <p className="mt-2 line-clamp-2 min-h-[2.75em] font-display text-[1.05rem] font-bold leading-snug text-a1-ink">{service.title}</p>
      <p className="mt-2 line-clamp-3 min-h-[4.875em] text-[0.84rem] leading-relaxed text-a1-stone">{service.blurb}</p>
      <Link href={serviceHref(service)} onClick={onNavigate} className="mt-3 inline-flex items-center gap-1.5 self-start text-[0.85rem] font-semibold text-a1-pink hover:underline">
        View service <ArrowUpRight className="h-3.5 w-3.5" />
      </Link>

      <span className="my-5 block h-px bg-black/[0.07]" />

      <p className="text-[0.95rem] font-bold leading-snug text-a1-ink">Not sure where to start?</p>
      <p className="mt-1 text-[0.84rem] leading-relaxed text-a1-stone">Get a free growth plan for your business.</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-4">
        <Link href="/contact" onClick={onNavigate} className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-a1-ink px-4 py-2.5 text-[0.85rem] font-semibold text-white transition-colors hover:bg-black">
          Talk to an expert <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
        <Link href="/services" onClick={onNavigate} className="inline-flex items-center gap-1.5 whitespace-nowrap text-[0.85rem] font-semibold text-a1-ink/80 hover:text-a1-ink">
          All services <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
