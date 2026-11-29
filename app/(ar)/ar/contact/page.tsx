import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { InstagramIcon } from "@/components/Icons";
import { arAlternates } from "@/lib/i18n";
import { SITE } from "@/lib/site";

const TITLE = "تواصل معنا واطلب عرض سعر";
const DESC = "أرسل استفسارك إلى A1 Rank في دبي حول التسويق الرقمي أو المواقع أو SEO أو الإعلانات أو أتمتة الأعمال بالذكاء الاصطناعي. نرد عليك بخطة واضحة.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: arAlternates("/contact"),
  openGraph: { title: TITLE, description: DESC, url: "/ar/contact", locale: "ar_AE", images: ["/opengraph-image"] },
  twitter: { title: TITLE, description: DESC, images: ["/opengraph-image"] },
};

export default function ArabicContact() {
  return (
    <section className="grain relative overflow-hidden bg-a1-ink pb-24 pt-36 md:pt-44">
      <div className="absolute -left-40 -top-40 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(236,37,99,0.3),transparent_65%)]" aria-hidden />
      <div className="wrap relative grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-[0.95rem] font-bold text-a1-coral">استفسار</p>
          <h1 className="mt-4 text-[clamp(2.4rem,6vw,4.4rem)] font-extrabold">
            لننمِّ <span className="grad-text">علامتك.</span>
          </h1>
          <p className="mt-6 max-w-[26rem] leading-loose text-a1-ash">أخبرنا عن نشاطك وما تريد المزيد منه، وسنعود إليك بخطة واضحة والباقة الأنسب.</p>
          <h2 className="mt-10 text-xl font-bold">بيانات التواصل</h2>
          <ul className="mt-4 space-y-3 text-a1-ash">
            <li>
              البريد الإلكتروني:{" "}
              <a href={`mailto:${SITE.email}`} dir="ltr" className="inline-block font-semibold text-white underline-offset-4 hover:underline">{SITE.email}</a>
            </li>
            <li>
              واتساب:{" "}
              <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" dir="ltr" className="inline-block font-semibold text-white underline-offset-4 hover:underline">{SITE.whatsapp}</a>
            </li>
            <li className="flex items-center gap-2">
              <InstagramIcon className="h-4 w-4" />
              <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" dir="ltr" className="font-semibold text-white underline-offset-4 hover:underline">{SITE.instagram}</a>
            </li>
            <li>دبي، الإمارات العربية المتحدة</li>
          </ul>
        </div>
        <EnquiryForm lang="ar" topic="General enquiry (Arabic site)" idPrefix="enq-ar" />
      </div>
    </section>
  );
}
