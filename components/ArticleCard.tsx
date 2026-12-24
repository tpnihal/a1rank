import Image from "next/image";
import Link from "next/link";
import { categoryName, formatDate, readMinutes, type Article } from "@/lib/blog";

/** Plain editorial card: image, small category line, title, short excerpt. */
export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-a1-ink">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <p className="text-[0.82rem] font-semibold text-a1-pink">{categoryName(article.category)}</p>
        <h3 className="mt-2 text-[1.3rem] font-bold leading-[1.2]">
          <Link href={`/blog/${article.slug}`} className="after:absolute after:inset-0 group-hover:text-a1-pink">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2.5 line-clamp-3 text-[0.96rem] leading-relaxed text-a1-stone">{article.description}</p>
        <p className="mt-3 text-[0.82rem] text-a1-stone">
          {formatDate(article.date)} · {readMinutes(article)} min read
        </p>
      </div>
    </article>
  );
}
