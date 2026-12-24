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
        <header className="grain relative isolate overflow-hidden bg-a1-ink pb-28 pt-36 md:pb-44 md:pt-48">
          <div className="absolute -right-48 -top-48 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(236,37,99,0.28),transparent_68%)]" aria-hidden />
          <div className="absolute -bottom-64 -left-40 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(239,82,69,0.16),transparent_68%)]" aria-hidden />
          <div className="wrap relative">
            <nav aria-label="Breadcrumb">
              <ol className="eyebrow flex flex-wrap items-center gap-x-2 gap-y-1 !text-[0.66rem] text-a1-stone">
                <li>
                  <Link href="/" className="hover:text-white">
                    Home
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <span aria-hidden>/</span>
                  <Link href="/blog" className="hover:text-white">
                    Blog
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <span aria-hidden>/</span>
                  <Link href={`/blog/category/${a.category}`} className="hover:text-white">
                    {category}
                  </Link>
                </li>
              </ol>
            </nav>
            <Link href={`/blog/category/${a.category}`} className="eyebrow mt-7 inline-flex rounded-full bg-a1-gradient px-3.5 py-1.5 !text-[0.64rem] font-bold text-white">
              {category}
            </Link>
            <h1 className="mt-5 max-w-[62rem] text-[clamp(2.1rem,4.6vw,4rem)] font-extrabold leading-[1.04]">{a.title}</h1>
            <p className="mt-5 max-w-[46rem] text-[1.12rem] leading-relaxed text-a1-ash">{a.description}</p>
            <div className="mt-8 flex items-center gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/[0.07] ring-1 ring-inset ring-white/15">
                <LogoMark className="h-5 w-auto" />
              </span>
              <div>
                <p className="text-[0.95rem] font-bold text-white">{SITE.name} Team</p>
                <p className="eyebrow mt-0.5 !text-[0.64rem] text-a1-stone">
                  <time dateTime={a.date}>{formatDate(a.date)}</time> · {minutes} min read
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="bg-white text-a1-ink">
          <div className="wrap">
            <div className="relative -mt-16 aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-a1-ink shadow-[0_30px_80px_-30px_rgba(12,10,11,0.55)] sm:aspect-[2/1] md:-mt-28 md:rounded-[2rem] lg:aspect-[21/9]">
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
                      <span className="grad-text shrink-0 font-mono text-[0.85rem] font-bold tracking-wider">{String(i + 1).padStart(2, "0")}</span>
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
                            <span className="mt-[0.35rem] flex h-5 w-5 items-center justify-center rounded-full bg-a1-gradient text-white">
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

                <div className="relative mt-14 overflow-hidden rounded-[1.75rem] bg-a1-ink p-7 text-white md:p-9">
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
                <div className="grain relative isolate overflow-hidden rounded-[1.75rem] bg-a1-ink p-7 text-white">
                  <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(236,37,99,0.5),transparent_68%)]" aria-hidden />
                  <div className="relative">
                    <p className="eyebrow !text-[0.64rem] text-a1-coral">Free website audit</p>
                    <p className="mt-3 font-display text-[1.55rem] font-extrabold leading-[1.12]">
                      Is your website <span className="grad-text">losing customers?</span>
                    </p>
                    <p className="mt-3 text-[0.94rem] leading-relaxed text-a1-ash">Get a free report on speed, SEO and mobile experience in about a minute.</p>
                    <Link href="/website-audit" className="btn-primary mt-6 w-full">
                      Run free audit <ArrowRight />
                    </Link>
                    <Link href="/contact" className="btn-ghost mt-3 w-full">
                      Get a Quote
                    </Link>
                    <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-5 flex items-center justify-center gap-2 text-[0.9rem] font-semibold text-a1-ash hover:text-white">
                      <svg viewBox="0 0 32 32" className="h-4 w-4 text-[#25D366]" fill="currentColor" aria-hidden>
                        <path d="M16.04 3C8.84 3 3 8.83 3 16.02c0 2.3.6 4.54 1.75 6.52L3 29l6.64-1.74a13 13 0 0 0 6.4 1.64h.01c7.19 0 13.03-5.84 13.03-13.03C29.08 8.84 23.23 3 16.04 3Zm0 23.7h-.01a10.8 10.8 0 0 1-5.5-1.51l-.4-.23-3.94 1.03 1.05-3.84-.26-.4a10.7 10.7 0 0 1-1.65-5.73c0-5.94 4.84-10.77 10.8-10.77 5.95 0 10.78 4.83 10.78 10.78 0 5.94-4.84 10.67-10.87 10.67Z" />
                      </svg>
                      Chat on WhatsApp
                    </a>
                  </div>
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
