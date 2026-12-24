import Image from "next/image";
import Link from "next/link";
import { categoryName, formatDate, readMinutes, type Article } from "@/lib/blog";

/** One article in the blog list: text first, small image on the right, hairline divider. */
export function ArticleRow({ article }: { article: Article }) {
  return (
    <article className="group relative grid grid-cols-[1fr_6.5rem] items-start gap-x-5 gap-y-3 border-b border-a1-ink/10 py-7 sm:grid-cols-[1fr_12rem] sm:gap-x-8 sm:py-9">
      <div className="min-w-0">
        <p className="text-[0.82rem] font-semibold text-a1-pink">{categoryName(article.category)}</p>
        <h3 className="mt-2 text-[1.2rem] font-bold leading-[1.22] sm:text-[1.55rem]">
          <Link href={`/blog/${article.slug}`} className="after:absolute after:inset-0 group-hover:text-a1-pink">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2.5 hidden text-[1rem] leading-relaxed text-a1-stone sm:line-clamp-2 sm:block">{article.description}</p>
        <p className="mt-3 text-[0.82rem] text-a1-stone">
          {formatDate(article.date)} · {readMinutes(article)} min read
        </p>
      </div>
      <div className="relative aspect-square overflow-hidden rounded-lg bg-a1-ink sm:aspect-[4/3]">
        <Image src={article.image} alt={article.imageAlt} fill sizes="(min-width: 640px) 192px, 104px" className="object-cover transition duration-500 group-hover:scale-[1.04]" />
      </div>
    </article>
  );
}
