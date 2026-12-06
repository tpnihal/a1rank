import { Reveal } from "./Reveal";

type Tech = [id: string, name: string, color: string];
type Group = { en: string; ar: string; noteEn: string; noteAr: string; items: Tech[] };

// Logos live in one self-hosted sprite (public/tech-icons.svg, Simple Icons, CC0) so the page HTML stays small.
const GROUPS: Group[] = [
  {
    en: "Frontend", ar: "الواجهة الأمامية", noteEn: "Fast, responsive interfaces", noteAr: "واجهات سريعة ومتجاوبة",
    items: [["nextdotjs", "Next.js", "#000"], ["react", "React", "#149ECA"], ["typescript", "TypeScript", "#3178C6"], ["tailwindcss", "Tailwind CSS", "#06B6D4"], ["html5", "HTML5", "#E34F26"], ["css", "CSS3", "#663399"], ["javascript", "JavaScript", "#E8C500"], ["vuedotjs", "Vue.js", "#3FB27F"]],
  },
  {
    en: "Backend", ar: "الواجهة الخلفية", noteEn: "APIs and business logic", noteAr: "واجهات API ومنطق الأعمال",
    items: [["nodedotjs", "Node.js", "#5FA04E"], ["php", "PHP", "#777BB4"], ["laravel", "Laravel", "#FF2D20"], ["python", "Python", "#3776AB"]],
  },
  {
    en: "Databases", ar: "قواعد البيانات", noteEn: "Secure, scalable data", noteAr: "بيانات آمنة وقابلة للتوسّع",
    items: [["mysql", "MySQL", "#4479A1"], ["postgresql", "PostgreSQL", "#4169E1"], ["mongodb", "MongoDB", "#47A248"], ["supabase", "Supabase", "#2EB67D"], ["firebase", "Firebase", "#DD2C00"]],
  },
  {
    en: "CMS & Ecommerce", ar: "إدارة المحتوى والمتاجر", noteEn: "Easy to manage, ready to sell", noteAr: "سهلة الإدارة وجاهزة للبيع",
    items: [["wordpress", "WordPress", "#21759B"], ["woocommerce", "WooCommerce", "#96588A"], ["shopify", "Shopify", "#7AB55C"]],
  },
  {
    en: "Tools, Cloud & AI", ar: "الأدوات والسحابة والذكاء الاصطناعي", noteEn: "Hosting, automation and AI", noteAr: "استضافة وأتمتة وذكاء اصطناعي",
    items: [["git", "Git", "#F03C2E"], ["github", "GitHub", "#181717"], ["vercel", "Vercel", "#000"], ["hostinger", "Hostinger", "#673DE6"], ["cloudflare", "Cloudflare", "#F38020"], ["n8n", "n8n", "#EA4B71"], ["claude", "Claude AI", "#D97757"]],
  },
];

const COPY = {
  en: { eyebrow: "Tech stack", title: "Technologies we build with.", text: "Modern, proven tools for websites and web apps, chosen for speed, security and SEO." },
  ar: { eyebrow: "التقنيات", title: "التقنيات التي نبني بها", text: "أدوات حديثة ومجرّبة للمواقع وتطبيقات الويب، نختارها للسرعة والأمان وSEO." },
};

export function TechStack({ locale = "en" }: { locale?: "en" | "ar" }) {
  const ar = locale === "ar";
  const c = COPY[locale];
  return (
    <section
      id="technologies"
      className="section bg-white text-a1-ink"
      aria-labelledby="tech-title"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 760px" }}
    >
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <Reveal>
            <p className="eyebrow text-a1-pink">{c.eyebrow}</p>
            <h2 id="tech-title" className="section-title mt-4">{c.title}</h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-[24rem]">
            <p className="text-a1-stone">{c.text}</p>
          </Reveal>
        </div>
        <div className="border-t border-black/10">
          {GROUPS.map((g, i) => (
            <Reveal key={g.en} delay={i * 0.06} className="grid gap-x-10 gap-y-5 border-b border-black/10 py-7 lg:grid-cols-[19rem_1fr] lg:items-center lg:py-8">
              <div className="flex items-baseline gap-4">
                <span className="grad-text font-display text-[0.95rem] font-extrabold" dir="ltr">0{i + 1}</span>
                <div>
                  <h3 className="text-[1.35rem] font-bold leading-tight">{ar ? g.ar : g.en}</h3>
                  <p className="mt-1 text-[0.88rem] text-a1-stone">{ar ? g.noteAr : g.noteEn}</p>
                </div>
              </div>
              <ul className="flex flex-wrap gap-x-8 gap-y-4 md:gap-x-10">
                {g.items.map(([id, name, color]) => (
                  <li key={id} className="group flex items-center gap-2.5" dir="ltr">
                    <svg className="h-7 w-7 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 md:h-8 md:w-8" style={{ color }} fill="currentColor" aria-hidden>
                      <use href={`/tech-icons.svg#${id}`} />
                    </svg>
                    <span className="text-[0.98rem] font-semibold md:text-[1.05rem]">{name}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
