import { LaptopShowcase } from "./LaptopShowcase";
import { Reveal } from "./Reveal";

/** Homepage block: more client websites, filterable by category. */
export function ClientPortfolio({ onlyNew = false, id = "client-websites" }: { onlyNew?: boolean; id?: string }) {
  return (
    <section id={id} className={`relative overflow-x-clip bg-a1-ink ${onlyNew ? "pb-10 pt-4 md:pb-12 md:pt-6" : "py-16 md:py-24"}`}>
      <div className="wrap">
        {onlyNew ? (
          // Homepage: continues the "Our latest websites" section above, so no second big heading.
          <Reveal className="mx-auto mb-8 max-w-[40rem] text-center md:mb-10">
            <h2 className="eyebrow text-a1-coral">More client websites</h2>
            <p className="mt-3 text-a1-ash">Car rentals, auto parts, technical services, printing, healthcare, finance and more.</p>
          </Reveal>
        ) : (
          <Reveal className="mx-auto mb-10 max-w-[44rem] text-center md:mb-12">
            <p className="eyebrow text-a1-coral">Client websites</p>
            <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-extrabold">
              Websites we have <span className="grad-text">built and launched.</span>
            </h2>
            <p className="mt-4 text-a1-ash">Real client projects across car rentals, auto parts, technical services, printing, healthcare, gold, finance and more. Every project opens on the screen below.</p>
          </Reveal>
        )}
        <LaptopShowcase onlyNew={onlyNew} />
      </div>
    </section>
  );
}
