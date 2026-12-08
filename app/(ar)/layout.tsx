import type { Metadata, Viewport } from "next";
import { Analytics } from "@/components/Analytics";
import { ArFooter } from "@/components/ar/ArFooter";
import { ArHeader } from "@/components/ar/ArHeader";
import { ContentGuardLazy } from "@/components/ContentGuardLazy";
import { PackagesDock } from "@/components/PackagesDock";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { arabic, body, display, mono } from "@/lib/fonts";
import { SITE } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "A1 Rank | وكالة تسويق رقمي في دبي", template: "%s | A1 Rank" },
  applicationName: SITE.name,
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || "OyP9NkFKUoCzAm0M2Os-SD1h6f9N0UKBVRXjR-aVa6A" },
  openGraph: { type: "website", siteName: SITE.name, locale: "ar_AE", alternateLocale: ["en_AE"] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0C0A0B", colorScheme: "dark" };

const organisation = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  alternateName: "إيه وان رانك",
  url: `${SITE.url}/ar`,
  email: SITE.email,
  inLanguage: "ar",
  logo: `${SITE.url}/logo-mark.svg`,
  address: { "@type": "PostalAddress", addressLocality: "دبي", addressCountry: "AE" },
  areaServed: "AE",
  sameAs: [SITE.instagramUrl],
};

export default function ArabicRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${display.variable} ${body.variable} ${mono.variable} ${arabic.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-bold focus:text-a1-ink">
          انتقل إلى المحتوى
        </a>
        <ArHeader />
        <main id="main">{children}</main>
        <ArFooter />
        <PackagesDock lang="ar" />
        <WhatsAppButton lang="ar" />
        <ContentGuardLazy />
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }} />
      </body>
    </html>
  );
}
