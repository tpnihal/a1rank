import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { Faq, faqJsonLd } from "@/components/Faq";
import { ArrowRight, ArrowUpRight, Check, ServiceIcon } from "@/components/Icons";
import { JsonLd, breadcrumbJsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { LANDINGS, landingBySlug, type Landing } from "@/lib/landing-pages";
import { INDUSTRIES, PACKAGES, PACKAGE_MINIMUM, SERVICES, SITE, WEBSITE_PLANS, formatAed } from "@/lib/site";

type Props = { params: { landing: string } };

export function generateStaticParams() {
  return LANDINGS.map((l) => ({ landing: l.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const l = landingBySlug(params.landing);
  if (!l) return {};
  return {
    title: l.metaTitle,
    description: l.metaDescription,
    alternates: { canonical: `/${l.slug}` },
    openGraph: { title: `${l.metaTitle} | A1 Rank`, description: l.metaDescription, url: `/${l.slug}`, images: [l.image] },
  };
}

/** Price panel text comes from the live plan and package data, so it never drifts from the pricing pages. */
function pricing(l: Landing) {
  if (l.pricing === "website") {
    const from = Math.min(...WEBSITE_PLANS.map((p) => p.price));
    return { label: "Website plans from", amount: `AED ${formatAed(from)}`, unit: "one-time", href: "/website-plans", cta: "See website plans" };
  }
  if (l.pricing === "ecommerce") {
    const store = WEBSITE_PLANS.find((p) => p.slug === "ecommerce");
    return { label: "Online stores from", amount: `AED ${formatAed(store?.price ?? 0)}`, unit: "one-time", href: "/website-plans", cta: "See website plans" };
  }
  if (l.pricing === "packages") {
    const from = Math.min(...PACKAGES.map((p) => p.price));
    return { label: "Monthly packages from", amount: `AED ${formatAed(from)}`, unit: `per month · ${PACKAGE_MINIMUM}`, href: "/services#packages", cta: "Compare packages" };
  }
  return { label: "Pricing", amount: "Fixed quote", unit: "agreed before work starts", href: "/contact", cta: "Request a quote" };
}

export default function LandingPage({ params }: Props) {
  const l = landingBySlug(params.landing);
  if (!l) notFound();

  const price = pricing(l);
  const service = SERVICES.find((s) => s.slug === l.service);
  const related = l.related.map(landingBySlug).filter((x): x is Landing => Boolean(x));
  const industries = INDUSTRIES.filter((i) => l.industries.includes(i.slug));
  const whatsapp = `${SITE.whatsappUrl}?text=${encodeURIComponent(`Hi A1 Rank, I would like to know more about ${l.serviceType.toLowerCase()} in ${l.city}.`)}`;

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: l.metaTitle.split(" | ")[0],
    serviceType: l.serviceType,
    description: l.metaDescription,
    url: `${SITE.url}/${l.slug}`,
    provider: { "@id": `${SITE.url}/#organization` },
    areaServed: l.countryWide
      ? [{ "@type": "Country", name: "United Arab Emirates" }]
      : [
          { "@type": "City", name: l.city },
          { "@type": "Country", name: "United Arab Emirates" },
        ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services" }, { name: l.name, path: `/${l.slug}` }])} />
      <JsonLd data={serviceLd} />
      <JsonLd data={faqJsonLd(l.faqs)} />

      <PageHero
        image={l.image}
        eyebrow={l.eyebrow}
        crumbs={[{ label: "Services", href: "/services" }, { label: l.name }]}
        title={
          <>
            {l.h1} <span className="grad-text">{l.h1Accent}</span>
          </>
        }
        lede={l.lede}
      >
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-primary">
          Chat on WhatsApp <ArrowRight />
        </a>
        <Link href="/contact" className="btn-ghost">
          Get a free quote
        </Link>
      </PageHero>

      {/* Key facts strip */}
      <section className="border-b border-black/10 bg-white text-a1-ink">
        <ul className="wrap grid divide-y divide-black/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {l.facts.map((f) => (
            <li key={f} className="flex items-center gap-3 py-5 font-display text-[1.05rem] font-bold sm:px-6 sm:first:pl-0">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-a1-gradient text-white">
                <Check className="h-3.5 w-3.5" />
              </span>
              {f}
            </li>
          ))}
        </ul>
      </section>

      {l.answer && (
        <section className="border-b border-black/10 bg-white py-10 text-a1-ink">
          <div className="wrap max-w-[56rem]">
            <p className="eyebrow text-a1-pink">Short answer</p>
            <h2 className="mt-3 font-display text-[1.35rem] font-bold leading-snug">{l.answer.q}</h2>
            <p className="mt-3 text-[1.06rem] leading-relaxed text-a1-stone">{l.answer.a}</p>
          </div>
        </section>
      )}

      {/* Intro + price panel */}
      <section className="bg-white py-16 text-a1-ink md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-a1-pink">{l.city} · {l.serviceType}</p>
            <h2 className="section-title mt-4 max-w-[18ch]">{l.introHeading}</h2>
            <div className="mt-7 max-w-[44rem] space-y-5 text-[1.06rem] leading-relaxed text-a1-stone">
              {l.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <aside className="relative overflow-hidden rounded-[2rem] bg-a1-ink p-8 text-white lg:sticky lg:top-28">
              <span className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-a1-gradient opacity-40 blur-3xl" aria-hidden />
              <p className="eyebrow relative text-a1-coral">{price.label}</p>
              <p className="relative mt-3 font-display text-[2.6rem] font-extrabold leading-none">{price.amount}</p>
              <p className="relative mt-2 text-[0.9rem] text-a1-ash">{price.unit}</p>
              <p className="relative mt-5 border-t border-white/12 pt-5 text-[0.95rem] text-a1-ash">{l.priceNote}</p>
              <Link href={price.href} className="btn-light relative mt-6 w-full">
                {price.cta} <ArrowRight />
              </Link>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* Client work from this city or service */}
      {l.showcase ? (
        <section className="bg-a1-paper py-16 text-a1-ink md:py-24">
          <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <p className="eyebrow text-a1-pink">Our work in {l.city}</p>
              <h2 className="section-title mt-4">{l.showcase.name}</h2>
              <p className="mt-2 font-display text-[1.05rem] font-bold text-a1-stone">
                {l.showcase.category} · {l.showcase.location}
              </p>
              <p className="mt-6 max-w-[38rem] text-[1.04rem] leading-relaxed text-a1-stone">{l.showcase.summary}</p>
              <a href={l.showcase.url} target="_blank" rel="noopener" className="btn-ghost-dark mt-8">
                Visit {l.showcase.display} <ArrowUpRight />
              </a>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="overflow-hidden rounded-[1.75rem] border border-black/10 bg-white shadow-[0_30px_80px_-40px_rgba(12,10,11,0.45)]">
                <div className="flex items-center gap-2 border-b border-black/10 bg-a1-paper px-5 py-3.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-a1-coral" />
                  <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                  <span className="ml-3 flex-1 truncate rounded-full bg-white px-4 py-1.5 font-mono text-[0.72rem] text-a1-stone">{l.showcase.display}</span>
                </div>
                {l.showcase.image ? (
                  <Image src={l.showcase.image} alt={`${l.showcase.name} website designed by A1 Rank`} width={1200} height={596} sizes="(min-width: 1024px) 44vw, 100vw" className="w-full border-b border-black/10" />
                ) : null}
                <ul className="divide-y divide-black/10 px-6 md:px-8">
                  {l.showcase.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3.5 py-4 text-[0.98rem] font-semibold">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-a1-gradient text-white">
                        <Check className="h-3 w-3" />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* What's included */}
      <section className="grain relative overflow-hidden bg-a1-ink py-16 md:py-24">
        <div className="wrap relative">
          <Reveal>
            <p className="eyebrow text-a1-coral">What you get</p>
            <h2 className="section-title mt-4 max-w-[18ch]">{l.includesHeading}</h2>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {l.includes.map((item, i) => (
              <Reveal as="li" key={item.title} delay={(i % 3) * 0.07} className="h-full">
                <div className="flex h-full flex-col rounded-3xl border border-white/12 bg-a1-coal p-7 transition hover:-translate-y-1 hover:border-a1-coral">
                  <span className="eyebrow text-a1-stone">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 text-[1.3rem] font-bold leading-[1.15]">{item.title}</h3>
                  <p className="mt-2.5 text-[0.95rem] text-a1-ash">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Local insight */}
      <section className="bg-white py-16 text-a1-ink md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[20rem_1fr]">
          <Reveal>
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-a1-gradient text-white shadow-glow">
              <ServiceIcon name={l.icon} className="h-6 w-6" />
            </span>
            <h2 className="section-title mt-6">{l.whyHeading}</h2>
          </Reveal>
          <ol className="divide-y divide-black/10 border-y border-black/10">
            {l.why.map((w, i) => (
              <Reveal as="li" key={w.title} delay={i * 0.06} className="grid gap-2 py-7 md:grid-cols-[4rem_16rem_1fr] md:gap-6">
                <span className="grad-text font-display text-[1.6rem] font-extrabold leading-none">{i + 1}</span>
                <h3 className="font-display text-[1.25rem] font-bold leading-[1.2]">{w.title}</h3>
                <p className="text-a1-stone">{w.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Process */}
      <section className="bg-a1-paper py-16 text-a1-ink md:py-20">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow text-a1-pink">How it works</p>
            <h2 className="section-title mt-4">From first message to launch.</h2>
          </Reveal>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {l.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.07} className="h-full">
                <div className="h-full rounded-3xl border border-black/10 bg-white p-6">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-a1-ink font-display font-bold text-white">{i + 1}</span>
                  <h3 className="mt-5 text-[1.2rem] font-bold">{s.title}</h3>
                  <p className="mt-2 text-[0.95rem] text-a1-stone">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 text-a1-ink md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[20rem_1fr]">
          <Reveal>
            <p className="eyebrow text-a1-pink">Questions</p>
            <h2 className="section-title mt-4">Good to know.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Faq items={l.faqs} />
          </Reveal>
        </div>
      </section>

      {/* Internal links */}
      <section className="bg-a1-paper py-14 text-a1-ink md:py-16">
        <div className="wrap grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow text-a1-stone">Related services</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/${r.slug}`} className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-black/10 bg-white px-5 py-4 transition hover:border-a1-ink">
                    <span>
                      <span className="block font-display text-[1.05rem] font-bold">{r.name}</span>
                      <span className="mt-0.5 block text-[0.85rem] text-a1-stone">{r.city}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-a1-stone transition group-hover:text-a1-pink" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-a1-stone">Industries we do this for</p>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {industries.map((i) => (
                <li key={i.slug}>
                  <Link href={`/industries/${i.slug}`} className="inline-block rounded-full border border-black/10 bg-white px-4 py-2 text-[0.92rem] font-semibold transition hover:border-a1-ink hover:bg-a1-ink hover:text-white">
                    {i.name}
                  </Link>
                </li>
              ))}
              {service ? (
                <li>
                  <Link href={`/services#${service.slug}`} className="inline-block rounded-full border border-a1-ink bg-a1-ink px-4 py-2 text-[0.92rem] font-semibold text-white transition hover:bg-transparent hover:text-a1-ink">
                    {service.title}
                  </Link>
                </li>
              ) : null}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title={`Ready to start in ${l.city}?`}
        text="Tell us what you need on WhatsApp or through the quote form. You get a clear plan and a fixed price before any work begins."
        primary={{ label: "Get a Quote", href: "/contact" }}
      />
    </>
  );
}
