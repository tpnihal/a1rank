import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleRow } from "@/components/ArticleRow";
import { BlogHeader } from "@/components/BlogHeader";
import { BlogSidebar } from "@/components/BlogSidebar";
import { BlogCategories } from "@/components/BlogCategories";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd, breadcrumbJsonLd } from "@/components/JsonLd";
import { articlesIn, categoryBySlug } from "@/lib/blog";
import { BLOG_CATEGORIES } from "@/lib/site";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const c = categoryBySlug(params.slug);
  if (!c) return {};
  const path = `/blog/category/${c.slug}`;
  return {
    title: `${c.name} Articles`,
    description: `${c.text} Articles from the A1 Rank team in Dubai.`,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, title: `${c.name} | A1 Rank Blog`, description: c.text, images: ["/opengraph-image"] },
  };
}

export default function BlogCategoryPage({ params }: Props) {
  const c = categoryBySlug(params.slug);
  if (!c) notFound();
  const list = articlesIn(c.slug);
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Blog", path: "/blog" }, { name: c.name, path: `/blog/category/${c.slug}` }])} />
      <BlogHeader eyebrow={`${list.length} articles`} title={c.name} lede={c.text} />
      <section className="bg-white pb-16 text-a1-ink md:pb-24">
        <div className="wrap">
          <BlogCategories active={c.slug} />
          <div className="mt-2 grid gap-x-16 lg:grid-cols-[minmax(0,1fr)_19rem]">
            <div>
              <h2 className="sr-only">Articles</h2>
              {list.map((a) => (
                <ArticleRow key={a.slug} article={a} />
              ))}
            </div>
            <BlogSidebar active={c.slug} />
          </div>
        </div>
      </section>
      <CtaBand title="Want this done for you?" text="Tell us your goal and we will turn the advice into a plan for your business." />
    </>
  );
}
