export const SITE = {
  name: "A1 Rank",
  tagline: "Grow smarter. Rank higher.",
  description:
    "A1 Rank is a Dubai web design and digital marketing agency: fast, SEO-ready websites from AED 799, plus SEO, social media, Meta and Google Ads, creative production and AI automation.",
  url: "https://www.a1rank.com",
  domain: "www.a1rank.com",
  email: "admin@a1rank.com",
  instagram: "@a1rank.co",
  instagramUrl: "https://www.instagram.com/a1rank.co/",
  whatsapp: "+971 50 330 7246",
  whatsappUrl: "https://wa.me/971503307246",
  location: "Dubai, UAE",
  googleReviewUrl: "https://g.page/r/CR5se6aOjFZxEBM/review",
} as const;

// Footer social icons. Replace each "#" with the real profile link when the page is ready.
export const SOCIALS = [
  { key: "instagram", label: "Instagram", href: SITE.instagramUrl },
  { key: "facebook", label: "Facebook", href: "#" },
  { key: "linkedin", label: "LinkedIn", href: "#" },
  { key: "youtube", label: "YouTube", href: "#" },
  { key: "tiktok", label: "TikTok", href: "#" },
  { key: "x", label: "X", href: "#" },
  { key: "pinterest", label: "Pinterest", href: "#" },
  { key: "whatsapp", label: "WhatsApp", href: SITE.whatsappUrl },
] as const;

export const NAV = [
  { label: "Services", href: "/services" },
  { label: "AI Digital", href: "/ai-digital" },
  { label: "About Us", href: "/about" },
  { label: "Our Works", href: "/works" },
  { label: "Industries", href: "/industries" },
  { label: "Blogs", href: "/blog" },
] as const;

export type IconKey =
  | "strategy"
  | "social"
  | "brand"
  | "web"
  | "app"
  | "code"
  | "seo"
  | "ads"
  | "camera"
  | "video"
  | "bot"
  | "chart";

export type Service = {
  slug: string;
  /** Placeholder stock photo (Unsplash). Replace with A1 Rank imagery. */
  image: string;
  menuTitle: string;
  menuLine: string;
  label: string;
  title: string;
  blurb: string;
  icon: IconKey;
  /** Bento size on large screens */
  span: "wide" | "base";
  /** Own page, when the service has one. Defaults to its block on /services. */
  href?: string;
};

export const serviceHref = (s: { slug: string; href?: string }) => s.href ?? `/services#${s.slug}`;

export const SERVICES: Service[] = [
  {
    slug: "web-app-development",
    image: "/images/stock/code-laptop.jpg",
    menuTitle: "Web Apps & Management Systems",
    menuLine: "HR, real estate, supermarket and more",
    label: "Web Apps",
    title: "Web App & Management System Development",
    blurb: "Management systems built for your business: HR, real estate, supermarket, inventory, CRM, booking and more.",
    icon: "app",
    span: "base",
    href: "/web-apps",
  },
  {
    slug: "digital-marketing-strategy",
    image: "/images/stock/strategy-desk.jpg",
    menuTitle: "Strategy & Growth",
    menuLine: "A 90-day plan tied to leads and sales",
    label: "Strategy",
    title: "Digital Marketing Strategy & Growth",
    blurb: "Market and competitor research, funnel planning and a 90-day roadmap tied to leads and sales.",
    icon: "strategy",
    span: "wide",
  },
  {
    slug: "social-media-management",
    image: "/images/stock/team-desk.jpg",
    menuTitle: "Social Media Management",
    menuLine: "Content, reels and community, every month",
    label: "Social",
    title: "Social Media Management",
    blurb: "Instagram, Facebook and LinkedIn: content calendars, posting and community replies.",
    icon: "social",
    span: "base",
  },
  {
    slug: "graphic-design-branding",
    image: "/images/stock/brand-swatches.jpg",
    menuTitle: "Branding & Graphic Design",
    menuLine: "An identity people recognise instantly",
    label: "Design",
    title: "Premium Graphic Design & Branding",
    blurb: "Logos, brand guidelines, social templates, brochures and packaging.",
    icon: "brand",
    span: "base",
  },
  {
    slug: "website-design-development",
    image: "/images/stock/code-laptop.jpg",
    menuTitle: "Website Design & Development",
    menuLine: "Fast sites built to bring enquiries in",
    label: "Web",
    title: "Website Design & Development",
    blurb: "Fast, mobile-first websites and online stores built to turn visitors into enquiries.",
    icon: "web",
    span: "base",
  },
  {
    slug: "software-development",
    image: "/images/stock/ai-abstract.jpg",
    menuTitle: "Software Development",
    menuLine: "Custom tools built around your process",
    label: "Software",
    title: "Custom Software Development",
    blurb: "Custom software, APIs and integrations that replace spreadsheets and manual work.",
    icon: "code",
    span: "base",
  },
  {
    slug: "seo-google-business-profile",
    image: "/images/stock/search-analytics.jpg",
    menuTitle: "SEO & Google Business Profile",
    menuLine: "Get found on Search, Maps and AI answers",
    label: "Search",
    title: "SEO & Google Business Profile",
    blurb: "Technical and on-page SEO, local map rankings, reviews and visibility in AI search answers.",
    icon: "seo",
    span: "base",
  },
  {
    slug: "meta-google-ads",
    image: "/images/stock/dashboard-laptop.jpg",
    menuTitle: "Meta Ads & Google Ads",
    menuLine: "Campaigns managed for cost per lead",
    label: "Ads",
    title: "Meta Ads & Google Ads",
    blurb: "Campaign setup, creative testing and daily optimisation for a lower cost per lead.",
    icon: "ads",
    span: "base",
  },
  {
    slug: "photography-videography",
    image: "/images/stock/photographer.jpg",
    menuTitle: "Photography & Videography",
    menuLine: "Real shoots across Dubai",
    label: "Production",
    title: "Photography & Videography",
    blurb: "Product, food, property and team shoots across Dubai, edited for every platform.",
    icon: "camera",
    span: "base",
  },
  {
    slug: "ai-video-creative-content",
    image: "/images/stock/video-editing.jpg",
    menuTitle: "AI Video & Creative Content",
    menuLine: "More video, made faster",
    label: "AI Video",
    title: "AI Video & Creative Content",
    blurb: "Reels, ad creatives and AI-generated video produced quickly without losing the craft.",
    icon: "video",
    span: "base",
  },
  {
    slug: "ai-agents-automation",
    image: "/images/stock/ai-robot.jpg",
    menuTitle: "AI Agents & Automation",
    menuLine: "Reply in seconds, follow up automatically",
    label: "Automation",
    title: "AI Agents & Business Automation",
    blurb: "Chat agents, lead routing and n8n workflows that answer customers and save hours every week.",
    icon: "bot",
    span: "wide",
  },
  {
    slug: "analytics-reporting-lead-generation",
    image: "/images/stock/dashboard-dark.jpg",
    menuTitle: "Analytics & Lead Generation",
    menuLine: "Know where every lead came from",
    label: "Data",
    title: "Analytics, Reporting & Lead Generation",
    blurb: "GA4, pixel and conversion tracking with a monthly report you can actually read.",
    icon: "chart",
    span: "base",
  },
];

export type AppType = { slug: string; name: string; tagline: string; text: string; features: string[]; popular?: boolean };

/** The six app types shown on /web-apps. */
export const APP_TYPES: AppType[] = [
  {
    slug: "hr-management",
    name: "HR Management System",
    tagline: "People, attendance and payroll",
    text: "One system for your employees: records, documents, attendance, leave and payroll, with self-service for staff.",
    features: ["Employee profiles and documents", "Attendance and leave tracking", "Payroll and payslips", "Visa and document expiry alerts", "Role-based access for managers"],
    popular: true,
  },
  {
    slug: "real-estate-management",
    name: "Real Estate Management",
    tagline: "Listings, tenants and rent",
    text: "Manage properties, leads, tenants and contracts from one dashboard, from first enquiry to rent collection.",
    features: ["Property and unit listings", "Lead and viewing tracking", "Tenant contracts and renewals", "Rent and cheque reminders", "Owner and agent reports"],
    popular: true,
  },
  {
    slug: "supermarket-management",
    name: "Supermarket Management",
    tagline: "Billing, stock and offers",
    text: "Run a supermarket or grocery from one system: fast billing, live stock, suppliers, offers and daily sales reports.",
    features: ["POS billing with barcode scanning", "Live stock and low-stock alerts", "Supplier and purchase orders", "Offers, discounts and loyalty", "Daily sales and VAT reports"],
    popular: true,
  },
  {
    slug: "inventory-warehouse",
    name: "Inventory & Warehouse",
    tagline: "Know what you have, always",
    text: "Track products across stores and warehouses so you never run out or over-order.",
    features: ["Multi-location stock", "Barcode and batch tracking", "Purchase and transfer orders", "Reorder alerts", "Stock valuation reports"],
  },
  {
    slug: "crm-sales",
    name: "CRM & Sales Pipeline",
    tagline: "Never lose a lead again",
    text: "Capture every enquiry, follow up on time and see which deals are moving, with WhatsApp built in.",
    features: ["Lead capture from website and ads", "Pipeline and follow-up reminders", "WhatsApp click-to-chat", "Quotations and deal tracking", "Team performance dashboard"],
  },
  {
    slug: "booking-appointments",
    name: "Booking & Appointments",
    tagline: "Fill your calendar automatically",
    text: "Let customers book online for clinics, salons, schools and services, with reminders to cut no-shows.",
    features: ["Online booking pages", "Staff and service calendars", "WhatsApp and email reminders", "Online payments where needed", "Customer history"],
  },
];

export const TOOLS = ["ChatGPT", "Claude", "Gemini Pro", "Canva AI", "CapCut", "n8n", "WordPress", "Meta Ads", "Google Ads", "GA4"];

export type PackageSlug = "go" | "pro" | "pro-max" | "grox";

export type Package = {
  slug: PackageSlug;
  name: string;
  price: number;
  from?: boolean;
  audience: string;
  badge?: string;
  inherits?: string;
  inclusions: string[];
  cta: string;
};

/** Official A1 Rank packages. All have a 3-month minimum. Ad spend is paid to the platforms and is not included. */
export const PACKAGES: Package[] = [
  {
    slug: "go",
    name: "GO",
    price: 999,
    audience: "For startups and small shops getting a professional presence online.",
    inclusions: [
      "1 social platform: 6 designed posts, 2 carousels, 2 reels + 4 stories / month",
      "Google Business Profile setup & 4 posts",
      "Basic SEO audit and fixes",
      "Brand kit: logo touch-up and templates",
      "Monthly performance report",
    ],
    cta: "Choose GO",
  },
  {
    slug: "pro",
    name: "Pro",
    price: 2999,
    audience: "For growing businesses that want steady leads every month.",
    inherits: "Everything in GO, plus",
    inclusions: [
      "2 platforms: 8 posts, 4 carousels, 6 reels + 8 stories",
      "Meta + TikTok Ads management (2 campaigns)",
      "On-page SEO for 10 keywords",
      "1 conversion landing page",
      "Lead tracking with GA4 & pixel",
    ],
    cta: "Choose Pro",
  },
  {
    slug: "pro-max",
    name: "Pro Max",
    price: 4999,
    audience: "For brands ready to lead their category across search and social.",
    badge: "Recommended",
    inherits: "Everything in Pro, plus",
    inclusions: [
      "3 platforms: 10 posts, 6 carousels, 8 reels + 12 stories",
      "Meta, TikTok + Google Ads, up to 6 campaigns",
      "SEO for 25 keywords + 2 blogs / month",
      "WordPress website (up to 8 pages) or revamp",
      "Monthly photo/video shoot in Dubai",
      "AI WhatsApp chat assistant",
    ],
    cta: "Choose Pro Max",
  },
  {
    slug: "grox",
    name: "Grox",
    price: 8999,
    from: true,
    audience: "Your full growth team: custom scope, AI automation and weekly reporting.",
    badge: "Full growth team",
    inherits: "Everything in Pro Max, plus",
    inclusions: [
      "Dedicated strategist & creative director",
      "Near-daily stories (20 / month)",
      "Unlimited ad campaigns & creative tests",
      "AI agents + n8n automations with CRM",
      "AI video production (8 videos / month)",
      "E-commerce or multi-language website",
      "Weekly reporting & strategy call",
    ],
    cta: "Talk to us",
  },
];

export const PACKAGE_MINIMUM = "3-month minimum";

export function packageBySlug(slug?: string | null): Package | undefined {
  if (!slug) return undefined;
  const key = slug.toLowerCase().replace(/\s+/g, "-");
  return PACKAGES.find((p) => p.slug === key);
}

export const formatAed = (n: number) => n.toLocaleString("en-US");

export type WebsitePlan = {
  slug: string;
  name: string;
  /** Short line under the name, e.g. "Landing page". */
  kind: string;
  /** One-time project price in AED. */
  price: number;
  from?: boolean;
  priceNote: string;
  audience: string;
  badge?: string;
  /** Regular price shown struck through beside the offer price. */
  oldPrice?: number;
  /** "store" plans are shown in their own row under the website plans. */
  group?: "store";
  /** Highlights the free SEO setup line in the feature list. */
  seoFree?: boolean;
  /** Short note shown beside the "Year-End Offer" label on the card. */
  offerNote?: string;
  inclusions: string[];
  cta: string;
};

/** One-time website project prices (not monthly). Prices and feature lists were confirmed by A1 Rank on 4 Dec 2026. */
export const WEBSITE_PLANS: WebsitePlan[] = [
  {
    slug: "launch",
    name: "Launch",
    kind: "Landing page",
    price: 799,
    priceNote: "One-time",
    audience: "For startups and new businesses that need a modern, SEO-friendly page online.",
    seoFree: true,
    offerNote: "Complete SEO FREE",
    inclusions: [
      "Complete SEO setup FREE (Year-End Offer, until 31 Dec 2026)",
      "1 custom-designed page, plus a 2nd page if you want one",
      "Mobile-first design",
      "WhatsApp, call and enquiry form buttons",
      "Google Analytics and Search Console setup",
      "SSL and speed optimisation (PageSpeed 90+)",
      "Google Maps and social links",
      "Delivery in 5 days",
    ],
    cta: "Start with Launch",
  },
  {
    slug: "business",
    name: "Business",
    kind: "5 to 10 pages",
    price: 1499,
    priceNote: "One-time",
    audience: "A fast, stunning business website. Our recommended plan for most businesses.",
    badge: "Recommended",
    seoFree: true,
    offerNote: "Complete SEO FREE",
    inclusions: [
      "Complete SEO setup FREE (Year-End Offer, until 31 Dec 2026)",
      "5 to 10 custom pages (you choose)",
      "Everything in Launch, plus:",
      "Service pages, gallery and testimonials",
      "Google Business Profile optimisation",
      "Blog setup",
      "Schema markup and sitemap",
      "Basic English and Arabic support",
      "30 days free support for style, content and image changes",
    ],
    cta: "Choose Business",
  },
  {
    slug: "seo-pro",
    name: "SEO Pro",
    kind: "Up to 20 pages",
    price: 1999,
    oldPrice: 2499,
    seoFree: true,
    offerNote: "Complete SEO included",
    priceNote: "One-time",
    audience: "A multi-level, SEO-integrated website with room for every service you offer.",
    inclusions: [
      "Complete SEO setup included (Year-End Offer, until 31 Dec 2026)",
      "Up to 20 pages with a multi-level menu",
      "Everything in Business, plus:",
      "Keyword research and on-page SEO for every page",
      "Location and service landing pages",
      "Full English and Arabic versions",
      "Core Web Vitals tuning",
      "Lead tracking (Meta Pixel, GA4 events)",
      "60 days support",
      "1 free Google Ads campaign setup",
    ],
    cta: "Choose SEO Pro",
  },
  {
    slug: "signature",
    name: "Signature",
    kind: "Custom featured website",
    price: 4999,
    priceNote: "One-time",
    audience: "A fully custom, premium website with motion and interactive sections, for brands that want to stand out.",
    seoFree: true,
    offerNote: "Complete SEO FREE",
    inclusions: [
      "Complete SEO setup FREE (Year-End Offer, until 31 Dec 2026)",
      "Fully custom design built from scratch, no templates",
      "Up to 10 pages, each designed for its purpose",
      "Scroll animations, hover effects and interactive featured sections",
      "Custom hero and showcase sections for your work or products",
      "Everything in Business, plus:",
      "Full English and Arabic versions",
      "Speed-tuned build (PageSpeed 90+) with Core Web Vitals checks",
      "Lead tracking (Meta Pixel, GA4 events) and Google Business Profile setup",
      "90 days free support for style, content and image changes",
    ],
    cta: "Plan my Signature site",
  },
  {
    slug: "ecommerce",
    group: "store",
    name: "Store Starter",
    kind: "Online store",
    price: 2499,
    from: true,
    priceNote: "One-time · plus custom features",
    audience: "A clean online store to start selling, with the essentials set up properly.",
    inclusions: [
      "Online store: products, cart and checkout",
      "Product upload (up to 50)",
      "Payment gateway (Stripe, Tabby, Tamara)",
      "Orders, stock and WhatsApp order alerts",
      "Delivery zones and UAE VAT setup",
      "SEO-ready product pages",
      "Mobile-first design",
      "3 months free support for style, content and pages",
    ],
    cta: "Plan my store",
  },
  {
    slug: "store-pro",
    group: "store",
    name: "Store Professional",
    kind: "Growing online store",
    price: 4999,
    priceNote: "One-time · plus custom features",
    badge: "Recommended",
    audience: "For stores with a bigger catalogue that need more sales tools and a custom look.",
    inclusions: [
      "Everything in Store Starter, plus:",
      "Custom store design in your brand",
      "Product upload (up to 200) with variants such as size and colour",
      "Customer accounts, wishlist and order tracking",
      "Coupons, discount rules and abandoned-cart reminders",
      "Product search and category filters",
      "Reviews and ratings",
      "Google Analytics, Meta Pixel and product schema",
      "6 months free support for style, content, structure and pages",
    ],
    cta: "Choose Professional",
  },
  {
    slug: "store-elite",
    group: "store",
    name: "Store Elite",
    kind: "Electronics and multi-feature store",
    price: 8999,
    priceNote: "One-time · custom scope agreed first",
    audience: "A custom, multi-featured store for electronics and large catalogues, built around your business rules.",
    inclusions: [
      "Everything in Store Professional, plus:",
      "Advanced spec filters by brand, price and technical attributes",
      "Product comparison and warranty information",
      "Bulk product import with CSV or Excel",
      "Multiple payment methods and delivery partners",
      "Staff roles and an order management dashboard",
      "Custom features and integrations (accounting, stock or courier systems)",
      "Full English and Arabic store",
      "12 months free support for style, content, structure and pages",
    ],
    cta: "Plan my custom store",
  },
];

export function websitePlanBySlug(slug?: string | null) {
  if (!slug) return undefined;
  const key = slug.toLowerCase().replace(/\s+/g, "-");
  return WEBSITE_PLANS.find((p) => p.slug === key);
}

export type WorkCategory = "Websites" | "Social Media" | "SEO" | "Ads" | "AI Automation" | "Branding";

export type Work = {
  title: string;
  sector: string;
  category: WorkCategory;
  summary: string;
  tags: string[];
  /** Placeholder stock photo (Unsplash). Replace with the real project screenshot. */
  image: string;
};

/**
 * Placeholder showcases with stock photos that demonstrate the layout.
 * Replace with real A1 Rank client projects (name, screenshots, results) before launch.
 */
export const WORKS: Work[] = [
  {
    title: "Property showcase website",
    sector: "Real estate · Dubai",
    category: "Websites",
    summary: "Listing search, enquiry buttons on every property and Arabic / English pages.",
    tags: ["Website", "Lead capture"],
    image: "/images/stock/dubai-skyline.jpg",
  },
  {
    title: "Restaurant launch campaign",
    sector: "Food & beverage · Dubai",
    category: "Social Media",
    summary: "Reels, food photography and a content calendar built around opening month.",
    tags: ["Instagram", "Reels"],
    image: "/images/stock/restaurant-dining.jpg",
  },
  {
    title: "Clinic local search programme",
    sector: "Healthcare · UAE",
    category: "SEO",
    summary: "Google Business Profile, service pages and reviews tuned for near-me searches.",
    tags: ["Local SEO", "Google Business Profile"],
    image: "/images/stock/dental-clinic.jpg",
  },
  {
    title: "Enquiry assistant on WhatsApp",
    sector: "Services · UAE",
    category: "AI Automation",
    summary: "An AI agent that answers questions, qualifies leads and books calls through n8n.",
    tags: ["AI agent", "n8n"],
    image: "/images/stock/ai-robot.jpg",
  },
  {
    title: "Studio brand identity",
    sector: "Fitness · Dubai",
    category: "Branding",
    summary: "Logo, colour system, signage and a full set of social templates.",
    tags: ["Identity", "Templates"],
    image: "/images/stock/brand-swatches.jpg",
  },
  {
    title: "Store growth campaigns",
    sector: "E-commerce · UAE",
    category: "Ads",
    summary: "Full-funnel Meta and Google campaigns with AI video creatives.",
    tags: ["Meta Ads", "Google Ads"],
    image: "/images/stock/retail-store.jpg",
  },
  {
    title: "Resort direct-booking website",
    sector: "Hospitality · UAE",
    category: "Websites",
    summary: "A fast, visual site with clear offers and a simple path to book direct.",
    tags: ["Website", "Bookings"],
    image: "/images/stock/resort-pool.jpg",
  },
  {
    title: "Search growth programme",
    sector: "Education · UAE",
    category: "SEO",
    summary: "Course pages and articles built around what learners search for.",
    tags: ["SEO", "Content"],
    image: "/images/stock/search-analytics.jpg",
  },
];

export const WORK_CATEGORIES: ("All" | WorkCategory)[] = [
  "All",
  "Websites",
  "Social Media",
  "SEO",
  "Ads",
  "AI Automation",
  "Branding",
];

export const INDUSTRIES = [
  { slug: "real-estate", image: "/images/stock/house-keys.jpg", name: "Real Estate", need: "Listings that generate qualified buyer and tenant enquiries.", services: ["Websites", "Meta Ads", "Video"] },
  { slug: "rent-a-car", image: "/images/works/portfolio/seven-lines-desktop.webp", name: "Rent a Car", need: "More direct bookings from tourists and residents searching for a car today.", services: ["Websites", "Google Ads", "Local SEO"] },
  { slug: "auto-spare-parts", image: "/images/works/portfolio/zamzam-desktop.webp", name: "Auto Spare Parts", need: "Part enquiries on WhatsApp from garages, traders and export buyers.", services: ["Catalogue sites", "SEO", "Meta Ads"] },
  { slug: "gold-jewellery", image: "/images/works/regalskygold.jpg", name: "Gold & Jewellery", need: "Trust, live rates and walk-ins for bullion traders and jewellery showrooms.", services: ["Websites", "Social", "Photography"] },
  { slug: "restaurants-cafes", image: "/images/stock/restaurant-interior.jpg", name: "Restaurants & Cafés", need: "Full tables from Instagram, Google Maps and delivery apps.", services: ["Social", "Photography", "Local SEO"] },
  { slug: "healthcare-clinics", image: "/images/stock/dental-clinic.jpg", name: "Healthcare & Clinics", need: "Patients who find you first and trust you before they call.", services: ["Local SEO", "Websites", "Google Ads"] },
  { slug: "ecommerce-retail", image: "/images/stock/retail-store.jpg", name: "E-commerce & Retail", need: "Stores that convert, with ads that pay for themselves.", services: ["Online stores", "Ads", "AI video"] },
  { slug: "beauty-salons", image: "/images/stock/beauty-hair.jpg", name: "Beauty & Salons", need: "A booked calendar built on reels, reviews and repeat clients.", services: ["Social", "Branding", "Automation"] },
  { slug: "construction-contracting", image: "/images/stock/construction-site.jpg", name: "Construction & Contracting", need: "Credibility online that wins tenders and project leads.", services: ["Websites", "SEO", "Branding"] },
  { slug: "education-training", image: "/images/stock/students-laptops.jpg", name: "Education & Training", need: "More enrolments from parents and learners searching now.", services: ["Google Ads", "SEO", "Lead funnels"] },
  { slug: "hospitality-tourism", image: "/images/stock/resort-pool.jpg", name: "Hospitality & Tourism", need: "Direct bookings from guests planning their Dubai trip.", services: ["Video", "Social", "Websites"] },
];

export const PROCESS = [
  { when: "Week 1", title: "Audit & strategy", text: "We review your website, socials, Google Business Profile, competitors and ad accounts, then set targets for leads and sales." },
  { when: "Weeks 2–3", title: "Build & create", text: "Brand assets, content calendar, landing pages, tracking and automations are set up before anything goes live." },
  { when: "Every month", title: "Launch & run", text: "Posts, reels, campaigns and SEO work go out on schedule, with budgets moved toward what converts." },
  { when: "Every month", title: "Report & scale", text: "A clear report on reach, leads, cost per lead and rankings, plus the plan for the month ahead." },
];

export const BLOG_CATEGORIES = [
  { name: "Digital Marketing", slug: "digital-marketing", text: "Strategy, funnels and budgets for UAE businesses." },
  { name: "Social Media Marketing", slug: "social-media-marketing", text: "Content, reels and community that grow a following." },
  { name: "Website Design & Development", slug: "website-design-development", text: "Sites that load fast and convert." },
  { name: "SEO & GEO", slug: "seo-geo", text: "Ranking on Google and in AI answers." },
  { name: "AI Tools & Automation", slug: "ai-tools-automation", text: "Agents and workflows that save hours." },
  { name: "Business Growth", slug: "business-growth", text: "Leads, pricing and scaling in the Gulf." },
  { name: "Branding & Creative Design", slug: "branding-creative-design", text: "Identity and design that people remember." },
];

export const AUDIT_STAGES = [
  "Connecting to website",
  "Running mobile audit",
  "Running desktop audit",
  "Analysing SEO",
  "Checking accessibility",
  "Generating recommendations",
];

/** The enquiry-form interest that switches the package list to the website plans. */
export const WEBSITE_INTEREST = "Website";

export const INTERESTS = [WEBSITE_INTEREST, "Social media", "SEO", "Meta / Google Ads", "Branding & design", "Photo & video", "AI automation"];

export type Launch = {
  title: string;
  sector: string;
  /** Short line shown under the title. */
  summary: string;
  /** Screenshot of the site's homepage, ideally 1600 x 1000 or larger. */
  image: string;
  /** Address shown in the browser bar. */
  display: string;
  /** Set to the live address to show a "Live" badge and link the card to the site. */
  url?: string;
};

/** The three newest finished websites, shown as stacked cards on the homepage. */
export const LAUNCHES: Launch[] = [
  {
    title: "Lassi Home",
    sector: "Food & beverage · UAE",
    summary: "Brand website for a lassi, falooda and fresh juice chain, with menu, signature drinks and a branch finder.",
    image: "/images/works/portfolio/lassi-home-desktop.webp",
    display: "lassihome.com",
    url: "https://lassihome.com",
  },
  {
    title: "Al Rawabi Dairy",
    sector: "Food & beverage · Dubai",
    summary: "Brand website for a Dubai dairy, with product pages, the company story and a sustainability section.",
    image: "/images/works/alrawabidairy.jpg",
    display: "alrawabidairy.com",
    url: "https://alrawabidairy.com",
  },
  {
    title: "Regal Sky Gold & Jewellery",
    sector: "Gold trading · Dubai Gold Souq",
    summary: "Website for a gold bullion trader and scrap gold buyer, with product pages, live rates and WhatsApp contact.",
    image: "/images/works/regalskygold.jpg",
    display: "regalskygold.com",
    url: "https://regalskygold.com",
  },
  {
    title: "Rogers Denim",
    sector: "Fashion · Online store",
    summary: "Online clothing store with category browsing, collections, new arrivals and WhatsApp contact.",
    image: "/images/works/rogersdenim.jpg",
    display: "rogersdenim.com",
    url: "https://rogersdenim.com",
  },
  {
    title: "Souq Online Store",
    sector: "Electronics · Online store",
    summary: "Full online electronics shop with category menus, deals carousels, product pages, cart and a dedicated mobile layout.",
    image: "/images/works/portfolio/souq-desktop.webp",
    display: "souqonlinestore.com",
    url: "https://souqonlinestore.com",
  },
];
