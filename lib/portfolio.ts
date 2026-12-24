/**
 * Client portfolio. To add a project: drop two screenshots into public/images/works/portfolio/
 * (desktop 1200x596 webp, optional mobile 300x750 webp), then add one object below. Nothing else to edit.
 * Describe only what is visible on the site. Do not add metrics or testimonials unless the client provided them.
 */
export type Project = {
  slug: string;
  name: string;
  /** Filter chip label. Reuse an existing one to group projects. */
  category: string;
  /** Domain shown in the browser bar. */
  display: string;
  /** Leave out while a site is offline: the card then renders without a link. */
  url?: string;
  summary: string;
  /** Desktop screenshot. Leave out until one is available: the card then shows a branded placeholder. */
  desktop?: string;
  mobile?: string;
  /** Optional brand posters (portrait). Used when there is no mobile screenshot. First shows by default, second on hover. */
  visuals?: { src: string; alt: string }[];
  /** What else A1 Rank does for this client, shown as small tags. */
  also?: string[];
  /** Shown only in the Our Works page when the homepage already features it elsewhere. */
  homeElsewhere?: boolean;
};

const P = "/images/works/portfolio";

export const PROJECTS: Project[] = [
  {
    slug: "lassi-home",
    name: "Lassi Home",
    category: "Food & beverage",
    display: "lassihome.com",
    url: "https://lassihome.com",
    summary: "Brand website for a lassi, falooda and fresh juice chain, with menu, signature drinks and a branch finder across 9 branches.",
    desktop: `${P}/lassi-home-desktop.webp`,
  },
  {
    slug: "seven-lines-luxury-cars",
    name: "7 Lines Luxury Cars",
    category: "Car Rentals",
    display: "7linesluxurycars.com",
    url: "https://7linesluxurycars.com",
    desktop: `${P}/seven-lines-desktop.webp`,
    summary: "Luxury car rental website with a full-screen supercar hero and a contact button.",
  },
  {
    slug: "zamzam-chinese-car-parts",
    name: "Zamzam Chinese Car Parts",
    category: "Auto parts",
    display: "zamzamchinesecarparts.com",
    url: "https://zamzamchinesecarparts.com",
    desktop: `${P}/zamzam-chinese-desktop.webp`,
    summary: "Chinese car spare parts in Dubai, shipping to Africa and the GCC, with a find-your-part form that sends enquiries to WhatsApp.",
  },
  {
    slug: "jabal-al-mubarak",
    name: "Jabal Al Mubarak",
    category: "Landing pages",
    display: "jabalalmubarak.com",
    url: "https://jabalalmubarak.com",
    desktop: `${P}/jabal-desktop.webp`,
    summary: "Website for a licensed technical services company covering fit-out, building maintenance and MEP across the UAE, with quote and WhatsApp buttons.",
  },
  {
    slug: "hvac-cooling",
    name: "HVAC Cooling",
    category: "Landing pages",
    display: "hvaaccooling.ae",
    url: "https://hvaaccooling.ae",
    desktop: `${P}/hvac-desktop.webp`,
    summary: "Website for an HVAC and technical services company in Dubai, with a service scope panel and a quote button.",
  },
  {
    slug: "express-tamp",
    name: "Express Tamp",
    category: "Landing pages",
    display: "expresstamp.com",
    url: "https://expresstamp.com",
    desktop: `${P}/expresstamp-desktop.webp`,
    summary: "Website for a Dubai custom stamp maker, with WhatsApp and call buttons and a downloadable brochure.",
  },
  {
    slug: "r4m-printing",
    name: "R4M Printing",
    category: "Printing",
    display: "r4mprinting.com",
    url: "https://r4mprinting.com",
    desktop: `${P}/r4m-desktop.webp`,
    summary: "Website for a printing, signage and branding studio in Dubai, with a Design, Print, Brand hero and WhatsApp contact.",
  },
  {
    slug: "shifa-al-jazeera",
    name: "Shifa Al Jazeera",
    category: "Healthcare",
    display: "shifaaljazeerauae.com",
    url: "https://shifaaljazeerauae.com",
    desktop: `${P}/shifa-desktop.webp`,
    summary: "Website for a medical centre, with doctors, departments, packages and branches menus, an appointment button and WhatsApp.",
  },
  {
    slug: "pumex",
    name: "Pumex",
    category: "Technology",
    display: "pumex.com",
    url: "https://pumex.com",
    desktop: `${P}/pumex-desktop.webp`,
    summary: "Corporate website for a software development and technology integrations company.",
  },
  {
    slug: "sourcing-captain",
    name: "Sourcing Captain",
    category: "Corporate & trading",
    display: "sourcingcaptain.com",
    url: "https://sourcingcaptain.com",
    desktop: `${P}/sourcing-desktop.webp`,
    summary: "Website for a China sourcing agent for industrial products, with materials, equipment and products menus and a quote button.",
  },
  {
    slug: "focus-global",
    name: "Focus Global",
    category: "Auto parts",
    display: "focusglobal.ae",
    url: "https://focusglobal.ae",
    desktop: `${P}/focus-desktop.webp`,
    summary: "Online catalogue site for an aftermarket car parts supplier, with product search, brands and a quote button.",
  },
  {
    slug: "leen-gold",
    name: "Leen Gold",
    category: "Gold & jewellery",
    display: "leengold.com",
    url: "https://leengold.com",
    desktop: `${P}/leen-desktop.webp`,
    summary: "Website for a Dubai gold bullion trading company, with live rates, products and WhatsApp price enquiries.",
  },
  {
    slug: "precise-gold-lab",
    name: "Precise Gold Lab",
    category: "Gold & jewellery",
    display: "precisegoldlab.com",
    url: "https://precisegoldlab.com",
    desktop: `${P}/precise-desktop.webp`,
    summary: "Website for a gold testing laboratory at Dubai Gold Souq, covering fire assay, melting and assay and scrap gold. A1 Rank also manages their social media.",
    also: ["Social media"],
  },
  {
    slug: "rakiz-capitals",
    name: "Rakiz Capitals",
    category: "Finance & forex",
    display: "rakizcapitals.com",
    url: "https://rakizcapitals.com",
    desktop: `${P}/rakiz-desktop.webp`,
    summary: "Forex and CFD trading platform website with account registration and demo buttons. A1 Rank also manages their social media.",
    also: ["Social media"],
  },
  {
    slug: "vgames",
    name: "VGames",
    category: "Gaming",
    display: "vgames.win",
    summary: "Website and mobile app for a rewards app that lets people play nearby and redeem real prizes at local businesses. The website is currently offline. A1 Rank also manages their social media.",
    desktop: `${P}/vgames-desktop.webp`,
    visuals: [
      { src: `${P}/vgames-visual-1.webp`, alt: "V Games app store screen: Play. Earn. Elevate." },
      { src: `${P}/vgames-visual-2.webp`, alt: "V Games app store screen: Your City is Your Playground, with a map of Dubai" },
    ],
    also: ["Social media"],
  },
  {
    slug: "souq-online-store",
    name: "Souq Online Store",
    category: "Ecommerce",
    display: "souqonlinestore.com",
    url: "https://souqonlinestore.com",
    summary: "Full online electronics shop with category menus, deals carousels, product pages, cart and a dedicated mobile layout.",
    desktop: `${P}/souq-desktop.webp`,
    mobile: `${P}/souq-mobile.webp`,
    homeElsewhere: true,
  },
  {
    slug: "dragon-drive",
    name: "Dragon Drive Auto Parts",
    category: "Auto parts",
    display: "dragondrive.ae",
    url: "https://dragondrive.ae",
    summary: "Dubai supplier of Chinese car spare parts, with a brand-led homepage, supported brands, product browsing and enquiry and WhatsApp buttons.",
    desktop: `${P}/dragondrive-desktop.webp`,
    mobile: `${P}/dragondrive-mobile.webp`,
  },
  {
    slug: "zamzam-auto-spare-parts",
    name: "Zamzam Auto Spare Parts",
    category: "Auto parts",
    display: "zamzamautospareparts.com",
    url: "https://zamzamautospareparts.com",
    summary: "Genuine spare parts supplier shipping from Dubai to the GCC and Africa, with a brands carousel, product categories and an enquiry form.",
    desktop: `${P}/zamzam-desktop.webp`,
    mobile: `${P}/zamzam-mobile.webp`,
  },
  {
    slug: "globalsurge",
    name: "GlobalSurge",
    category: "Healthcare & MedTech",
    display: "globalsurge.io",
    url: "https://globalsurge.io",
    summary: "Website for a telesurgery initiative, with a launch-event banner, live-stream and invitation calls to action and a clean dark hero.",
    desktop: `${P}/globalsurge-desktop.webp`,
    mobile: `${P}/globalsurge-mobile.webp`,
  },
  {
    slug: "again-perfumes",
    name: "Again Perfumes",
    category: "Perfumes & brands",
    display: "againperfumes.com",
    summary: "Online store for a UAE perfume brand: black-and-gold branding, a Most loved perfume carousel with product cards, prices in AED and a shop, story and blog menu.",
    desktop: `${P}/againperfumes-desktop.webp`,
    visuals: [
      { src: `${P}/againperfumes-visual-1.webp`, alt: "Again Perfumes Sunday fragrance brand visual with a gold-capped black bottle and water splash" },
      { src: `${P}/againperfumes-visual-2.webp`, alt: "Again Perfumes teaser visual: black bottle on dark marble with the words Almost Time" },
    ],
  },
  {
    slug: "al-rawabi-dairy",
    name: "Al Rawabi Dairy",
    category: "Food & beverage",
    display: "alrawabidairy.com",
    url: "https://alrawabidairy.com",
    summary: "Brand website for a Dubai dairy, with product pages, the company story and a sustainability section.",
    desktop: "/images/works/alrawabidairy.jpg",
    homeElsewhere: true,
  },
  {
    slug: "regal-sky-gold",
    name: "Regal Sky Gold & Jewellery",
    category: "Gold & jewellery",
    display: "regalskygold.com",
    url: "https://regalskygold.com",
    summary: "Website for a gold bullion trader and scrap gold buyer, with product pages, live rates and WhatsApp contact.",
    desktop: "/images/works/regalskygold.jpg",
    homeElsewhere: true,
  },
  {
    slug: "rogers-denim",
    name: "Rogers Denim",
    category: "Ecommerce",
    display: "rogersdenim.com",
    url: "https://rogersdenim.com",
    summary: "Online clothing store with category browsing, collections, new arrivals and WhatsApp contact.",
    desktop: "/images/works/rogersdenim.jpg",
    homeElsewhere: true,
  },
];
