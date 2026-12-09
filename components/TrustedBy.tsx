/** Only businesses A1 Rank has built websites for. Names only until client-approved logo files are supplied. */
const CLIENTS = [
  "Al Rawabi Dairy",
  "Regal Sky Gold",
  "Shifa Al Jazeera",
  "Rogers Denim",
  "Souq Online Store",
  "DeviceBee",
  "VGames",
  "Amerat Center",
];

const LABEL = {
  en: "Trusted by businesses across the UAE and beyond",
  ar: "موثوق به من شركات في الإمارات وخارجها",
};

/** Slim, JS-free sliding strip right under the hero, on the same dark background as the band below it. */
export function TrustedBy({ lang = "en" }: { lang?: "en" | "ar" }) {
  return (
    <section className="relative z-10 border-t border-white/10 bg-a1-ink py-4 text-white" aria-label={LABEL[lang]} dir="ltr">
      <p className="sr-only">{LABEL[lang]}</p>
      <div className="flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center whitespace-nowrap">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {CLIENTS.map((c) => (
                <li key={c} className="flex items-center">
                  <span className="px-6 font-display text-sm font-bold tracking-wide text-white/60 md:text-base">{c}</span>
                  <span className="h-1 w-1 rounded-full bg-a1-pink" aria-hidden />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
