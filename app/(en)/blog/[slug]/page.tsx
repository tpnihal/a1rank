import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ArticleCard } from "@/components/ArticleCard";
import { ArticleToc, ShareButtons } from "@/components/ArticleTools";
import { Faq, faqJsonLd } from "@/components/Faq";
import { ArrowRight, ArrowUpRight, Check } from "@/components/Icons";
import { JsonLd, breadcrumbJsonLd } from "@/components/JsonLd";
import { LogoMark } from "@/components/Logo";
import { ARTICLES, articleBySlug, articlesIn, categoryName, formatDate, readMinutes, relatedTo, sectionId } from "@/lib/blog";
import { BLOG_CATEGORIES, SITE } from "@/lib/site";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const a = articleBySlug(params.slug);
  if (!a) return {};
  const path = `/blog/${a.slug}`;
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: a.title,
      description: a.description,
      publishedTime: a.date,
      section: categoryName(a.category),
      authors: [SITE.name],
      images: [{ url: a.image, width: 1200, height: 800, alt: a.imageAlt }],
    },
    twitter: { card: "summary_large_image", title: a.title, description: a.description, images: [a.image] },
  };
}

/** Renders [label](/path) as an internal link. */
function rich(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? (
      <Link key={i} href={m[2]} className="font-semibold text-a1-ink underline decoration-a1-pink decoration-2 underline-offset-4 hover:text-a1-pink">
        {m[1]}
      </Link>
    ) : (
      part
    );
  });
}

export default function ArticlePage({ params }: Props) {
  const a = articleBySlug(params.slug);
  if (!a) notFound();
  const category = categoryName(a.category);
  const related = relatedTo(a);
  const url = `${SITE.url}/blog/${a.slug}`;
  const minutes = readMinutes(a);
  const toc = a.sections.map((x) => ({ id: sectionId(x.heading), label: x.heading }));
  const skip = new Set([a.slug, ...related.map((r) => r.slug)]);
  const latest = ARTICLES.filter((x) => !skip.has(x.slug)).slice(0, 4);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Blog", path: "/blog" },
          { name: category, path: `/blog/category/${a.category}` },
          { name: a.title, path: `/blog/${a.slug}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          description: a.description,
          image: [`${SITE.url}${a.image}`],
          datePublished: a.date,
          dateModified: a.updated ?? a.date,
          articleSection: category,
          author: { "@type": "Organization", name: SITE.name, url: SITE.url },
          publisher: { "@type": "Organization", name: SITE.name, url: SITE.url, logo: { "@type": "ImageObject", url: `${SITE.url}/logo-mark.svg` } },
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
        }}
      />
      {a.faqs?.length ? <JsonLd data={faqJsonLd(a.faqs)} /> : null}

      <article>
        <header className="bg-white pb-8 pt-32 text-a1-ink md:pb-12 md:pt-44">
          <div className="wrap">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.85rem] text-a1-stone">
                <li>
                  <Link href="/" className="hover:text-a1-ink">
                    Home
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <span aria-hidden>/</span>
                  <Link href="/blog" className="hover:text-a1-ink">
                    Blog
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <span aria-hidden>/</span>
                  <Link href={`/blog/category/${a.category}`} className="hover:text-a1-ink">
                    {category}
                  </Link>
                </li>
              </ol>
            </nav>
            <h1 className="mt-6 max-w-[22ch] text-[clamp(2.2rem,5vw,4.2rem)] font-extrabold leading-[1.04] tracking-tight">{a.title}</h1>
            <p className="mt-5 max-w-[46rem] text-[1.12rem] leading-relaxed text-a1-stone md:text-[1.2rem]">{a.description}</p>
            <p className="mt-6 text-[0.92rem] text-a1-stone">
              <span className="font-bold text-a1-ink">{SITE.name} Team</span> · <time dateTime={a.date}>{formatDate(a.date)}</time> · {minutes} min read
            </p>
          </div>
        </header>

        <div className="bg-white text-a1-ink">
          <div className="wrap">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-a1-ink sm:aspect-[2/1] lg:aspect-[21/9]">
              <Image src={a.image} alt={a.imageAlt} fill priority sizes="(min-width: 1400px) 1320px, 100vw" className="object-cover" />
            </div>
          </div>

          <div className="wrap grid gap-x-12 gap-y-14 pb-16 pt-10 md:pb-24 md:pt-16 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[13.5rem_minmax(0,1fr)_21rem] xl:gap-x-14">
            {/* Left rail: contents and share (wide screens) */}
            <aside className="hidden xl:block">
              <div className="sticky top-32">
                <p className="eyebrow !text-[0.66rem] text-a1-pink">In this article</p>
                <nav aria-label="Table of contents" className="mt-4">
                  <ArticleToc items={toc} />
                </nav>
                <p className="eyebrow mt-9 !text-[0.66rem] text-a1-stone">Share</p>
                <div className="mt-3">
                  <ShareButtons url={url} title={a.title} />
                </div>
              </div>
            </aside>

            <div className="min-w-0">
              <div className="mx-auto max-w-[44rem] text-[1.08rem] leading-[1.8] text-[#3b3336] xl:mx-0">
                <details className="group mb-9 rounded-2xl border border-a1-ink/10 xl:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-[1rem] font-bold text-a1-ink [&::-webkit-details-marker]:hidden">
                    <span>
                      In this article <span className="ml-1 font-mono text-[0.72rem] font-normal text-a1-stone">{toc.length} sections</span>
                    </span>
                    <ArrowRight className="h-4 w-4 rotate-90 text-a1-pink transition-transform group-open:-rotate-90" />
                  </summary>
                  <ol className="border-t border-a1-ink/10 px-5 py-3 text-[0.95rem] font-semibold leading-snug">
                    {toc.map((x, i) => (
                      <li key={x.id}>
                        <a href={`#${x.id}`} className="grid grid-cols-[1.9rem_1fr] py-2 text-a1-stone hover:text-a1-ink">
                          <span className="font-mono text-[0.7rem] leading-[1.9] text-a1-pink">{String(i + 1).padStart(2, "0")}</span>
                          {x.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </details>

                <p className="font-display text-[1.3rem] font-medium leading-[1.5] text-a1-ink md:text-[1.42rem]">{rich(a.intro)}</p>
                {a.sections.map((x, i) => (
                  <section key={x.heading} id={sectionId(x.heading)} className="scroll-mt-32">
                    <h2 className="mt-12 flex items-baseline gap-3.5 text-[1.6rem] font-extrabold leading-[1.15] text-a1-ink md:mt-14 md:text-[1.9rem]">
                      <span className="shrink-0 font-mono text-[0.85rem] font-bold tracking-wider text-a1-pink">{String(i + 1).padStart(2, "0")}</span>
                      {x.heading}
                    </h2>
                    {x.paragraphs.map((p, j) => (
                      <p key={j} className="mt-5">
                        {rich(p)}
                      </p>
                    ))}
                    {x.bullets ? (
                      <ul className="mt-6 divide-y divide-a1-ink/10 border-y border-a1-ink/10">
                        {x.bullets.map((b) => (
                          <li key={b} className="grid grid-cols-[1.6rem_1fr] items-start gap-3 py-3.5">
                            <span className="mt-[0.35rem] flex h-5 w-5 items-center justify-center rounded-full bg-a1-pink text-white">
                              <Check className="h-3 w-3" />
                            </span>
                            <span>{rich(b)}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                ))}

                {a.faqs?.length ? (
                  <section id="faq" className="scroll-mt-32">
                    <h2 className="mb-4 mt-12 text-[1.6rem] font-extrabold leading-[1.15] text-a1-ink md:mt-14 md:text-[1.9rem]">Frequently asked questions</h2>
                    <Faq items={a.faqs} />
                  </section>
                ) : null}

                <div className="relative mt-14 overflow-hidden rounded-xl bg-a1-ink p-7 text-white md:p-9">
                  <div className="absolute inset-y-0 left-0 w-1.5 bg-a1-gradient" aria-hidden />
                  <p className="eyebrow !text-[0.66rem] text-a1-coral">Key takeaway</p>
                  <p className="mt-3 font-display text-[1.25rem] font-bold leading-[1.35] md:text-[1.4rem]">{a.takeaway}</p>
                  <Link href={a.next.href} className="btn-primary mt-6">
                    {a.next.label} <ArrowRight />
                  </Link>
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-a1-ink/10 py-5">
                  <p className="font-display text-[1rem] font-bold text-a1-ink">Found this useful? Share it</p>
                  <ShareButtons url={url} title={a.title} />
                </div>

                <div className="mt-10 grid gap-5 sm:grid-cols-[4rem_1fr]">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-a1-ink">
                    <LogoMark className="h-7 w-auto" />
                  </span>
                  <div>
                    <p className="eyebrow !text-[0.64rem] text-a1-stone">Written by</p>
                    <p className="mt-1 font-display text-[1.25rem] font-extrabold leading-tight text-a1-ink">{SITE.name} Team</p>
                    <p className="mt-2 text-[0.98rem] leading-relaxed text-a1-stone">
                      {SITE.name} is a digital marketing agency in {SITE.location}. We build websites, run social media, SEO and ads, and set up AI automation for growing businesses.
                    </p>
                    <div className="mt-3.5 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] font-bold text-a1-ink">
                      <Link href="/about" className="inline-flex items-center gap-1.5 hover:text-a1-pink">
                        About us <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-a1-pink">
                        {SITE.instagram} <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="mx-auto w-full max-w-[44rem] lg:max-w-none">
              <div className="grid gap-12 sm:grid-cols-2 lg:block lg:space-y-11">
                <section>
                  <h2 className="eyebrow border-b border-a1-ink/10 pb-3.5 !text-[0.68rem] text-a1-ink">Latest articles</h2>
                  <ul>
                    {latest.map((r) => (
                      <li key={r.slug} className="group relative grid grid-cols-[5.25rem_1fr] items-center gap-4 border-b border-a1-ink/10 py-4">
                        <div className="relative aspect-square overflow-hidden rounded-xl bg-a1-ink">
                          <Image src={r.image} alt="" fill sizes="84px" className="object-cover transition duration-500 group-hover:scale-110" />
                        </div>
                        <div>
                          <p className="eyebrow !text-[0.58rem] text-a1-pink">{categoryName(r.category)}</p>
                          <h3 className="mt-1 font-display text-[0.98rem] font-bold leading-[1.25]">
                            <Link href={`/blog/${r.slug}`} className="after:absolute after:inset-0 group-hover:text-a1-pink">
                              {r.title}
                            </Link>
                          </h3>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h2 className="eyebrow border-b border-a1-ink/10 pb-3.5 !text-[0.68rem] text-a1-ink">Categories</h2>
                  <ul>
                    {BLOG_CATEGORIES.map((c) => {
                      const on = c.slug === a.category;
                      return (
                        <li key={c.slug} className="border-b border-a1-ink/10">
                          <Link href={`/blog/category/${c.slug}`} className={`group flex items-center justify-between gap-3 py-3 text-[0.95rem] font-semibold transition-colors hover:text-a1-pink ${on ? "text-a1-pink" : "text-a1-ink"}`}>
                            <span className="flex items-center gap-2.5">
                              <span className={`h-1.5 w-1.5 rounded-full bg-a1-gradient transition-opacity ${on ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} aria-hidden />
                              {c.name}
                            </span>
                            <span className="font-mono text-[0.72rem] font-normal text-a1-stone">{String(articlesIn(c.slug).length).padStart(2, "0")}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              </div>

              <div className="mt-12 lg:sticky lg:top-32 lg:mt-11">
                <div className="rounded-xl border border-a1-ink/10 p-6">
                  <p className="text-[1.2rem] font-bold leading-snug text-a1-ink">Is your website losing customers?</p>
                  <p className="mt-2 text-[0.94rem] leading-relaxed text-a1-stone">Get a free report on speed, SEO and mobile experience in about a minute.</p>
                  <Link href="/website-audit" className="mt-5 inline-flex items-center gap-2 rounded-full bg-a1-pink px-5 py-2.5 text-[0.92rem] font-bold text-white hover:opacity-90">
                    Run free audit <ArrowRight className="h-4 w-4" />
                  </Link>
                  <p className="mt-4 text-[0.85rem] text-a1-stone">
                    Or{" "}
                    <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-a1-ink underline underline-offset-4 hover:text-a1-pink">
                      chat on WhatsApp
                    </a>
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <section className="border-t border-a1-ink/10 bg-white py-14 text-a1-ink md:py-20">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-a1-pink">Keep reading</p>
              <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-[1.05]">Related articles</h2>
            </div>
            <Link href="/blog" className="inline-flex items-center gap-2 font-bold hover:text-a1-pink">
              All articles <ArrowRight />
            </Link>
          </div>
          <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <ArticleCard article={r} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
