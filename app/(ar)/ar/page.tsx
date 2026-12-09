import type { Metadata } from "next";
import Link from "next/link";
import { ServiceIcon, ArrowRight, Check } from "@/components/Icons";
import { TechStack } from "@/components/TechStack";
import { LogoMark } from "@/components/Logo";
import { TrustedBy } from "@/components/TrustedBy";
import { Reveal } from "@/components/Reveal";
import { AR_FAQ, AR_PACKAGE_NAMES, AR_OFFER_LABEL, AR_OFFER_NOTES, AR_PROCESS, AR_SERVICES, AR_WEBSITE_PLANS } from "@/lib/ar-content";
import { arAlternates } from "@/lib/i18n";
import { CustomPackageNote } from "@/components/CustomPackageNote";
import { PlanCard, PlanFeatureList, OfferBadge } from "@/components/PlanCard";
import { PACKAGES, SERVICES, WEBSITE_PLANS, SITE } from "@/lib/site";

const TITLE = "A1 Rank | وكالة تسويق رقمي في دبي: SEO ومواقع وإعلانات";
const DESC = "إيه وان رانك وكالة تسويق رقمي في دبي: إدارة وسائل التواصل، SEO، تصميم المواقع، إعلانات Meta وGoogle، المحتوى الإبداعي وأتمتة الأعمال بالذكاء الاصطناعي.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: arAlternates(""),
  openGraph: { title: TITLE, description: DESC, url: "/ar", locale: "ar_AE", images: ["/opengraph-image"] },
  twitter: { title: TITLE, description: DESC, images: ["/opengraph-image"] },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "ar",
  mainEntity: AR_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const siteJsonLd = { "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: `${SITE.url}/ar`, inLanguage: "ar" };

const FACTS = [
  { k: "12", v: "خدمة تحت سقف واحد" },
  { k: "4", v: "باقات نمو تبدأ من 999 درهم" },
  { k: "AI", v: "محتوى وأتمتة بالذكاء الاصطناعي" },
];

export default function ArabicHome() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([siteJsonLd, faqJsonLd]) }} />

      <section className="grain relative isolate overflow-hidden bg-a1-ink">
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_30%_40%,#000_10%,transparent_70%)]" aria-hidden />
        <div className="absolute -left-40 -top-40 h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(circle,rgba(236,37,99,0.34),rgba(239,82,69,0.1)_45%,transparent_70%)]" aria-hidden />
        <div className="hero-mark-intro pointer-events-none absolute inset-x-0 top-28 flex justify-center lg:inset-y-0 lg:right-auto lg:left-[8%] lg:top-0 lg:items-center lg:justify-start" aria-hidden>
          <LogoMark className="h-48 w-auto animate-floaty drop-shadow-[0_30px_60px_rgba(236,37,99,0.45)] lg:h-[24rem]" />
        </div>
        <div className="hero-rise wrap relative z-10 flex min-h-[100svh] flex-col justify-start pb-12 pt-28 [--hero-rise:14rem] lg:min-h-[max(100svh,44rem)] lg:justify-center lg:pb-28 lg:pt-36">
          <div className="max-w-[44rem]">
            <p className="pill text-[0.85rem] font-semibold text-a1-ash">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-a1-coral" />
              وكالة تسويق رقمي · دبي، الإمارات
            </p>
            <h1 className="mt-6 text-[clamp(2.6rem,7vw,5.6rem)] font-extrabold">
              نمِّ أعمالك بذكاء.
              <br />
              <span className="grad-text">تصدّر نتائج البحث.</span>
            </h1>
            <p className="mt-6 max-w-[34rem] text-[1.1rem] leading-loose text-a1-ash">
              إيه وان رانك وكالة تسويق رقمي في دبي: وسائل التواصل الاجتماعي، وSEO، والمواقع الإلكترونية، وإعلانات Meta وGoogle، والمحتوى الإبداعي، وأتمتة الأعمال بالذكاء الاصطناعي.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/ar/contact" className="btn-primary">
                اطلب عرض سعر <ArrowRight className="h-4 w-4 rotate-180" />
              </Link>
              <Link href="/ar/services" className="btn-ghost">
                استعرض الخدمات
              </Link>
            </div>
          </div>
          <dl className="mt-14 grid max-w-3xl grid-cols-3 gap-4 border-t border-white/10 pt-6">
            {FACTS.map((f) => (
              <div key={f.v}>
                <dt className="font-display text-3xl font-extrabold md:text-4xl" dir="ltr">{f.k}</dt>
                <dd className="mt-1 text-[0.85rem] leading-snug text-a1-ash md:text-[0.95rem]">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <TrustedBy lang="ar" />

      <section className="section bg-a1-paper text-a1-ink" aria-labelledby="ar-services">
        <div className="wrap">
          <Reveal>
            <h2 id="ar-services" className="section-title max-w-[22ch]">خدماتنا: كل ما تحتاجه للنمو من فريق واحد</h2>
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => {
              const ar = AR_SERVICES[s.slug];
              if (!ar) return null;
              return (
                <Reveal as="li" key={s.slug} delay={(i % 3) * 0.06}>
                  <Link href="/ar/services" className="group flex h-full flex-col gap-4 rounded-[1.75rem] border border-a1-ink/10 bg-white p-6 transition hover:-translate-y-1 hover:border-transparent hover:shadow-glow">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-a1-gradient text-white">
                      <ServiceIcon name={s.icon} className="h-6 w-6" />
                    </span>
                    <h3 className="text-xl font-bold">{ar.title}</h3>
                    <p className="text-[0.95rem] leading-loose text-a1-stone">{ar.blurb}</p>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section bg-a1-ink" aria-labelledby="ar-websites">
        <div className="wrap">
          <Reveal>
            <p className="text-[0.95rem] font-bold text-a1-coral">خطط المواقع الإلكترونية</p>
            <h2 id="ar-websites" className="section-title mt-3 max-w-[20ch]">موقعك الجديد، بسعر واضح من أول يوم</h2>
            <p className="mt-4 max-w-[36rem] leading-loose text-a1-ash">أسعار دفعة واحدة، بالدرهم الإماراتي، وبدون دفع إلكتروني: نرسل لك عرضًا واضحًا لخطتك.</p>
          </Reveal>
          <ul className="mt-12 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WEBSITE_PLANS.filter((p) => p.group !== "store").map((p) => {
              const ar = AR_WEBSITE_PLANS[p.slug];
              if (!ar) return null;
              const hot = p.slug === "business";
              return (
                <li key={p.slug}>
                  <PlanCard
                    hot={hot}
                    toggleLabel="المزايا"
                    className={`flex cursor-pointer flex-col gap-3 rounded-[1.75rem] p-6 ${hot ? "bg-a1-gradient shadow-glow" : "border border-white/12 bg-a1-coal"}`}
                    head={
                      <>
                        <p className="text-[0.9rem] font-semibold text-white/80">{ar.kind}</p>
                        <h3 className="text-2xl font-extrabold">{ar.name}</h3>
                        <span className="flex min-h-[1.4rem] items-center">{AR_OFFER_NOTES[p.slug] ? <OfferBadge hot={hot} label={AR_OFFER_LABEL} note={AR_OFFER_NOTES[p.slug]} /> : null}</span>
                        <p className="mt-2 flex items-baseline gap-2">
                          {p.from ? <span className="text-[0.9rem]">من</span> : null}
                          {p.oldPrice ? <s className="font-display text-xl font-semibold text-a1-ash" dir="ltr">{p.oldPrice.toLocaleString("en-US")}</s> : null}
                          <span className="font-display text-4xl font-extrabold" dir="ltr">{p.price.toLocaleString("en-US")}</span>
                          <span className="font-semibold">درهم</span>
                        </p>
                        <p className="text-[0.92rem] leading-loose text-white/80">{ar.note}</p>
                      </>
                    }
                  >
                    <PlanFeatureList items={ar.features} hot={hot} highlightFirst={p.seoFree} className="pt-1 text-[0.9rem]" />
                    <Link href={`/ar/contact`} className={`mt-5 w-full ${hot ? "btn-light" : "btn-ghost"}`}>اطلب هذه الخطة</Link>
                  </PlanCard>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-[0.95rem] leading-loose text-a1-ash">
            للبيع عبر الإنترنت: المتاجر الإلكترونية من {Math.min(...WEBSITE_PLANS.filter((p) => p.group === "store").map((p) => p.price)).toLocaleString("en-US")} إلى{" "}
            {Math.max(...WEBSITE_PLANS.map((p) => p.price)).toLocaleString("en-US")} درهمًا: الأساسي والاحترافي والمتقدم.{" "}
            <Link href="/ar/contact" className="font-semibold text-a1-coral underline-offset-4 hover:underline">اطلب متجرك</Link>
          </p>
          <CustomPackageNote kind="website" lang="ar" className="mt-6" />
        </div>
      </section>

      <section className="section bg-a1-paper text-a1-ink" aria-labelledby="ar-packages">
        <div className="wrap">
          <Reveal>
            <h2 id="ar-packages" className="section-title max-w-[22ch]">باقات التسويق الشهرية</h2>
            <p className="mt-4 max-w-[36rem] leading-loose text-a1-stone">محتوى وإعلانات وSEO وتقارير شهرية في باقة واحدة. الحد الأدنى للالتزام: 3 أشهر.</p>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PACKAGES.map((p) => (
              <li key={p.slug} className="rounded-[1.75rem] border border-a1-ink/10 bg-white p-6">
                <h3 className="text-2xl font-extrabold" dir="ltr">{AR_PACKAGE_NAMES[p.slug] ?? p.name}</h3>
                <p className="mt-4 flex items-baseline gap-2">
                  {p.from ? <span className="text-[0.9rem]">من</span> : null}
                  <span className="font-display text-3xl font-extrabold" dir="ltr">{p.price.toLocaleString("en-US")}</span>
                  <span className="text-[0.95rem] font-semibold">درهم / شهريًا</span>
                </p>
                <Link href="/ar/contact" className="btn-ghost-dark mt-6 !w-full">اطلب هذه الباقة</Link>
              </li>
            ))}
          </ul>
          <CustomPackageNote kind="marketing" lang="ar" light className="mt-6" />
        </div>
      </section>

      <section className="section bg-a1-ink" aria-labelledby="ar-process">
        <div className="wrap">
          <Reveal>
            <h2 id="ar-process" className="section-title max-w-[22ch]">كيف نعمل معك</h2>
          </Reveal>
          <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {AR_PROCESS.map((s, i) => (
              <li key={s.title} className="rounded-[1.75rem] border border-white/12 bg-a1-coal p-6">
                <p className="text-[0.85rem] font-bold text-a1-coral">{s.when}</p>
                <h3 className="mt-2 flex items-center gap-3 text-xl font-bold">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-a1-gradient text-[0.85rem]" dir="ltr">{i + 1}</span>
                  {s.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-loose text-a1-ash">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <TechStack locale="ar" />

      <section className="section bg-a1-coal" aria-labelledby="ar-faq">
        <div className="wrap max-w-4xl">
          <h2 id="ar-faq" className="section-title">أسئلة شائعة</h2>
          <div className="mt-10 space-y-3">
            {AR_FAQ.map((f) => (
              <details key={f.q} className="group rounded-3xl border border-white/12 bg-white/[0.03]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-[1.05rem] font-bold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/25 text-lg leading-none transition-transform group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="border-t border-white/10 px-6 py-5 leading-loose text-a1-ash">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-a1-ink py-16 md:py-24">
        <div className="wrap">
          <div className="relative overflow-hidden rounded-[2rem] bg-a1-gradient px-6 py-12 shadow-glow-lg md:px-14 md:py-16">
            <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-white/15 blur-3xl" aria-hidden />
            <div className="relative flex flex-wrap items-end justify-between gap-8">
              <div className="max-w-[40rem]">
                <h2 className="text-[clamp(1.9rem,4.4vw,3.4rem)] font-extrabold">جاهز لتنمية علامتك؟</h2>
                <p className="mt-4 text-[1.05rem] leading-loose text-white/90">أخبرنا عن نشاطك وما تريد المزيد منه، وسنرد بخطة واضحة والباقة الأنسب.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/ar/contact" className="btn-light">اطلب عرض سعر <Check className="h-4 w-4" /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
