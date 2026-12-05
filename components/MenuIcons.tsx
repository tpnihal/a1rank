import type { ReactNode } from "react";

/**
 * Duotone icons for the Services mega-menu.
 * Layer A (.mi-a) is the solid shape: brand gradient at rest, white when the item is active.
 * Layer B (.mi-b) is the detail drawn on top of it: white at rest, brand pink when active.
 * Colours come from CSS variables set on the tile, so no state is needed per icon.
 */
const A = { className: "mi-a" };
const B = { className: "mi-b" };
const BS = { className: "mi-bs", fill: "none", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const ICONS: Record<string, ReactNode> = {
  "digital-marketing-strategy": (
    <>
      <rect {...A} x="2.5" y="13" width="5" height="8.5" rx="1.6" />
      <rect {...A} x="9.5" y="9" width="5" height="12.5" rx="1.6" />
      <rect {...A} x="16.5" y="4.5" width="5" height="17" rx="1.6" />
      <path {...BS} d="M5 10.2 11.5 5.8l2.2 1.6L18.6 2.6" />
      <circle {...B} cx="19" cy="7.6" r="1.1" />
    </>
  ),
  "social-media-management": (
    <>
      <rect {...A} x="2.5" y="2.5" width="19" height="19" rx="6" />
      <circle {...BS} cx="12" cy="12" r="4.2" />
      <circle {...B} cx="17.2" cy="6.8" r="1.3" />
    </>
  ),
  "seo-google-business-profile": (
    <>
      <circle {...A} cx="10.5" cy="10.5" r="8" />
      <rect {...A} x="15.8" y="14.6" width="3.4" height="8" rx="1.7" transform="rotate(-45 17.5 18.6)" />
      <path {...BS} d="M6.6 12.4 9.2 9.8l1.8 1.6 3.3-3.4" />
    </>
  ),
  "meta-google-ads": (
    <>
      <path {...A} d="M3 9.2c0-.9.7-1.6 1.6-1.6H8l8.2-4.8c.7-.4 1.6.1 1.6.9v16.6c0 .8-.9 1.3-1.6.9L8 16.4H4.6c-.9 0-1.6-.7-1.6-1.6z" />
      <path {...A} d="M7.4 16.4h3.2l1.2 4.2c.2.6-.3 1.2-.9 1.2H9.4c-.5 0-.9-.3-1-.8z" />
      <path {...BS} d="M8.3 9.2v5.6" />
      <path className="mi-as" fill="none" strokeWidth="1.8" strokeLinecap="round" d="M20.6 9.6a3.6 3.6 0 0 1 0 4.8" />
    </>
  ),
  "web-app-development": (
    <>
      <rect {...A} x="2" y="3.5" width="20" height="17" rx="3.2" />
      <path {...BS} d="M7.6 3.8v16.4" />
      <path {...BS} d="M11.2 16.4v-2.6M14.4 16.4V10.2M17.6 16.4v-4.4" />
      <circle {...B} cx="4.8" cy="7" r=".9" />
      <circle {...B} cx="4.8" cy="10" r=".9" />
    </>
  ),
  "website-design-development": (
    <>
      <rect {...A} x="2" y="3.5" width="20" height="17" rx="3.2" />
      <path {...BS} d="M2.4 8.2h19.2" />
      <circle {...B} cx="5.4" cy="6" r=".85" />
      <circle {...B} cx="8" cy="6" r=".85" />
      <rect {...B} x="5.2" y="11" width="7.2" height="6.2" rx="1.2" />
      <path {...BS} d="M15 12h3.8M15 15.6h2.4" />
    </>
  ),
  "software-development": (
    <>
      <rect {...A} x="2" y="3" width="20" height="18" rx="4.5" />
      <path {...BS} d="m8.6 8.6-3.2 3.4 3.2 3.4M15.4 8.6l3.2 3.4-3.2 3.4M13 7.6l-2 8.8" />
    </>
  ),
  "ai-agents-automation": (
    <>
      <rect {...A} x="3" y="7" width="18" height="13.5" rx="4.2" />
      <rect {...A} x="11" y="2.6" width="2" height="4.6" rx="1" />
      <circle {...A} cx="12" cy="2.8" r="1.8" />
      <circle {...B} cx="8.8" cy="13" r="1.6" />
      <circle {...B} cx="15.2" cy="13" r="1.6" />
      <path {...BS} d="M9.8 16.9h4.4" />
    </>
  ),
  "graphic-design-branding": (
    <>
      <path {...A} d="M12 1.8 19.4 9l-2.2 9.4H6.8L4.6 9z" />
      <rect {...A} x="6.4" y="19.4" width="11.2" height="3" rx="1.2" />
      <path {...BS} d="M12 2.4v8.2" />
      <circle {...B} cx="12" cy="11.8" r="1.9" />
    </>
  ),
  "photography-videography": (
    <>
      <path {...A} d="M8.2 4.6c.3-.7 1-1.1 1.7-1.1h4.2c.7 0 1.4.4 1.7 1.1l.6 1.4h2.6A3 3 0 0 1 22 9v8.5a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3h2.6z" />
      <circle {...BS} cx="12" cy="13" r="4" />
      <circle {...B} cx="12" cy="13" r="1.5" />
      <circle {...B} cx="18.4" cy="9.4" r=".9" />
    </>
  ),
  "ai-video-creative-content": (
    <>
      <rect {...A} x="2" y="5" width="20" height="15.5" rx="4" />
      <path {...B} d="M10 9.4v6.6c0 .5.6.8 1 .5l5-3.3c.4-.3.4-.8 0-1.1l-5-3.3c-.4-.2-1 .1-1 .6z" />
      <path {...A} d="M19 .8l.75 1.95 1.95.75-1.95.75L19 6.2l-.75-1.95-1.95-.75 1.95-.75z" />
    </>
  ),
  "analytics-reporting-lead-generation": (
    <>
      <rect {...A} x="2" y="3" width="20" height="18" rx="4.5" />
      <path {...BS} d="m5.6 15.6 3.8-4.2 3.2 2.6 5.8-6" />
      <circle {...B} cx="18.4" cy="8" r="1.4" />
      <path {...BS} d="M5.6 18h12.8" />
    </>
  ),
};

/** Short, scannable tag shown under each menu item (instead of a full sentence). */
export const MENU_TAGS: Record<string, string> = {
  "digital-marketing-strategy": "90-day growth plan",
  "social-media-management": "Reels · Posts · Community",
  "seo-google-business-profile": "Rank on Google & Maps",
  "meta-google-ads": "Leads, not likes",
  "web-app-development": "HR · Real estate · POS",
  "website-design-development": "From AED 799",
  "software-development": "Built for your process",
  "ai-agents-automation": "Replies in seconds",
  "graphic-design-branding": "Logo · Identity · Print",
  "photography-videography": "Real shoots in Dubai",
  "ai-video-creative-content": "Reels made with AI",
  "analytics-reporting-lead-generation": "Track every lead",
};

export const AI_SLUGS = new Set(["ai-agents-automation", "ai-video-creative-content"]);

export function MenuIcon({ slug, className = "h-6 w-6" }: { slug: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      {ICONS[slug]}
    </svg>
  );
}

/** One shared gradient definition; render once per menu. */
export function MenuIconDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden focusable="false">
      <defs>
        <linearGradient id="a1-mi-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF7A5C" />
          <stop offset=".5" stopColor="#F04651" />
          <stop offset="1" stopColor="#EC2563" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Shorter names for the menu only, so every item fits on one line. */
export const MENU_TITLES: Record<string, string> = {
  "web-app-development": "Web Apps & Systems",
  "website-design-development": "Website Design",
  "seo-google-business-profile": "SEO & Google Profile",
  "ai-video-creative-content": "AI Video & Content",
  "analytics-reporting-lead-generation": "Analytics & Leads",
  "photography-videography": "Photo & Video",
};
