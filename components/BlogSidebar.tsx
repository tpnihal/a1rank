import Link from "next/link";
import { articlesIn } from "@/lib/blog";
import { BLOG_CATEGORIES, SITE } from "@/lib/site";
import { ArrowRight } from "./Icons";

/** Desktop sidebar for the blog list: topics with counts and one plain call to action. */
export function BlogSidebar({ active }: { active?: string }) {
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-32 space-y-10">
        <section>
          <h2 className="text-[0.82rem] font-bold uppercase tracking-wider text-a1-ink">Topics</h2>
          <ul className="mt-3 border-t border-a1-ink/10">
            {BLOG_CATEGORIES.map((c) => (
              <li key={c.slug} className="border-b border-a1-ink/10">
                <Link href={`/blog/category/${c.slug}`} className={`flex items-center justify-between gap-3 py-3 text-[0.95rem] font-semibold hover:text-a1-pink ${active === c.slug ? "text-a1-pink" : "text-a1-ink"}`}>
                  {c.name}
                  <span className="text-[0.82rem] font-normal text-a1-stone">{articlesIn(c.slug).length}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="rounded-xl border border-a1-ink/10 p-6">
          <p className="text-[1.15rem] font-bold leading-snug text-a1-ink">Is your website losing customers?</p>
          <p className="mt-2 text-[0.94rem] leading-relaxed text-a1-stone">A free report on speed, SEO and mobile experience in about a minute.</p>
          <Link href="/website-audit" className="mt-5 inline-flex items-center gap-2 rounded-full bg-a1-pink px-5 py-2.5 text-[0.92rem] font-bold text-white hover:opacity-90">
            Run free audit <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="mt-4 text-[0.85rem] text-a1-stone">
            Or{" "}
            <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-a1-ink underline underline-offset-4 hover:text-a1-pink">
              chat on WhatsApp
            </a>
          </p>
        </section>
      </div>
    </aside>
  );
}
