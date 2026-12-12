import { Faq, faqJsonLd } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import type { Metadata } from "next";
import { pageAlternates } from "@/lib/i18n";
import { AuditTeaser } from "@/components/AuditTeaser";
import { BlogTeaser } from "@/components/BlogTeaser";
import { LensCta } from "@/components/LensCta";
import { Hero } from "@/components/Hero";
import { Launches } from "@/components/Launches";
import { EcommerceShowcase } from "@/components/EcommerceShowcase";
import { CircleReveal } from "@/components/CircleReveal";
import { ClientPortfolio } from "@/components/ClientPortfolio";
import { Industries } from "@/components/Industries";
import { TrustedBy } from "@/components/TrustedBy";
import { Marquee } from "@/components/Marquee";
import { Packages } from "@/components/Packages";
import { Process } from "@/components/Process";
import { ReviewCta } from "@/components/ReviewCta";
import { Services } from "@/components/Services";
import { Statement } from "@/components/Statement";
import { WebsitePlansTeaser } from "@/components/WebsitePlans";
import { TechStack } from "@/components/TechStack";
import { GlowCursorLazy } from "@/components/GlowCursorLazy";

const HOME_FAQ = [
  { q: "What does A1 Rank do?", a: "A1 Rank is a Dubai digital marketing agency. We run social media, SEO, Meta and Google Ads, build websites and web apps, produce photo, video and AI content, and set up AI automation for businesses across the UAE." },
  { q: "How much does a website cost in Dubai with A1 Rank?", a: "Website plans start from AED 799 for a landing page and AED 1,499 for a 5 to 10 page business website. Complete SEO setup is included with Launch, Business, Signature and SEO Pro. Online stores are priced on the Website Plans page." },
  { q: "What are the monthly marketing packages?", a: "Monthly packages start from AED 999 (GO) and go up through Pro, Pro Max and Grox, with a 3-month minimum. Each one covers a different mix of content, ads and reporting." },
  { q: "Do you work with businesses outside Dubai?", a: "Yes. We are based in Dubai and work with businesses across the UAE, and we can support remote clients too." },
  { q: "Can I check my website before hiring you?", a: "Yes. Our free website audit gives you real Google PageSpeed scores for performance, SEO and accessibility in about a minute, with no account needed." },
];

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  url: SITE.url,
  inLanguage: "en-AE",
  publisher: { "@id": `${SITE.url}/#organization` },
};
export const metadata: Metadata = { alternates: pageAlternates("") };

export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteJsonLd} />
      <JsonLd data={faqJsonLd(HOME_FAQ)} />
      <Hero />
      <TrustedBy />
      <Marquee />
      <Services />
      <Launches />
      <ClientPortfolio onlyNew />
      <EcommerceShowcase />
      <CircleReveal />
      <WebsitePlansTeaser />
      <TechStack />
      <Statement />
      <Industries />
      <Packages />
      <Process />
      <AuditTeaser />
      <BlogTeaser />
      <section className="bg-white pb-12 pt-4 text-a1-ink md:pb-16 md:pt-6">
        <div className="wrap max-w-[56rem]">
          <p className="eyebrow text-a1-pink">Questions</p>
          <h2 className="mb-8 mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] font-extrabold">Common questions about A1 Rank</h2>
          <Faq items={HOME_FAQ} />
        </div>
      </section>
      <ReviewCta />
      <LensCta />
      <GlowCursorLazy />
    </>
  );
}
