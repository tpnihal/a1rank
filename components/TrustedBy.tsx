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
  en: "Trusted by popular brands across the UAE",
  ar: "موثوق به من علامات تجارية معروفة في الإمارات",
};

/** Slim, JS-free sliding strip right under the hero, on the same dark background as the band below it. */
export function TrustedBy({ lang = "en" }: { lang?: "en" | "ar" }) {
  return (
    <section className="relative z-10 border-t border-white/10 bg-a1-ink pb-4 pt-5 text-white" aria-label={LABEL[lang]} dir="ltr">
      <p className="mb-3 px-4 text-center text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-white/70 md:text-xs">{LABEL[lang]}</p>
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
