import Link from "next/link";
import { BLOG_CATEGORIES } from "@/lib/site";

/** Plain text tabs with an underline for the active topic. */
export function BlogCategories({ active }: { active?: string }) {
  const tab = (on: boolean) =>
    `shrink-0 whitespace-nowrap border-b-2 pb-3 text-[0.95rem] font-semibold transition ${on ? "border-a1-pink text-a1-ink" : "border-transparent text-a1-stone hover:text-a1-ink"}`;
  return (
    <nav aria-label="Blog categories" className="-mx-5 overflow-x-auto border-b border-a1-ink/10 px-5 [scrollbar-width:none] lg:mx-0 lg:px-0">
      <div className="flex gap-6 lg:gap-8">
        <Link href="/blog" aria-current={!active ? "page" : undefined} className={tab(!active)}>
          All
        </Link>
        {BLOG_CATEGORIES.map((c) => (
          <Link key={c.slug} href={`/blog/category/${c.slug}`} aria-current={active === c.slug ? "page" : undefined} className={tab(active === c.slug)}>
            {c.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}
