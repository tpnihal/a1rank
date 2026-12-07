import { CtaBand } from "./CtaBand";
import { PageHero } from "./PageHero";
import { Reveal } from "./Reveal";
import { TECH_COUNT, TECH_GROUPS } from "@/lib/tech";

const COPY = {
  en: {
    eyebrow: "Tech Stack",
    title: <>Technologies we <span className="grad-text">build with.</span></>,
    lede: `${TECH_COUNT} modern, proven tools across frontend, backend, databases, CMS and AI, chosen for speed, security and SEO.`,
    quote: "Get a Quote", audit: "Run a Free Website Audit", related: "Related service",
    pillars: [["Speed", "Built to score 90+ on Google PageSpeed."], ["Security", "Hardened hosting, SSL and clean code."], ["SEO", "Fast, crawlable pages from day one."]],
    ctaTitle: <>Need it built <span className="opacity-90">the right way?</span></>,
    ctaText: "Tell us what you need and we will pick the right stack for it.",
  },
  ar: {
    eyebrow: "التقنيات",
    title: <>التقنيات التي <span className="grad-text">نبني بها.</span></>,
    lede: `${TECH_COUNT} أداة حديثة ومجرّبة للواجهات والخوادم وقواعد البيانات وإدارة المحتوى والذكاء الاصطناعي، نختارها للسرعة والأمان وSEO.`,
    quote: "اطلب عرض سعر", audit: "فحص مجاني لموقعك", related: "الخدمة المرتبطة",
    pillars: [["السرعة", "نبني لتحقيق 90+ في Google PageSpeed."], ["الأمان", "استضافة محصّنة وSSL وكود نظيف."], ["السيو", "صفحات سريعة وقابلة للأرشفة من اليوم الأول."]],
    ctaTitle: <>تحتاج مشروعاً <span className="opacity-90">بالطريقة الصحيحة؟</span></>,
    ctaText: "أخبرنا بما تحتاجه ونختار لك التقنيات الأنسب.",
  },
};

export function TechPage({ locale }: { locale: "en" | "ar" }) {
  const ar = locale === "ar";
  const c = COPY[locale];
  return (
    <>
      <PageHero
        eyebrow={c.eyebrow}
        crumbs={ar ? undefined : [{ label: "Tech Stack" }]}
        title={c.title}
        lede={c.lede}
      />

      <section className="border-b border-black/10 bg-white py-8 text-a1-ink">
        <div className="wrap grid gap-6 sm:grid-cols-3">
          {c.pillars.map(([k, v], i) => (
            <Reveal key={k} delay={i * 0.06} className="flex items-baseline gap-3">
              <span className="grad-text font-display text-2xl font-extrabold" dir="ltr">0{i + 1}</span>
              <p><strong className="font-bold">{k}.</strong> <span className="text-a1-stone">{v}</span></p>
            </Reveal>
          ))}
        </div>
      </section>

      {TECH_GROUPS.map((g, gi) => {
        const link = ar ? g.linkAr : g.linkEn;
        const dark = gi % 2 === 1;
        return (
          <section
            key={g.key}
            id={g.key}
            className={`relative overflow-hidden py-16 md:py-24 ${dark ? "bg-a1-ink text-white" : "bg-white text-a1-ink"}`}
          >
            {dark ? <div className="absolute -left-40 top-0 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(236,37,99,0.22),transparent_68%)]" aria-hidden /> : null}
            <div className="wrap relative grid gap-10 lg:grid-cols-[0.8fr_1.6fr] lg:gap-16">
              <Reveal className="lg:sticky lg:top-32 lg:self-start">
                <span className="grad-text font-display text-[5rem] font-extrabold leading-none md:text-[7rem]" dir="ltr">0{gi + 1}</span>
                <h2 className="section-title mt-2">{ar ? g.ar : g.en}</h2>
                <p className={`mt-4 max-w-[22rem] ${dark ? "text-a1-ash" : "text-a1-stone"}`}>{ar ? g.noteAr : g.noteEn}</p>
                <a href={link.href} className="mt-6 inline-flex items-center gap-2 font-bold text-a1-pink hover:underline">
                  {c.related}: {link.label} <span aria-hidden className={ar ? "rotate-180" : ""}>→</span>
                </a>
              </Reveal>
              <ul className="grid grid-cols-2 content-start gap-4 md:gap-5 xl:grid-cols-3">
                {g.items.map((x, i) => (
                  <Reveal as="li" key={x.id} delay={i * 0.05}>
                    <div
                      className={`group h-full rounded-[1.6rem] border p-5 transition duration-300 hover:-translate-y-1.5 md:p-6 ${dark ? "border-white/10 bg-white/[0.04] hover:border-white/25" : "border-black/10 bg-a1-paper hover:border-black/20 hover:shadow-xl"}`}
                      dir="ltr"
                    >
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm md:h-16 md:w-16">
                        <svg className="h-8 w-8 transition-transform duration-300 group-hover:scale-110 md:h-9 md:w-9" style={{ color: x.color }} fill="currentColor" aria-hidden>
                          <use href={`/tech-icons.svg#${x.id}`} />
                        </svg>
                      </span>
                      <h3 className="mt-5 text-[1.2rem] font-bold">{x.name}</h3>
                      <p className={`mt-1 text-[0.9rem] ${dark ? "text-a1-ash" : "text-a1-stone"}`} dir={ar ? "rtl" : "ltr"}>{ar ? x.ar : x.en}</p>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <CtaBand
        title={c.ctaTitle}
        text={c.ctaText}
        primary={{ label: c.quote, href: ar ? "/ar/contact" : "/contact" }}
        secondary={{ label: c.audit, href: "/website-audit" }}
      />
    </>
  );
}
