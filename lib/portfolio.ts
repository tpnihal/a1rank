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
  desktop: string;
  mobile?: string;
  /** Optional brand posters (portrait). Used when there is no mobile screenshot. First shows by default, second on hover. */
  visuals?: { src: string; alt: string }[];
  /** Shown only in the Our Works page when the homepage already features it elsewhere. */
  homeElsewhere?: boolean;
};

const P = "/images/works/portfolio";

export const PROJECTS: Project[] = [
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
