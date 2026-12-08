import Link from "next/link";
import { LANDINGS } from "@/lib/landing-pages";
import { INDUSTRIES, SITE } from "@/lib/site";
import { StarIcon } from "./Icons";
import { SocialLinks } from "./SocialLinks";
import { Logo } from "./Logo";

const COMPANY = [
  { label: "About", href: "/about" },
  { label: "Our Works", href: "/works" },
  { label: "Blogs", href: "/blog" },
  { label: "Website Plans", href: "/website-plans" },
  { label: "Packages", href: "/services#packages" },
  { label: "Free Website Audit", href: "/website-audit" },
  { label: "Contact", href: "/contact" },
];

const SERVICE_LINKS = [
  { label: "Social Media", href: "/services#social-media-management" },
  { label: "Website Design", href: "/services#website-design-development" },
  { label: "Web Apps & Management Systems", href: "/web-apps" },
  { label: "SEO & Google Maps", href: "/services#seo-google-business-profile" },
  { label: "Meta & Google Ads", href: "/services#meta-google-ads" },
  { label: "Branding & Design", href: "/services#graphic-design-branding" },
  { label: "AI Automation", href: "/services#ai-agents-automation" },
  { label: "All Services", href: "/services" },
];

const EMIRATES: { name: string; href?: string }[] = [
  { name: "Dubai", href: "/web-design-dubai" },
  { name: "Abu Dhabi", href: "/web-design-abu-dhabi" },
  { name: "Sharjah", href: "/web-design-sharjah" },
  { name: "Ajman", href: "/web-design-ajman" },
  { name: "Ras Al Khaimah", href: "/web-design-ras-al-khaimah" },
  { name: "Fujairah" },
  { name: "Umm Al Quwain" },
];

function Column({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow !text-[0.68rem] text-a1-stone">{heading}</p>
      <ul className="mt-5 space-y-3 text-[0.94rem]">{children}</ul>
    </div>
  );
}

const link = "transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="bg-black text-a1-ash">
      <div className="wrap grid gap-x-10 gap-y-12 pb-12 pt-16 md:pt-20 lg:grid-cols-[1.15fr_2fr]">
        <div>
          <Link href="/" aria-label="A1 Rank home" className="inline-block text-white">
            <Logo />
          </Link>
          <p className="mt-5 max-w-[21rem] text-[0.98rem] leading-relaxed">
            Digital marketing, websites and AI automation for brands that want to grow smarter and rank higher.
          </p>
          <SocialLinks />
          <a
            href={SITE.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex w-fit items-center gap-2 rounded-full bg-a1-gradient px-5 py-2.5 text-[0.88rem] font-bold text-white transition hover:brightness-110"
          >
            <StarIcon className="h-4 w-4" /> Leave us a Google review
          </a>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
          <Column heading="Company">
            {COMPANY.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </Column>
          <Column heading="Services">
            {SERVICE_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </Column>
          <Column heading="Industries">
            {INDUSTRIES.map((i) => (
              <li key={i.slug}>
                <Link href={`/industries/${i.slug}`} className={link}>
                  {i.name}
                </Link>
              </li>
            ))}
          </Column>
          <Column heading="Contact">
            <li>
              <Link href="/contact" className={link}>
                Get a Quote
              </Link>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className={`${link} break-all`}>
                {SITE.email}
              </a>
            </li>
            <li>
              <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" className={link}>
                WhatsApp {SITE.whatsapp}
              </a>
            </li>
            <li>
              <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className={link}>
                {SITE.instagram}
              </a>
            </li>
            <li className="italic text-a1-stone">{SITE.location}</li>
          </Column>
        </nav>
      </div>

      <nav aria-label="Popular services" className="wrap pb-10">
        <p className="eyebrow !text-[0.68rem] text-a1-stone">Popular services in the UAE</p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5 text-[0.9rem]">
          {LANDINGS.map((l) => (
            <li key={l.slug}>
              <Link href={`/${l.slug}`} className={link}>
                {l.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="wrap">
        <details className="group rounded-[1.75rem] border border-white/15 bg-white/[0.03]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-bold text-white [&::-webkit-details-marker]:hidden">
            Digital marketing across Dubai &amp; the UAE
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/25 text-lg leading-none transition-transform duration-300 group-open:rotate-45" aria-hidden>
              +
            </span>
          </summary>
          <div className="border-t border-white/10 px-6 py-5">
            <p className="max-w-[40rem] text-[0.92rem]">We are based in Dubai and work with businesses across the UAE, on site where it helps and online everywhere else.</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {EMIRATES.map((e) => (
                <li key={e.name}>
                  {e.href ? (
                    <Link href={e.href} className="block rounded-full border border-white/12 px-3.5 py-1.5 text-[0.84rem] font-semibold transition-colors hover:border-white/40 hover:text-white">
                      {e.name}
                    </Link>
                  ) : (
                    <span className="block rounded-full border border-white/12 px-3.5 py-1.5 text-[0.84rem] font-semibold">{e.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </details>
      </div>

      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-8 text-[0.82rem] text-a1-stone">
        <p>
          © {new Date().getFullYear()} {SITE.name}. All rights reserved. Content, designs and images on this website are protected by copyright and may not be copied or reused without written permission.
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <Link href="/privacy-policy" className={link}>
              Privacy Policy
            </Link>
          </li>
          <li>
            <Link href="/terms" className={link}>
              Terms of Use
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
