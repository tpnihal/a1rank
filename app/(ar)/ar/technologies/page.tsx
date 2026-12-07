import type { Metadata } from "next";
import { TechPage } from "@/components/TechPage";
import { arAlternates } from "@/lib/i18n";

const TITLE = "التقنيات التي نبني بها | Next.js وReact وPHP وMySQL";
const DESC = "التقنيات خلف مواقع وتطبيقات A1 Rank في دبي: Next.js وReact وNode.js وPHP وLaravel وMySQL وWordPress وShopify وأدوات الذكاء الاصطناعي.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: arAlternates("/technologies"),
  openGraph: { title: TITLE, description: DESC, url: "/ar/technologies", locale: "ar_AE", images: ["/opengraph-image"] },
  twitter: { title: TITLE, description: DESC, images: ["/opengraph-image"] },
};

export default function ArabicTechnologies() {
  return <TechPage locale="ar" />;
}
