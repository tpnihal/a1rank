import Link from "next/link";
import { LangSwitch } from "../LangSwitch";
import { Logo } from "../Logo";

/** Compact Arabic header: logo, language switcher and the main actions. */
export function ArHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4">
      <div className="mx-auto flex h-[60px] max-w-site items-center justify-between gap-3 rounded-full border border-white/15 bg-a1-ink/80 pe-2.5 ps-5 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        <Link href="/ar" aria-label="A1 Rank | الرئيسية" className="keep-ls shrink-0" dir="ltr">
          <Logo />
        </Link>
        <nav aria-label="القائمة الرئيسية" className="flex items-center gap-2">
          <Link href="/ar/services" className="hidden rounded-full px-4 py-2 text-[0.95rem] font-semibold text-a1-ash transition hover:bg-white/10 hover:text-white sm:inline-flex">
            الخدمات
          </Link>
          <Link href="/ar/ai-digital" className="hidden rounded-full px-4 py-2 text-[0.95rem] font-semibold text-a1-ash transition hover:bg-white/10 hover:text-white md:inline-flex">
            الذكاء الاصطناعي
          </Link>
          <LangSwitch />
          <Link href="/ar/contact" className="inline-flex whitespace-nowrap rounded-full bg-a1-gradient px-4 py-2.5 text-[0.88rem] font-bold text-white shadow-glow transition hover:-translate-y-0.5 sm:px-5">
            اطلب عرض سعر
          </Link>
        </nav>
      </div>
    </header>
  );
}
