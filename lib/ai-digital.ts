/** Copy for the AI Digital page (/ai-digital and /ar/ai-digital). Kept short on purpose: visitors scan, they don't read. */

export type AiArt = "video" | "agent" | "flow" | "ads" | "search" | "web" | "data";

export type AiCapability = { art: AiArt; title: string; line: string; tags: string[] };

export type AiDigitalCopy = {
  dir: "ltr" | "rtl";
  /** "letters" animates each letter; Arabic must animate whole words so letters stay joined. */
  split: "letters" | "words";
  eyebrow: string;
  kinetic: string;
  sub: string;
  lede: string;
  ctaPrimary: string;
  ctaWhatsApp: string;
  contactHref: string;
  scrollHint: string;
  capsEyebrow: string;
  capsTitle: [string, string];
  caps: AiCapability[];
  marquee: string[];
  stepsEyebrow: string;
  stepsTitle: [string, string];
  steps: { title: string; line: string }[];
  toolsEyebrow: string;
  toolsTitle: [string, string];
  tools: string[];
  ctaTitle: [string, string];
  ctaLine: string;
};

const TOOLS = ["ChatGPT", "Claude", "Gemini", "Kling AI", "Canva AI", "CapCut", "n8n", "Meta Ads", "Google Ads", "WhatsApp", "Search Console", "GA4"];

export const AI_DIGITAL_EN: AiDigitalCopy = {
  dir: "ltr",
  split: "letters",
  eyebrow: "AI digital · Dubai",
  kinetic: "AI-Powered Growth",
  sub: "Built in Dubai",
  lede: "Content, ads, search and automation, run by AI and guided by people.",
  ctaPrimary: "Book a free AI call",
  ctaWhatsApp: "Chat on WhatsApp",
  contactHref: "/contact?topic=consultation",
  scrollHint: "Scroll",
  capsEyebrow: "What AI does for you",
  capsTitle: ["Seven engines.", "One team."],
  caps: [
    { art: "video", title: "AI video & reels", line: "Scroll-stopping reels without a film crew.", tags: ["Reels", "Voiceover", "Motion"] },
    { art: "agent", title: "AI agents", line: "Replies to every lead, day and night.", tags: ["WhatsApp", "Website chat", "24/7"] },
    { art: "flow", title: "Business automation", line: "Hand repeat work to the robots.", tags: ["n8n", "CRM", "Sheets"] },
    { art: "ads", title: "AI-driven ads", line: "Test more creatives, spend smarter.", tags: ["Meta", "Google", "TikTok"] },
    { art: "search", title: "SEO for the AI era", line: "Found on Google and in AI answers.", tags: ["Google", "ChatGPT", "Maps"] },
    { art: "web", title: "AI-ready websites", line: "Fast, clear sites built to convert.", tags: ["Speed", "SEO", "Leads"] },
    { art: "data", title: "Analytics & reports", line: "Know what works, in plain numbers.", tags: ["GA4", "Dashboards", "Insights"] },
  ],
  marquee: ["Create", "Automate", "Rank", "Convert", "Grow"],
  stepsEyebrow: "How we switch AI on",
  stepsTitle: ["Four steps.", "Zero fuss."],
  steps: [
    { title: "Audit", line: "Spot the slow, manual work" },
    { title: "Plan", line: "Pick the quick wins" },
    { title: "Build", line: "Agents, content, campaigns" },
    { title: "Grow", line: "Test, learn, scale" },
  ],
  toolsEyebrow: "Our AI toolkit",
  toolsTitle: ["The best tools.", "One playbook."],
  tools: TOOLS,
  ctaTitle: ["Let's put AI", "to work."],
  ctaLine: "Tell us your goal. We'll map the first AI wins for your business.",
};

export const AI_DIGITAL_AR: AiDigitalCopy = {
  dir: "rtl",
  split: "words",
  eyebrow: "الذكاء الاصطناعي · دبي",
  kinetic: "نمو مدعوم بالذكاء الاصطناعي",
  sub: "صُنع في دبي",
  lede: "محتوى وإعلانات وبحث وأتمتة، يديرها الذكاء الاصطناعي ويوجّهها فريقنا.",
  ctaPrimary: "احجز استشارة مجانية",
  ctaWhatsApp: "تواصل عبر واتساب",
  contactHref: "/ar/contact",
  scrollHint: "مرّر",
  capsEyebrow: "ماذا يقدّم لك الذكاء الاصطناعي",
  capsTitle: ["سبعة محرّكات.", "فريق واحد."],
  caps: [
    { art: "video", title: "فيديو وريلز بالذكاء الاصطناعي", line: "ريلز تلفت الانتباه بدون فريق تصوير.", tags: ["ريلز", "تعليق صوتي", "موشن"] },
    { art: "agent", title: "وكلاء ذكاء اصطناعي", line: "ردّ على كل عميل، ليلاً ونهاراً.", tags: ["واتساب", "دردشة الموقع", "24/7"] },
    { art: "flow", title: "أتمتة الأعمال", line: "اترك المهام المتكررة للأتمتة.", tags: ["n8n", "CRM", "Sheets"] },
    { art: "ads", title: "إعلانات ذكية", line: "اختبر إعلانات أكثر وأنفق بذكاء.", tags: ["Meta", "Google", "TikTok"] },
    { art: "search", title: "SEO لعصر الذكاء الاصطناعي", line: "اظهر في Google وفي إجابات الذكاء الاصطناعي.", tags: ["Google", "ChatGPT", "الخرائط"] },
    { art: "web", title: "مواقع جاهزة للذكاء الاصطناعي", line: "مواقع سريعة وواضحة تجلب العملاء.", tags: ["السرعة", "SEO", "عملاء"] },
    { art: "data", title: "تحليلات وتقارير", line: "اعرف ما ينجح بأرقام واضحة.", tags: ["GA4", "لوحات", "رؤى"] },
  ],
  marquee: ["أبدِع", "أتمِت", "تصدّر", "حوِّل", "انمُ"],
  stepsEyebrow: "كيف نشغّل الذكاء الاصطناعي",
  stepsTitle: ["أربع خطوات.", "بدون تعقيد."],
  steps: [
    { title: "تدقيق", line: "نكتشف العمل اليدوي البطيء" },
    { title: "خطة", line: "نختار المكاسب السريعة" },
    { title: "بناء", line: "وكلاء ومحتوى وحملات" },
    { title: "نمو", line: "نختبر ونتعلم ونوسّع" },
  ],
  toolsEyebrow: "أدواتنا",
  toolsTitle: ["أفضل الأدوات.", "خطة واحدة."],
  tools: TOOLS,
  ctaTitle: ["لنجعل الذكاء الاصطناعي", "يعمل لك."],
  ctaLine: "أخبرنا بهدفك، وسنرسم أول مكاسب الذكاء الاصطناعي لعملك.",
};
