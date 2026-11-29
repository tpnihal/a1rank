import Script from "next/script";

// Google Analytics 4 for a1rank.com. The measurement ID is public (visible in the page source
// of every site that uses it), so it is the default here; NEXT_PUBLIC_GA_ID overrides it.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-JZYYK0ZN7C";

export function Analytics() {
  if (!/^G-[A-Z0-9]+$/.test(GA_ID)) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
