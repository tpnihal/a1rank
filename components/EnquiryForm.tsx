"use client";

import { track } from "@/lib/analytics";
import { useState, type FormEvent } from "react";
import { INTERESTS, PACKAGES, SITE, WEBSITE_INTEREST, WEBSITE_PLANS } from "@/lib/site";
import { ArrowRight, Check } from "./Icons";

const AR = {
  name: "الاسم", nameErr: "يرجى إدخال اسمك.", company: "اسم النشاط التجاري", email: "البريد الإلكتروني",
  emailErr: "يرجى إدخال بريد إلكتروني صحيح لنتمكن من الرد عليك.", phone: "واتساب / هاتف",
  website: "موقعك الحالي (إن وجد)", interested: "مهتم بـ", interestNote: "مشروع الموقع والتسويق الشهري يُسعَّران بشكل منفصل، لذا اختر أحدهما هنا.",
  plan: "خطة الموقع", pkg: "الباقة", notSure: "لست متأكدًا، اقترحوا لي الأنسب", oneTime: "دفعة واحدة", perMonth: "/شهريًا", from: "من",
  aed: "درهم", goals: "أهدافك", goalsPh: "مثال: زيادة الاستفسارات من Google وإنستغرام لعيادتنا.", send: "إرسال الاستفسار", sending: "جارٍ الإرسال…",
  noPay: "لا حاجة لأي دفع. نرد عليك عبر البريد الإلكتروني.", sentTitle: "تم إرسال استفسارك.", sentText: "شكرًا لك. سيتواصل معك فريق A1 Rank عبر البريد الإلكتروني.",
  another: "إرسال استفسار آخر", fail: "حدث خطأ أثناء إرسال الاستفسار.", orMail: "يمكنك أيضًا مراسلتنا مباشرة على",
  interests: { Website: "موقع إلكتروني", "Social media": "وسائل التواصل", SEO: "SEO", "Meta / Google Ads": "إعلانات Meta / Google", "Branding & design": "هوية وتصميم", "Photo & video": "تصوير وفيديو", "AI automation": "أتمتة بالذكاء الاصطناعي" } as Record<string, string>,
};
const EN = {
  name: "Your name", nameErr: "Please add your name.", company: "Business name", email: "Email",
  emailErr: "Please add a valid email address so we can reply.", phone: "WhatsApp / phone",
  website: "Current website (if you have one)", interested: "Interested in", interestNote: "A website project and monthly marketing are quoted separately, so choose one or the other here.",
  plan: "Website plan", pkg: "Package", notSure: "Not sure yet, recommend one", oneTime: "one-time", perMonth: "/month", from: "from",
  aed: "AED", goals: "Your goals", goalsPh: "For example: more enquiries from Google and Instagram for our clinic.", send: "Send enquiry", sending: "Sending…",
  noPay: "No payment needed. We reply by email.", sentTitle: "Enquiry sent.", sentText: "Thank you. The A1 Rank team will get back to you by email.",
  another: "Send another enquiry", fail: "Something went wrong sending your enquiry.", orMail: "You can also email us directly at",
  interests: {} as Record<string, string>,
};

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

type Props = {
  /** Monthly package name to preselect, e.g. from /contact?package=pro */
  defaultPackage?: string;
  /** Website plan name to preselect, e.g. from /contact?plan=business. Wins over defaultPackage. */
  defaultPlan?: string;
  /** Website to prefill, e.g. when coming from the audit tool */
  defaultWebsite?: string;
  /** Topic line stored with the enquiry */
  topic?: string;
  idPrefix?: string;
  /** Form language. Submitted values stay in English so the team reads one format. */
  lang?: "en" | "ar";
};

export function EnquiryForm({ defaultPackage = "", defaultPlan = "", defaultWebsite = "", topic = "General enquiry", idPrefix = "enq", lang = "en" }: Props) {
  const t = lang === "ar" ? AR : EN;
  const ar = lang === "ar";
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  // A website project and a monthly marketing package are separate enquiries:
  // the Website chip and the marketing chips are never selected together, and
  // the package list follows whichever side is chosen.
  const [interests, setInterests] = useState<string[]>(defaultPlan ? [WEBSITE_INTEREST] : []);
  const [pkg, setPkg] = useState(defaultPlan || defaultPackage);
  const websiteMode = interests.includes(WEBSITE_INTEREST);
  const id = (name: string) => `${idPrefix}-${name}`;

  function toggleInterest(label: string) {
    const wasWebsite = websiteMode;
    let next: string[];
    if (interests.includes(label)) next = interests.filter((i) => i !== label);
    else if (label === WEBSITE_INTEREST) next = [WEBSITE_INTEREST];
    else next = [...interests.filter((i) => i !== WEBSITE_INTEREST), label];
    setInterests(next);
    // Switching between website and marketing clears a choice from the other list.
    if (next.includes(WEBSITE_INTEREST) !== wasWebsite) setPkg("");
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      type: "enquiry",
      // The page topic names the prefilled plan or package; drop it if the visitor changed that choice.
      topic: (defaultPlan || defaultPackage) && pkg !== (defaultPlan || defaultPackage) ? "General enquiry" : topic,
      name: String(data.get("name") ?? "").trim(),
      company: String(data.get("company") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      website: String(data.get("website") ?? "").trim(),
      package: pkg,
      interests,
      message: String(data.get("message") ?? "").trim(),
      hp: String(data.get("fax") ?? ""),
    };

    const next: Record<string, string> = {};
    if (payload.name.length < 2) next.name = t.nameErr;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(payload.email)) next.email = t.emailErr;
    setErrors(next);
    if (Object.keys(next).length) {
      form.querySelector<HTMLElement>(`#${id(Object.keys(next)[0])}`)?.focus();
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error((!ar && body.error) || t.fail);
      setStatus({ kind: "sent" });
      track("generate_lead", { lead_source: "enquiry_form" });
      form.reset();
      setInterests([]);
      setPkg("");
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : t.fail });
    }
  }

  if (status.kind === "sent") {
    return (
      <div className="rounded-[1.75rem] border border-white/12 bg-a1-coal p-8 md:p-10" role="status">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-a1-gradient">
          <Check className="h-6 w-6" />
        </span>
        <h3 className="mt-6 text-3xl font-extrabold">{t.sentTitle}</h3>
        <p className="mt-3 text-a1-ash">{t.sentText}</p>
        <button type="button" className="btn-ghost mt-7" onClick={() => setStatus({ kind: "idle" })}>
          {t.another}
        </button>
      </div>
    );
  }

  const sending = status.kind === "sending";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 rounded-[1.75rem] border border-white/12 bg-a1-coal p-6 sm:grid-cols-2 md:p-8">
      <div className="flex flex-col gap-1.5">
        <label htmlFor={id("name")} className="text-[0.82rem] font-semibold text-a1-ash">
          {t.name} <span className="text-a1-coral">*</span>
        </label>
        <input id={id("name")} name="name" autoComplete="name" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? id("name-err") : undefined} className="field" />
        {errors.name ? (
          <p id={id("name-err")} className="text-[0.82rem] text-[#ff9aa5]">
            {errors.name}
          </p>
        ) : null}
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={id("company")} className="text-[0.82rem] font-semibold text-a1-ash">
          {t.company}
        </label>
        <input id={id("company")} name="company" autoComplete="organization" className="field" />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={id("email")} className="text-[0.82rem] font-semibold text-a1-ash">
          {t.email} <span className="text-a1-coral">*</span>
        </label>
        <input id={id("email")} name="email" type="email" autoComplete="email" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? id("email-err") : undefined} className="field" />
        {errors.email ? (
          <p id={id("email-err")} className="text-[0.82rem] text-[#ff9aa5]">
            {errors.email}
          </p>
        ) : null}
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={id("phone")} className="text-[0.82rem] font-semibold text-a1-ash">
          {t.phone}
        </label>
        <input id={id("phone")} name="phone" type="tel" autoComplete="tel" className="field" />
      </div>
      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label htmlFor={id("website")} className="text-[0.82rem] font-semibold text-a1-ash">
          {t.website}
        </label>
        <input id={id("website")} name="website" inputMode="url" autoCapitalize="none" spellCheck={false} defaultValue={defaultWebsite} placeholder="yourbusiness.ae" className="field" />
      </div>

      <fieldset className="sm:col-span-2">
        <legend className="mb-2 text-[0.82rem] font-semibold text-a1-ash">{t.interested}</legend>
        <div className="flex flex-wrap gap-2">
          {INTERESTS.map((label, i) => (
            <label key={label} className="cursor-pointer">
              <input type="checkbox" name="interests" value={label} id={id(`int-${i}`)} checked={interests.includes(label)} onChange={() => toggleInterest(label)} className="peer sr-only" />
              <span className="inline-block rounded-full border border-white/15 px-3.5 py-2 text-[0.86rem] font-semibold transition peer-checked:border-transparent peer-checked:bg-a1-gradient peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-a1-coral hover:border-white/40">
                {ar ? t.interests[label] ?? label : label}
              </span>
            </label>
          ))}
        </div>
        <p className="mt-2 text-[0.8rem] text-a1-stone">{t.interestNote}</p>
      </fieldset>

      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label htmlFor={id("package")} className="text-[0.82rem] font-semibold text-a1-ash">
          {websiteMode ? t.plan : t.pkg}
        </label>
        <select id={id("package")} name="package" value={pkg} onChange={(e) => setPkg(e.target.value)} className="field appearance-none">
          <option value="">{t.notSure}</option>
          {websiteMode
            ? WEBSITE_PLANS.map((p) => (
                <option key={p.slug} value={p.name}>
                  {p.name} · {p.from ? `${t.from} ` : ""}{ar ? `${p.price.toLocaleString("en-US")} ${t.aed}` : `AED ${p.price.toLocaleString("en-US")}`} {t.oneTime}
                </option>
              ))
            : PACKAGES.map((p) => (
                <option key={p.slug} value={p.name}>
                  {p.name} · {p.from ? `${t.from} ` : ""}{ar ? `${p.price.toLocaleString("en-US")} ${t.aed}` : `AED ${p.price.toLocaleString("en-US")}`}{t.perMonth}
                </option>
              ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label htmlFor={id("message")} className="text-[0.82rem] font-semibold text-a1-ash">
          {t.goals}
        </label>
        <textarea id={id("message")} name="message" rows={4} placeholder={t.goalsPh} className="field resize-y" />
      </div>

      {/* Honeypot: hidden from people, filled by bots */}
      <div className="hidden" aria-hidden>
        <label>
          Fax
          <input name="fax" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" disabled={sending} className="btn-primary disabled:cursor-wait disabled:opacity-70">
          {sending ? t.sending : t.send} {!sending ? <ArrowRight className={ar ? "h-4 w-4 rotate-180" : "h-4 w-4"} /> : null}
        </button>
        <p className="text-[0.8rem] text-a1-stone">{t.noPay}</p>
      </div>

      {status.kind === "error" ? (
        <p role="alert" className="rounded-xl bg-a1-coral/15 p-4 text-[0.9rem] text-[#ffd3d8] sm:col-span-2">
          {status.message} {t.orMail} <span dir="ltr" className="select-all font-semibold text-white">{SITE.email}</span>.
        </p>
      ) : null}
    </form>
  );
}
