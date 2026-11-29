import Link from "next/link";
import { SITE } from "@/lib/site";
import { InstagramIcon } from "../Icons";
import { Logo } from "../Logo";

const link = "transition-colors hover:text-white";

export function ArFooter() {
  return (
    <footer className="bg-black text-a1-ash">
      <div className="wrap grid gap-10 pb-10 pt-16 md:grid-cols-[1.3fr_1fr_1fr] md:pt-20">
        <div>
          <Link href="/ar" aria-label="A1 Rank | الرئيسية" className="keep-ls inline-block text-white" dir="ltr">
            <Logo />
          </Link>
          <p className="mt-5 max-w-[24rem] leading-loose">تسويق رقمي ومواقع وأتمتة بالذكاء الاصطناعي للعلامات التي تريد أن تنمو بذكاء وتتصدّر النتائج.</p>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`A1 Rank على إنستغرام (${SITE.instagram})`}
            className="mt-6 grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition hover:border-transparent hover:bg-a1-gradient"
          >
            <InstagramIcon className="h-[1.1rem] w-[1.1rem]" />
          </a>
        </div>
        <nav aria-label="روابط التذييل">
          <p className="text-[0.82rem] font-bold text-a1-stone">الصفحات</p>
          <ul className="mt-5 space-y-3">
            <li><Link href="/ar" className={link}>الرئيسية</Link></li>
            <li><Link href="/ar/services" className={link}>الخدمات</Link></li>
            <li><Link href="/ar/contact" className={link}>تواصل معنا</Link></li>
            <li><Link href="/website-plans" hrefLang="en" lang="en" className={link}>Website Plans (English)</Link></li>
            <li><Link href="/website-audit" hrefLang="en" lang="en" className={link}>Free Website Audit (English)</Link></li>
          </ul>
        </nav>
        <div>
          <p className="text-[0.82rem] font-bold text-a1-stone">تواصل</p>
          <ul className="mt-5 space-y-3">
            <li><a href={`mailto:${SITE.email}`} dir="ltr" className={`${link} inline-block break-all`}>{SITE.email}</a></li>
            <li><a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" dir="ltr" className={`${link} inline-block`}>WhatsApp {SITE.whatsapp}</a></li>
            <li><a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" dir="ltr" className={`${link} inline-block`}>{SITE.instagram}</a></li>
            <li className="text-a1-stone">دبي، الإمارات العربية المتحدة</li>
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-white/10 py-8 text-[0.82rem] text-a1-stone">
        <p>© {new Date().getFullYear()} A1 Rank. جميع الحقوق محفوظة.</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li><Link href="/privacy-policy" hrefLang="en" lang="en" className={link}>Privacy Policy</Link></li>
          <li><Link href="/terms" hrefLang="en" lang="en" className={link}>Terms of Use</Link></li>
        </ul>
      </div>
    </footer>
  );
}
