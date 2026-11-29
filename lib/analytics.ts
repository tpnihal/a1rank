// Conversion tracking. Every event goes to GA4. When NEXT_PUBLIC_GADS_ID (AW-XXXXXXXXXX) and the
// matching label env var are set, the same event is also sent to Google Ads as a conversion.
// Nothing here needs a code change to switch on Google Ads: set the env vars and rebuild.
export type TrackEvent = "generate_lead" | "click_whatsapp" | "click_phone" | "click_email";

const GADS_ID = process.env.NEXT_PUBLIC_GADS_ID || "";
const LABELS: Record<TrackEvent, string | undefined> = {
  generate_lead: process.env.NEXT_PUBLIC_GADS_LABEL_LEAD,
  click_whatsapp: process.env.NEXT_PUBLIC_GADS_LABEL_WHATSAPP,
  click_phone: process.env.NEXT_PUBLIC_GADS_LABEL_PHONE,
  click_email: process.env.NEXT_PUBLIC_GADS_LABEL_EMAIL,
};

export function track(event: TrackEvent, params: Record<string, string> = {}) {
  try {
    const w = window as unknown as { gtag?: (...a: unknown[]) => void };
    if (!w.gtag) return;
    const page = { page_path: window.location.pathname, language: window.location.pathname.startsWith("/ar") ? "ar" : "en" };
    w.gtag("event", event, { ...page, ...params });
    const label = LABELS[event];
    if (/^AW-\d+$/.test(GADS_ID) && label) w.gtag("event", "conversion", { send_to: `${GADS_ID}/${label}` });
  } catch {
    /* tracking must never break the page */
  }
}
