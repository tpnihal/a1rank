import { SITE } from "@/lib/site";
import { ArrowUpRight, StarIcon } from "./Icons";
import { Reveal } from "./Reveal";

/** Invites happy clients to leave a Google review (link + scannable QR). */
export function ReviewCta() {
  return (
    <section className="bg-white pb-16 pt-4 md:pb-24 md:pt-6">
      <div className="wrap">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-black/10 bg-a1-paper px-6 py-12 md:px-14 md:py-14">
            <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-a1-gradient opacity-15 blur-3xl" aria-hidden />
            <div className="relative flex flex-wrap items-center justify-between gap-10">
              <div className="max-w-[36rem]">
                <div className="flex gap-1 text-[#EF5245]" aria-hidden>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <StarIcon key={i} className="h-6 w-6" />
                  ))}
                </div>
                <h2 className="mt-4 text-[clamp(1.9rem,4vw,3.1rem)] font-extrabold leading-[1.02] text-a1-ink">
                  Worked with us? Leave us a Google review.
                </h2>
                <p className="mt-4 text-[1.02rem] text-black/70">
                  It takes under a minute and helps other Dubai businesses find a team they can trust.
                </p>
                <a href={SITE.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-7 inline-flex">
                  Leave us a Google review <ArrowUpRight />
                </a>
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="rounded-2xl border border-black/10 bg-white p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/google-review-qr.png" alt="QR code to review A1 Rank on Google" width={132} height={132} className="h-[132px] w-[132px]" />
                </div>
                <p className="text-[0.8rem] font-semibold text-black/60">Scan to review on your phone</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
