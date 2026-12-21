import { GlowCursorLazy } from "@/components/GlowCursorLazy";
import type { Metadata } from "next";
import { AiDigital } from "@/components/ai/AiDigital";
import { JsonLd, breadcrumbJsonLd } from "@/components/JsonLd";
import { AI_DIGITAL_EN } from "@/lib/ai-digital";
import { pageAlternates } from "@/lib/i18n";
import { SERVICES, SITE, serviceHref } from "@/lib/site";

const TITLE = "AI Digital Transformation Agency in Dubai";
const DESC = "AI video, AI agents, business automation, AI-driven ads and SEO for the AI era. A1 Rank puts AI to work for UAE businesses, guided by people.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: pageAlternates("/ai-digital"),
  openGraph: { title: TITLE, description: DESC, url: "/ai-digital" },
  twitter: { title: TITLE, description: DESC },
};

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI digital transformation",
  serviceType: "AI marketing, AI agents and business automation",
  description: DESC,
  areaServed: { "@type": "Country", name: "United Arab Emirates" },
  provider: { "@id": `${SITE.url}/#organization` },
  url: `${SITE.url}/ai-digital`,
};

export default function AiDigitalPage() {
  const hrefs = Object.fromEntries(SERVICES.map((s) => [s.slug, serviceHref(s)]));
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "AI Digital", path: "/ai-digital" }])} />
      <JsonLd data={service} />
      <div data-glow>
        <AiDigital copy={AI_DIGITAL_EN} whatsappUrl={SITE.whatsappUrl} serviceHrefs={hrefs} />
      </div>
      <GlowCursorLazy />
    </>
  );
}
