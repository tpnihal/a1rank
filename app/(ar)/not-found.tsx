import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grain relative grid min-h-[80svh] place-items-center overflow-hidden bg-a1-ink px-5 pt-28 text-center">
      <div>
        <p className="grad-text font-display text-[clamp(6rem,22vw,13rem)] font-extrabold leading-none" dir="ltr">404</p>
        <h1 className="mt-2 text-3xl font-extrabold">هذه الصفحة غير موجودة.</h1>
        <p className="mx-auto mt-3 max-w-sm text-a1-ash">الصفحة التي تبحث عنها انتقلت أو لم تكن موجودة أصلًا.</p>
        <Link href="/ar" className="btn-primary mt-8">العودة إلى الرئيسية</Link>
      </div>
    </section>
  );
}
