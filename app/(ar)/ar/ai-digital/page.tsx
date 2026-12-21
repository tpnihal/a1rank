import { GlowCursorLazy } from "@/components/GlowCursorLazy";
import type { Metadata } from "next";
import { AiDigital } from "@/components/ai/AiDigital";
import { AI_DIGITAL_AR } from "@/lib/ai-digital";
import { arAlternates } from "@/lib/i18n";
import { SITE } from "@/lib/site";

const TITLE = "التحول الرقمي بالذكاء الاصطناعي في دبي";
const DESC = "فيديو بالذكاء الاصطناعي، وكلاء ذكيون، أتمتة الأعمال، إعلانات ذكية وSEO لعصر الذكاء الاصطناعي. A1 Rank تجعل الذكاء الاصطناعي يعمل لأعمالك في الإمارات.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: arAlternates("/ai-digital"),
  openGraph: { title: TITLE, description: DESC, url: "/ar/ai-digital", locale: "ar_AE", images: ["/opengraph-image"] },
  twitter: { title: TITLE, description: DESC, images: ["/opengraph-image"] },
};

export default function ArabicAiDigital() {
  return (
    <>
      <div data-glow>
        <AiDigital copy={AI_DIGITAL_AR} whatsappUrl={SITE.whatsappUrl} serviceHrefs={{}} />
      </div>
      <GlowCursorLazy />
    </>
  );
}
