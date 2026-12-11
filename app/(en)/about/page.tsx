import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { ArrowRight, ServiceIcon } from "@/components/Icons";
import { JsonLd, breadcrumbJsonLd } from "@/components/JsonLd";
import { LogoMark } from "@/components/Logo";
import { PageHero } from "@/components/PageHero";
import { Process } from "@/components/Process";
import { Reveal } from "@/components/Reveal";
import { SERVICES, SITE, TOOLS } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us: Digital Marketing Agency in Dubai",
  description: "A1 Rank is a next-generation digital marketing agency in Dubai, combining strategy, creative, technology and AI to help UAE brands get more leads, bookings and sales.",
  alternates: { canonical: "/about" },
};

const PRINCIPLES = [
  { title: "Results before reports", text: "Reach and likes are useful signals. Leads, bookings and sales are the goal, and that is what we plan and report against." },
  { title: "One team, one plan", text: "Your website, content, search and ads are planned together so each one makes the others work harder." },
  { title: "AI with a human in charge", text: "We use AI to move faster and test more ideas. Strategy, taste and final decisions stay with people." },
  { title: "Plain language, always", text: "No jargon and no hidden numbers. You see what was done, what it achieved and what comes next." },
];

const STATS = [
  { k: "Projects", v: "100+", t: "Websites, stores, content and campaigns delivered." },
  { k: "Based in", v: "Dubai", t: "Serving businesses across the UAE." },
  { k: "SEO setup", v: "Free", t: "Complete SEO setup with every website package." },
  { k: "Built with", v: "Next.js", t: "Plus React, PHP and Laravel for fast, scalable sites." },
];

const PILLARS = [
  { label: "Strategy", text: "Research, positioning and a roadmap tied to revenue.", icons: ["strategy", "chart"] as const },
  { label: "Creative", text: "Branding, content, photography and video that look premium.", icons: ["brand", "camera"] as const },
  { label: "Technology", text: "Websites, tracking, AI agents and automation.", icons: ["web", "bot"] as const },
  { label: "Media", text: "Social, search and paid campaigns managed every day.", icons: ["social", "ads"] as const },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "About Us", path: "/about" }])} />
      <PageHero
        eyebrow="About us"
        crumbs={[{ label: "About Us" }]}
        title={
          <>
            A next-generation agency, <span className="grad-text">built in Dubai.</span>
          </>
        }
        lede="A1 Rank brings strategy, creative, technology and AI together in one team, so growing brands in the UAE get marketing that is joined up and measurable."
        aside={
          <div className="hidden justify-end lg:flex" aria-hidden>
            <LogoMark className="h-56 w-auto animate-floaty drop-shadow-[0_30px_60px_rgba(236,37,99,0.45)]" />
          </div>
        }
      >
        <Link href="/contact" className="btn-primary">
          Work with us <ArrowRight />
        </Link>
        <Link href="/services" className="btn-ghost">
          Our services
        </Link>
      </PageHero>

      <section className="bg-white py-16 text-a1-ink md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[14rem_1fr]">
          <p className="eyebrow text-a1-pink">Who we are</p>
          <div>
            <Reveal>
              <p className="font-display text-[clamp(1.7rem,3.8vw,3.1rem)] font-bold leading-[1.12] tracking-[-0.02em]">
                Most businesses end up with one company for the website, another for social media and a third for ads.{" "}
                <span className="text-a1-pink">Nobody owns the result.</span> A1 Rank was set up to be the single team that does.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-8 grid gap-6 text-a1-stone md:grid-cols-2">
              <p>
                We are based in Dubai and work with businesses across the UAE, from new ventures that need a professional
                presence to established brands that want to lead their category online.
              </p>
              <p>
                The name says what we aim for: A1 quality in everything we produce, and a higher rank for our clients wherever
                their customers are looking, on Google, on social media and in AI search.
              </p>
            </Reveal>
          </div>
        </div>
        <div className="wrap mt-14 md:mt-20">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-black/10 bg-black/10 lg:grid-cols-4">
            {STATS.map((x) => (
              <Reveal key={x.k} className="bg-white p-6 md:p-8">
                <dt className="eyebrow text-a1-stone">{x.k}</dt>
                <dd className="grad-text mt-3 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold leading-none">{x.v}</dd>
                <p className="mt-3 text-[0.92rem] text-a1-stone">{x.t}</p>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-a1-paper py-16 text-a1-ink md:py-24">
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-[22rem_1fr]">
          <Reveal>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[22rem] overflow-hidden rounded-[2rem] bg-a1-gradient p-[2px]">
              <div className="flex h-full w-full flex-col justify-between rounded-[calc(2rem-2px)] bg-a1-coal p-7">
                <LogoMark className="h-10 w-auto" />
                <div>
                  <p className="grad-text font-display text-[5.5rem] font-extrabold leading-none tracking-[-0.04em]">TP</p>
                  <p className="mt-4 font-display text-[1.6rem] font-bold leading-tight text-white">TP Nihal</p>
                  <p className="eyebrow mt-2 text-a1-pink">Founder &amp; CEO</p>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow text-a1-pink">Meet the founder</p>
            <h2 className="section-title mt-4 max-w-[18ch]">
              One accountable <span className="grad-text">person behind the work.</span>
            </h2>
            <div className="mt-6 grid gap-5 text-a1-stone md:max-w-[40rem]">
              <p>
                A1 Rank was founded in Dubai by TP Nihal, who leads the agency as Founder &amp; CEO. The idea was simple: give UAE
                businesses one team for their website, content, search and ads, with clear packages and prices they can understand.
              </p>
              <p>
                Under TP Nihal&apos;s leadership the team has completed 100+ projects, from business websites and online stores to social
                media management and ad campaigns, built on modern technology like Next.js, React, PHP and Laravel.
              </p>
            </div>
            <p className="mt-7 font-display text-[1.15rem] font-bold">
              TP Nihal <span className="text-a1-stone">· Founder &amp; CEO, A1 Rank</span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-a1-ink py-16 md:py-24">
        <div className="wrap relative">
          <Reveal>
            <p className="eyebrow text-a1-coral">Four capabilities</p>
            <h2 className="section-title mt-4 max-w-[15ch]">
              Everything under <span className="grad-text">one roof.</span>
            </h2>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p, i) => (
              <Reveal as="li" key={p.label} delay={i * 0.07} className="h-full">
                <div className="flex h-full flex-col rounded-3xl border border-white/12 bg-a1-coal p-7">
                  <div className="flex -space-x-2">
                    {p.icons.map((ic) => (
                      <span key={ic} className="grid h-11 w-11 place-items-center rounded-full bg-a1-gradient ring-4 ring-a1-coal">
                        <ServiceIcon name={ic} />
                      </span>
                    ))}
                  </div>
                  <h3 className="mt-8 text-[1.7rem] font-extrabold">{p.label}</h3>
                  <p className="mt-2 text-a1-ash">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-8 flex flex-wrap items-center gap-2.5">
            <span className="eyebrow mr-2 text-a1-stone">{SERVICES.length} services</span>
            {SERVICES.map((s) => (
              <Link key={s.slug} href={`/services#${s.slug}`} className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-[0.84rem] font-semibold text-a1-ash transition hover:border-a1-coral hover:text-white">
                {s.label}
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 text-a1-ink md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[20rem_1fr]">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow text-a1-pink">How we think</p>
            <h2 className="section-title mt-4">What we believe.</h2>
          </Reveal>
          <ul className="border-t border-black/10">
            {PRINCIPLES.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.05} y={16} className="grid gap-x-10 gap-y-2 border-b border-black/10 py-7 md:grid-cols-[18rem_1fr]">
                <h3 className="text-[1.5rem] font-bold leading-[1.12]">{p.title}</h3>
                <p className="text-a1-stone">{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-a1-paper py-16 text-a1-ink md:py-20">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-a1-pink">AI-powered, human-led</p>
            <h2 className="section-title mt-4">The tools behind the work.</h2>
            <p className="mt-5 max-w-[30rem] text-a1-stone">
              We combine leading AI models with the platforms your customers already use. The tools change quickly. Our job is to
              know which ones are worth using for your business.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="flex flex-wrap gap-2.5">
              {TOOLS.map((t) => (
                <li key={t} className="rounded-2xl border border-black/10 bg-white px-5 py-3.5 font-display text-[1.1rem] font-bold">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Process />

      <section className="bg-white py-16 text-a1-ink">
        <div className="wrap">
          <dl className="grid gap-px overflow-hidden rounded-3xl border border-black/10 bg-black/10 sm:grid-cols-3">
            {[
              ["Based in", SITE.location],
              ["Email", SITE.email],
              ["Instagram", SITE.instagram],
            ].map(([k, v]) => (
              <div key={k} className="bg-white p-7">
                <dt className="eyebrow text-a1-stone">{k}</dt>
                <dd className="mt-2 select-all break-words font-display text-[1.35rem] font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand title="Let's build something that ranks." text="Tell us about your business. We will reply with ideas, not a sales script." />
    </>
  );
}
