import { LaptopShowcase } from "./LaptopShowcase";
import { Reveal } from "./Reveal";

/** Homepage block: more client websites, filterable by category. */
export function ClientPortfolio({ onlyNew = false, id = "client-websites" }: { onlyNew?: boolean; id?: string }) {
  return (
    <section id={id} className={`relative overflow-x-clip bg-a1-ink flex min-h-[100svh] flex-col justify-center pb-8 pt-24 md:pb-10 md:pt-[6.5rem]`}>
      <div className="wrap w-full">
        {onlyNew ? (
          // Homepage: continues the "Our latest websites" section above, so no second big heading.
          <Reveal className="mx-auto mb-6 max-w-[40rem] text-center md:mb-8">
            <h2 className="eyebrow text-a1-coral">More client websites</h2>
          </Reveal>
        ) : (
          <Reveal className="mx-auto mb-6 max-w-[44rem] text-center md:mb-8">
            <p className="eyebrow text-a1-coral">Client websites</p>
            <h2 className="mt-3 text-[clamp(1.7rem,3.4vw,2.6rem)] font-extrabold">
              Websites we have <span className="grad-text">built and launched.</span>
            </h2>
          </Reveal>
        )}
        <LaptopShowcase onlyNew={onlyNew} />
      </div>
    </section>
  );
}
