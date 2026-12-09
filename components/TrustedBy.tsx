import { Reveal } from "./Reveal";

/** Only businesses A1 Rank has built websites for. Add `logo` (small SVG/WebP in /public/images/clients) when a client's file is supplied. */
const CLIENTS: { name: string; url?: string }[] = [
  { name: "Al Rawabi Dairy", url: "https://alrawabidairy.com" },
  { name: "Regal Sky Gold", url: "https://regalskygold.com" },
  { name: "Rogers Denim", url: "https://rogersdenim.com" },
  { name: "Shifa Al Jazeera" },
  { name: "Souq Online Store" },
  { name: "DeviceBee" },
  { name: "VGames" },
  { name: "Amerat Center", url: "https://ameratcenter.com" },
];

const COPY = {
  en: { title: "Trusted by businesses across the UAE and beyond", sub: "Websites we have built for" },
  ar: { title: "موثوق به من شركات في الإمارات وخارجها", sub: "مواقع قمنا ببنائها لـ" },
};

/** Static, JS-free client strip shown right under the hero. */
export function TrustedBy({ lang = "en" }: { lang?: "en" | "ar" }) {
  const t = COPY[lang];
  return (
    <section className="border-b border-a1-ink/10 bg-white py-10 text-a1-ink md:py-14" aria-labelledby={`trusted-${lang}`}>
      <div className="wrap text-center">
        <Reveal>
          <h2 id={`trusted-${lang}`} className="font-display text-[clamp(1.4rem,3vw,2.1rem)] font-extrabold">{t.title}</h2>
          <p className="mt-2 text-sm text-a1-ink/60">{t.sub}</p>
        </Reveal>
        <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 md:gap-x-14" dir="ltr">
          {CLIENTS.map((c) => (
            <li key={c.name}>
              {c.url ? (
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="font-display text-lg font-extrabold tracking-tight text-a1-ink/45 transition hover:text-a1-pink md:text-2xl">
                  {c.name}
                </a>
              ) : (
                <span className="font-display text-lg font-extrabold tracking-tight text-a1-ink/45 md:text-2xl">{c.name}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
