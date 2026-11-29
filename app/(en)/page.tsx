import type { Metadata } from "next";
import { pageAlternates } from "@/lib/i18n";
import { AuditTeaser } from "@/components/AuditTeaser";
import { BlogTeaser } from "@/components/BlogTeaser";
import { LensCta } from "@/components/LensCta";
import { Hero } from "@/components/Hero";
import { Launches } from "@/components/Launches";
import { Industries } from "@/components/Industries";
import { Marquee } from "@/components/Marquee";
import { Packages } from "@/components/Packages";
import { Process } from "@/components/Process";
import { ReviewCta } from "@/components/ReviewCta";
import { Services } from "@/components/Services";
import { Statement } from "@/components/Statement";
import { WebsitePlansTeaser } from "@/components/WebsitePlans";
import { Works } from "@/components/Works";

export const metadata: Metadata = { alternates: pageAlternates("") };

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Services />
      <Launches />
      <WebsitePlansTeaser />
      <Statement />
      <Works />
      <Industries />
      <Packages />
      <Process />
      <AuditTeaser />
      <BlogTeaser />
      <ReviewCta />
      <LensCta />
    </>
  );
}
