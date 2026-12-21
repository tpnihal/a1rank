import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArticleRow } from "@/components/ArticleRow";
import { BlogHeader } from "@/components/BlogHeader";
import { BlogSidebar } from "@/components/BlogSidebar";
import { BlogCategories } from "@/components/BlogCategories";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd, breadcrumbJsonLd } from "@/components/JsonLd";
import { ARTICLES, categoryName, formatDate, readMinutes } from "@/lib/blog";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog: Digital Marketing Advice for UAE Businesses",
  description: "Practical articles on digital marketing, social media, websites, SEO and GEO, AI automation, business growth and branding from the A1 Rank team in Dubai.",
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", url: "/blog", title: "A1 Rank Blog", description: "Practical marketing advice for UAE businesses.", images: ["/opengraph-image"] },
};

export default function BlogPage() {
  const [latest, ...rest] = ARTICLES;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Blog", path: "/blog" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "A1 Rank Blog",
          url: `${SITE.url}/blog`,
          publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
        }}
      />
      <BlogHeader
        eyebrow="The A1 Rank blog"
        title="Marketing advice that works in the UAE."
        lede="Written by the team that plans the campaigns, builds the websites and sets up the automations."
      />
      <section className="bg-white pb-16 text-a1-ink md:pb-24">
        <div className="wrap">
          <BlogCategories />
          <h2 className="sr-only">Latest articles</h2>
          <article className="group relative mt-10 grid items-center gap-6 md:mt-12 md:grid-cols-[1.2fr_1fr] md:gap-12">
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-a1-ink">
              <Image src={latest.image} alt={latest.imageAlt} fill priority sizes="(min-width: 768px) 56vw, 100vw" className="object-cover" />
            </div>
            <div>
              <p className="text-[0.88rem] font-semibold text-a1-pink">
                Latest · {categoryName(latest.category)}
              </p>
              <h3 className="mt-3 text-[clamp(1.7rem,3.2vw,2.7rem)] font-extrabold leading-[1.1] tracking-tight">
                <Link href={`/blog/${latest.slug}`} className="after:absolute after:inset-0 group-hover:text-a1-pink">
                  {latest.title}
                </Link>
              </h3>
              <p className="mt-4 text-[1.05rem] leading-relaxed text-a1-stone">{latest.description}</p>
              <p className="mt-4 text-[0.85rem] text-a1-stone">
                {formatDate(latest.date)} · {readMinutes(latest)} min read
              </p>
            </div>
          </article>
          <div className="mt-12 grid gap-x-16 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_19rem]">
            <div className="border-t border-a1-ink/10">
              <h2 className="sr-only">More articles</h2>
              {rest.map((a) => (
                <ArticleRow key={a.slug} article={a} />
              ))}
            </div>
            <BlogSidebar />
          </div>
        </div>
      </section>
      <CtaBand title="Want this done for you?" text="Tell us your goal and we will turn the advice into a plan for your business." />
    </>
  );
}
