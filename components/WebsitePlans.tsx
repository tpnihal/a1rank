import Link from "next/link";
import { WEBSITE_PLANS, formatAed } from "@/lib/site";

const SITE_PLANS = WEBSITE_PLANS.filter((p) => p.group !== "store");
const STORE_PLANS = WEBSITE_PLANS.filter((p) => p.group === "store");
import { ArrowRight } from "./Icons";
import { CustomPackageNote } from "./CustomPackageNote";
import { PlanCard, PlanFeatureList, OfferBadge } from "./PlanCard";
import { Reveal } from "./Reveal";

/** The one-time website plans as full cards, with the online store plans in their own row. */
export function WebsitePlanCards() {
  return (
    <>
    <PlanGrid plans={SITE_PLANS} cols="xl:grid-cols-4" />
    <div className="mb-8 mt-16">
      <p className="eyebrow text-a1-coral">Online stores</p>
      <h2 className="section-title mt-3 max-w-[22ch]">Ready to sell online? Pick your store.</h2>
    </div>
    <PlanGrid plans={STORE_PLANS} cols="xl:grid-cols-3" />
    <CustomPackageNote kind="website" className="mt-8" />
    </>
  );
}

function PlanGrid({ plans, cols }: { plans: typeof WEBSITE_PLANS; cols: string }) {
  return (
    <ul className={`grid gap-x-4 gap-y-7 sm:grid-cols-2 ${cols}`}>
      {plans.map((p, i) => {
        const hot = Boolean(p.badge);
        return (
          <Reveal as="li" key={p.slug} delay={i * 0.08} className="h-full">
            <article
              id={p.slug}
              className={`relative flex h-full scroll-mt-28 flex-col gap-5 rounded-[1.75rem] p-7 plan-card ${hot ? "plan-card-hot" : ""} ${
                hot
                  ? "bg-a1-gradient shadow-glow-lg xl:-my-3 xl:py-10"
                  : "border border-white/12 bg-a1-coal"
              }`}
            >
              {p.badge ? (
                <span className="eyebrow absolute -top-3 left-7 rounded-full bg-white px-3 py-1 !text-[0.64rem] font-bold text-a1-pink">{p.badge}</span>
              ) : null}
              <div>
                <p className={`eyebrow !text-[0.66rem] ${hot ? "text-white/90" : "text-a1-coral"}`}>{p.kind}</p>
                <h3 className="mt-2 text-[2.1rem] font-extrabold tracking-[-0.03em]">{p.name}</h3>
                {p.offerNote ? (
                  <p className="mt-2">
                    <OfferBadge hot={hot} note={p.offerNote} />
                  </p>
                ) : null}
                <p className={`mt-2 text-[0.9rem] xl:min-h-[4.9em] ${hot ? "text-white/90" : "text-a1-ash"}`}>{p.audience}</p>
              </div>
              <div>
                <p className={`eyebrow mb-1.5 !text-[0.64rem] ${p.from ? "text-a1-ash" : "invisible"}`} aria-hidden={!p.from}>
                  Starting from
                </p>
                <p className="flex items-baseline gap-1.5 tabular-nums">
                  <span className={`font-mono text-[0.74rem] ${hot ? "text-white/90" : "text-a1-ash"}`}>AED</span>
                  {p.oldPrice ? (
                    <s className="font-display text-[1.3rem] font-semibold text-a1-ash">
                      <span className="sr-only">Was AED </span>
                      {formatAed(p.oldPrice)}
                    </s>
                  ) : null}
                  <span className="font-display text-[2.7rem] font-bold leading-none tracking-[-0.02em]">{formatAed(p.price)}</span>
                </p>
                <p className={`mt-2 text-[0.78rem] ${hot ? "text-white/85" : "text-a1-stone"}`}>{p.priceNote}</p>
              </div>
              <PlanFeatureList items={p.inclusions} hot={hot} highlightFirst={p.seoFree} className="flex-1 text-[0.9rem]" />
              <Link
                href={`/contact?plan=${p.slug}`}
                className={hot ? "btn-light w-full" : "btn-ghost w-full"}
                aria-label={`${p.cta}: enquire about the ${p.name} website plan`}
              >
                {p.cta} <ArrowRight />
              </Link>
            </article>
          </Reveal>
        );
      })}
    </ul>
  );
}

/** Compact homepage strip that points to the full Website Plans page. */
export function WebsitePlansTeaser() {
  return (
    <section id="website-plans" className="grain relative overflow-hidden bg-a1-ink pb-14 pt-6 md:pb-16 md:pt-8">
      <div className="absolute left-1/2 top-0 h-[22rem] w-[52rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(236,37,99,0.16),transparent_65%)]" aria-hidden />
      <div className="wrap relative">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <Reveal>
            <p className="eyebrow text-a1-coral">Website plans · one-time price</p>
            <h2 className="section-title mt-4">
              Want a website <span className="grad-text">like these?</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/website-plans" className="btn-primary">
              See all website plans <ArrowRight />
            </Link>
          </Reveal>
        </div>
        <ul className="plans-row grid grid-cols-2 items-start gap-3 lg:grid-cols-4 lg:items-stretch">
          {SITE_PLANS.map((p, i) => {
            const hot = Boolean(p.badge);
            return (
              <Reveal as="li" key={p.slug} delay={i * 0.06} className="max-lg:has-[.is-open]:col-span-2 lg:h-full">
                <PlanCard
                  hot={hot}
                  toggleLabel="Features"
                  className={`flex cursor-pointer flex-col gap-3 rounded-3xl p-5 sm:p-6 lg:h-full ${hot ? "bg-a1-gradient shadow-glow" : "border border-white/12 bg-a1-coal"}`}
                  head={
                    <>
                      {p.badge ? (
                        <span className="eyebrow absolute -top-2.5 left-5 rounded-full bg-white px-2.5 py-0.5 !text-[0.58rem] font-bold text-a1-pink">{p.badge}</span>
                      ) : null}
                      <span className={`eyebrow !text-[0.62rem] ${hot ? "text-white/90" : "text-a1-coral"}`}>{p.kind}</span>
                      <span className="font-display text-[1.45rem] font-extrabold leading-tight tracking-[-0.02em] sm:text-[1.7rem]">{p.name}</span>
                      <span className="flex min-h-[1.4rem] items-center">{p.offerNote ? <OfferBadge hot={hot} note={p.offerNote} /> : null}</span>
                      <span className="tabular-nums">
                        <span className={`block font-mono text-[0.66rem] ${hot ? "text-white/90" : "text-a1-ash"}`}>{p.from ? "FROM AED" : "AED"}</span>
                        {p.oldPrice ? (
                          <s className="me-1.5 font-display text-[0.95rem] font-semibold text-a1-ash sm:text-[1.1rem]">
                            <span className="sr-only">Was AED </span>
                            {formatAed(p.oldPrice)}
                          </s>
                        ) : null}
                        <span className="font-display text-[1.7rem] font-bold leading-none sm:text-[2rem]">{formatAed(p.price)}</span>
                      </span>
                    </>
                  }
                >
                  <PlanFeatureList items={p.inclusions} hot={hot} highlightFirst={p.seoFree} className="pt-1 text-[0.86rem]" />
                  <Link
                    href={`/contact?plan=${p.slug}`}
                    className={`mt-5 ${hot ? "btn-light" : "btn-primary"} w-full`}
                    aria-label={`${p.cta}: enquire about the ${p.name} website plan`}
                  >
                    {p.cta} <ArrowRight />
                  </Link>
                </PlanCard>
              </Reveal>
            );
          })}
        </ul>
        <p className="mt-5 text-center text-[0.95rem] text-a1-ash">
          Selling online? Online stores from AED {formatAed(Math.min(...STORE_PLANS.map((p) => p.price)))} to AED {formatAed(Math.max(...STORE_PLANS.map((p) => p.price)))}.{" "}
          <Link href="/website-plans#ecommerce" className="font-semibold text-a1-coral underline-offset-4 hover:underline">
            See the store plans
          </Link>
        </p>
        <CustomPackageNote kind="website" className="mt-4" />
      </div>
    </section>
  );
}
