import type { Metadata } from "next";
import Link from "next/link";
import { ServiceIcon } from "@/components/Icons";
import { AR_SERVICES } from "@/lib/ar-content";
import { arAlternates } from "@/lib/i18n";
import { SERVICES, SITE } from "@/lib/site";

const TITLE = "خدمات التسويق الرقمي في دبي";
const DESC = "اثنتا عشرة خدمة من فريق واحد في دبي: استراتيجية التسويق، وسائل التواصل، الهوية، المواقع، SEO، إعلانات Meta وGoogle، التصوير، فيديو الذكاء الاصطناعي وأتمتة الأعمال.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: arAlternates("/services"),
  openGraph: { title: TITLE, description: DESC, url: "/ar/services", locale: "ar_AE", images: ["/opengraph-image"] },
  twitter: { title: TITLE, description: DESC, images: ["/opengraph-image"] },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${SITE.url}/ar` },
      { "@type": "ListItem", position: 2, name: "الخدمات", item: `${SITE.url}/ar/services` },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    inLanguage: "ar",
    itemListElement: SERVICES.filter((s) => AR_SERVICES[s.slug]).map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "Service", name: AR_SERVICES[s.slug].title, description: AR_SERVICES[s.slug].blurb, provider: { "@type": "ProfessionalService", name: SITE.name, url: SITE.url }, areaServed: "AE" },
    })),
  },
];

export default function ArabicServices() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="grain relative isolate overflow-hidden bg-a1-ink pb-14 pt-32 md:pb-20 md:pt-44">
        <div className="absolute -left-48 -top-48 h-[44rem] w-[44rem] rounded-full bg-[radial-gradient(circle,rgba(236,37,99,0.32),rgba(239,82,69,0.08)_45%,transparent_70%)]" aria-hidden />
        <div className="wrap relative z-10">
          <nav aria-label="مسار التنقل" className="mb-7 text-[0.9rem] text-a1-stone">
            <ol className="flex items-center gap-2">
              <li><Link href="/ar" className="hover:text-white">الرئيسية</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-a1-ash">الخدمات</li>
            </ol>
          </nav>
          <h1 className="max-w-[20ch] text-[clamp(2.4rem,6vw,4.6rem)] font-extrabold">
            اثنتا عشرة خدمة، <span className="grad-text">فريق واحد.</span>
          </h1>
          <p className="mt-6 max-w-[38rem] text-[1.1rem] leading-loose text-a1-ash">كل ما تحتاجه علامتك لتنمو في دبي والإمارات: من الاستراتيجية والمحتوى إلى المواقع والإعلانات والأتمتة بالذكاء الاصطناعي.</p>
        </div>
      </section>

      <section className="bg-a1-paper pb-20 text-a1-ink md:pb-28">
        <div className="wrap">
          <ul className="divide-y divide-a1-ink/10">
            {SERVICES.map((s, i) => {
              const ar = AR_SERVICES[s.slug];
              if (!ar) return null;
              return (
                <li key={s.slug} id={s.slug} className="grid gap-6 py-10 md:grid-cols-[5rem_1.1fr_1fr] md:gap-10 md:py-14">
                  <p className="font-display text-5xl font-extrabold text-a1-ink/15" dir="ltr">{String(i + 1).padStart(2, "0")}</p>
                  <div>
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-a1-gradient text-white">
                      <ServiceIcon name={s.icon} className="h-6 w-6" />
                    </span>
                    <h2 className="mt-5 text-[clamp(1.5rem,3vw,2.2rem)] font-extrabold">{ar.title}</h2>
                    <p className="mt-3 max-w-[34rem] leading-loose text-a1-stone">{ar.blurb}</p>
                    <Link href="/ar/contact" className="btn-ghost-dark mt-6">اطلب عرض سعر</Link>
                  </div>
                  <ul className="flex flex-wrap content-start gap-2">
                    {ar.tags.map((t) => (
                      <li key={t} className="rounded-full border border-a1-ink/15 px-4 py-2 text-[0.9rem] font-semibold">{t}</li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-a1-ink py-16 md:py-24">
        <div className="wrap">
          <div className="rounded-[2rem] bg-a1-gradient px-6 py-12 shadow-glow-lg md:px-14 md:py-16">
            <h2 className="text-[clamp(1.9rem,4.4vw,3.2rem)] font-extrabold">لست متأكدًا أي خدمة تناسبك؟</h2>
            <p className="mt-4 max-w-[36rem] text-[1.05rem] leading-loose text-white/90">أخبرنا عن نشاطك وسنقترح عليك الخدمات الأنسب لأهدافك.</p>
            <Link href="/ar/contact" className="btn-light mt-7">تواصل معنا</Link>
          </div>
        </div>
      </section>
    </>
  );
}
