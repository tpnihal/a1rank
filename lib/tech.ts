// Technologies A1 Rank builds with. Logos come from one self-hosted sprite (public/tech-icons.svg, Simple Icons, CC0).
export type Tech = { id: string; name: string; color: string; en: string; ar: string };
export type TechGroup = {
  key: string;
  en: string;
  ar: string;
  noteEn: string;
  noteAr: string;
  linkEn: { label: string; href: string };
  linkAr: { label: string; href: string };
  items: Tech[];
};

const t = (id: string, name: string, color: string, en: string, ar: string): Tech => ({ id, name, color, en, ar });

export const TECH_GROUPS: TechGroup[] = [
  {
    key: "frontend", en: "Frontend", ar: "الواجهة الأمامية",
    noteEn: "What your visitors see: fast, responsive and SEO-ready.", noteAr: "ما يراه زوّارك: سريع ومتجاوب ومهيّأ لمحركات البحث.",
    linkEn: { label: "Website design & development", href: "/services#website-design-development" },
    linkAr: { label: "تصميم المواقع وتطويرها", href: "/ar/services#website-design-development" },
    items: [
      t("nextdotjs", "Next.js", "#111111", "Fast, SEO-ready sites", "مواقع سريعة ومهيّأة للسيو"),
      t("react", "React", "#149ECA", "Interactive interfaces", "واجهات تفاعلية"),
      t("typescript", "TypeScript", "#3178C6", "Safer, cleaner code", "كود أنظف وأكثر أماناً"),
      t("tailwindcss", "Tailwind CSS", "#06B6D4", "Consistent, quick styling", "تصميم متناسق وسريع"),
      t("html5", "HTML5", "#E34F26", "Semantic page structure", "هيكل صفحات دلالي"),
      t("css", "CSS3", "#663399", "Responsive layouts", "تخطيطات متجاوبة"),
      t("javascript", "JavaScript", "#D9B800", "Interactivity everywhere", "تفاعل في كل مكان"),
      t("vuedotjs", "Vue.js", "#3FB27F", "Progressive UI framework", "إطار واجهات تدريجي"),
    ],
  },
  {
    key: "backend", en: "Backend", ar: "الواجهة الخلفية",
    noteEn: "The engine behind web apps, dashboards and APIs.", noteAr: "المحرّك خلف تطبيقات الويب ولوحات التحكم وواجهات API.",
    linkEn: { label: "Web apps & management systems", href: "/web-apps" },
    linkAr: { label: "تطوير تطبيقات الويب", href: "/ar/services#web-app-development" },
    items: [
      t("nodedotjs", "Node.js", "#5FA04E", "Fast APIs and servers", "خوادم وواجهات API سريعة"),
      t("php", "PHP", "#777BB4", "Powers most of the web", "يشغّل معظم الويب"),
      t("laravel", "Laravel", "#FF2D20", "Robust business apps", "تطبيقات أعمال متينة"),
      t("python", "Python", "#3776AB", "Data, automation and AI", "بيانات وأتمتة وذكاء اصطناعي"),
    ],
  },
  {
    key: "databases", en: "Databases", ar: "قواعد البيانات",
    noteEn: "Secure, scalable storage for your customers and orders.", noteAr: "تخزين آمن وقابل للتوسّع لعملائك وطلباتك.",
    linkEn: { label: "Software development", href: "/services#software-development" },
    linkAr: { label: "تطوير البرمجيات", href: "/ar/services#software-development" },
    items: [
      t("mysql", "MySQL", "#4479A1", "Reliable relational data", "بيانات علائقية موثوقة"),
      t("postgresql", "PostgreSQL", "#4169E1", "Advanced SQL database", "قاعدة SQL متقدمة"),
      t("mongodb", "MongoDB", "#47A248", "Flexible document data", "بيانات مرنة"),
      t("supabase", "Supabase", "#2EB67D", "Postgres with auth built in", "Postgres مع مصادقة جاهزة"),
      t("firebase", "Firebase", "#DD2C00", "Realtime cloud data", "بيانات سحابية لحظية"),
    ],
  },
  {
    key: "cms", en: "CMS & Ecommerce", ar: "إدارة المحتوى والمتاجر",
    noteEn: "Sites your team can edit themselves, and stores ready to sell.", noteAr: "مواقع يعدّلها فريقك بنفسه، ومتاجر جاهزة للبيع.",
    linkEn: { label: "Website plans from AED 799", href: "/website-plans" },
    linkAr: { label: "تصميم المواقع وتطويرها", href: "/ar/services#website-design-development" },
    items: [
      t("wordpress", "WordPress", "#21759B", "Easy-to-manage websites", "مواقع سهلة الإدارة"),
      t("woocommerce", "WooCommerce", "#96588A", "WordPress online stores", "متاجر ووردبريس"),
      t("shopify", "Shopify", "#7AB55C", "Hosted ecommerce", "تجارة إلكترونية جاهزة"),
    ],
  },
  {
    key: "tools", en: "Tools, Cloud & AI", ar: "الأدوات والسحابة والذكاء الاصطناعي",
    noteEn: "Hosting, version control, automation and AI behind every build.", noteAr: "الاستضافة والتحكم بالإصدارات والأتمتة والذكاء الاصطناعي خلف كل مشروع.",
    linkEn: { label: "AI Digital", href: "/ai-digital" },
    linkAr: { label: "التحول الرقمي بالذكاء الاصطناعي", href: "/ar/ai-digital" },
    items: [
      t("git", "Git", "#F03C2E", "Version control", "التحكم بالإصدارات"),
      t("github", "GitHub", "#181717", "Code and teamwork", "الكود والعمل الجماعي"),
      t("vercel", "Vercel", "#111111", "Instant global hosting", "استضافة عالمية فورية"),
      t("hostinger", "Hostinger", "#673DE6", "Reliable web hosting", "استضافة موثوقة"),
      t("cloudflare", "Cloudflare", "#F38020", "CDN and security", "شبكة توزيع وحماية"),
      t("n8n", "n8n", "#EA4B71", "Workflow automation", "أتمتة سير العمل"),
      t("claude", "Claude AI", "#D97757", "AI agents and content", "وكلاء ومحتوى بالذكاء الاصطناعي"),
    ],
  },
];

export const TECH_COUNT = TECH_GROUPS.reduce((n, g) => n + g.items.length, 0);
