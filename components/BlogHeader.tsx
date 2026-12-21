import type { ReactNode } from "react";

/** Plain white title block for the blog index and category pages. */
export function BlogHeader({ eyebrow, title, lede }: { eyebrow: string; title: ReactNode; lede: string }) {
  return (
    <header className="bg-white pb-10 pt-32 text-a1-ink md:pb-14 md:pt-44">
      <div className="wrap">
        <p className="text-[0.9rem] font-bold text-a1-pink">{eyebrow}</p>
        <h1 className="mt-3 max-w-[20ch] text-[clamp(2.3rem,5.4vw,4.4rem)] font-extrabold leading-[1.02] tracking-tight">{title}</h1>
        <p className="mt-5 max-w-[40rem] text-[1.08rem] leading-relaxed text-a1-stone md:text-[1.18rem]">{lede}</p>
      </div>
    </header>
  );
}
