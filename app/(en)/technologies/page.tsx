import type { Metadata } from "next";
import { JsonLd, breadcrumbJsonLd } from "@/components/JsonLd";
import { TechPage } from "@/components/TechPage";
import { pageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Technologies We Build With | Next.js, React, PHP, MySQL",
  description:
    "The tech stack behind A1 Rank websites and web apps in Dubai: Next.js, React, TypeScript, Node.js, PHP, Laravel, MySQL, WordPress, Shopify, n8n and AI tools.",
  alternates: pageAlternates("/technologies"),
};

export default function TechnologiesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Tech Stack", path: "/technologies" }])} />
      <TechPage locale="en" />
    </>
  );
}
