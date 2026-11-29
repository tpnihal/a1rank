import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { ArrowUpRight, Check } from "@/components/Icons";
import { JsonLd, breadcrumbJsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { APP_TYPES, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Web Apps & Management Systems in Dubai",
  description:
    "A1 Rank builds web apps for UAE businesses: HR management, real estate management, supermarket management, inventory, CRM and booking systems.",
  alternates: { canonical: "/web-apps" },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Web app and management system development",
  provider: { "@type": "Organization", name: SITE.name, url: SITE.url },
  areaServed: "AE",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Web apps we build",
    itemListElement: APP_TYPES.map((a) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: a.name, description: a.text } })),
  },
};

export default function WebAppsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services" }, { name: "Web Apps", path: "/web-apps" }])} />
      <JsonLd data={serviceJsonLd} />
      <PageHero
        eyebrow="Web App Development"
        crumbs={[{ label: "Services", href: "/services" }, { label: "Web Apps" }]}
        title={
          <>
            Web apps that <span className="grad-text">run your business.</span>
          </>
        }
        lede="Six types of management systems we build for UAE businesses. Pick one, or tell us your own process and we will build it as a custom app."
      >
        <Link href="#apps" className="btn-primary">
          See the 6 apps
        </Link>
        <Link href="/contact" className="btn-ghost">
          Discuss my app
        </Link>
      </PageHero>

      <section id="apps" className="scroll-mt-24 bg-white py-16 text-a1-ink md:py-24">
        <div className="wrap">
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {APP_TYPES.map((a, i) => (
              <Reveal as="li" key={a.slug} delay={(i % 3) * 0.06} y={18}>
                <article id={a.slug} className={`scroll-mt-24 flex h-full flex-col rounded-[1.75rem] p-6 md:p-7 ${a.popular ? "bg-a1-ink text-white" : "bg-a1-paper ring-1 ring-inset ring-black/[0.07]"}`}>
                  <div className="flex items-center justify-between gap-3">
                    <span className={`font-mono text-[0.78rem] ${a.popular ? "text-a1-coral" : "text-a1-pink"}`}>{String(i + 1).padStart(2, "0")}</span>
                    {a.popular ? <span className="rounded-full bg-a1-gradient px-2.5 py-1 text-[0.64rem] font-bold uppercase tracking-wider text-white">Popular in UAE</span> : null}
                  </div>
                  <h2 className="mt-4 text-[1.4rem] font-bold leading-tight tracking-[-0.015em]">{a.name}</h2>
                  <p className={`mt-1 text-[0.9rem] font-semibold ${a.popular ? "text-a1-coral" : "text-a1-pink"}`}>{a.tagline}</p>
                  <p className={`mt-3 text-[0.98rem] leading-relaxed ${a.popular ? "text-white/75" : "text-a1-stone"}`}>{a.text}</p>
                  <ul className={`mt-5 divide-y ${a.popular ? "divide-white/10" : "divide-black/10"}`}>
                    {a.features.map((f) => (
                      <li key={f} className="grid grid-cols-[1.4rem_1fr] items-start gap-2 py-2.5 text-[0.94rem]">
                        <Check className="mt-1 h-4 w-4 text-a1-pink" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={`mt-auto inline-flex items-center gap-2 self-start rounded-full px-5 py-2.5 pt-2.5 text-[0.92rem] font-semibold ring-1 ring-inset transition ${a.popular ? "mt-6 ring-white/30 hover:bg-white hover:text-a1-ink" : "mt-6 ring-a1-ink/30 hover:bg-a1-ink hover:text-white"}`}
                  >
                    Enquire about this app <ArrowUpRight />
                  </Link>
                </article>
              </Reveal>
            ))}
          </ul>
          <p className="mt-10 text-center text-[0.95rem] text-a1-stone">
            Need something different? <Link href="/contact" className="font-semibold text-a1-ink underline decoration-a1-pink underline-offset-4">Tell us your process</Link> and we will quote a custom system. Each project is priced after a short scoping call.
          </p>
        </div>
      </section>

      <CtaBand title="Tell us what you want to run online." text="Share your business and the process you want to manage. We reply with what we would build and a quotation." />
    </>
  );
}
