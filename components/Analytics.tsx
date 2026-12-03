import { TrackClicks } from "@/components/TrackClicks";

// Google Analytics 4 for a1rank.com. The measurement ID is public (visible in the page source
// of every site that uses it), so it is the default here; NEXT_PUBLIC_GA_ID overrides it.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-JZYYK0ZN7C";

// Google Ads is configured only when NEXT_PUBLIC_GADS_ID (for example AW-1234567890) exists.
const GADS_ID = process.env.NEXT_PUBLIC_GADS_ID || "";

// gtag() exists from the first paint, so every page view and event is queued in dataLayer. The
// heavy Google tag library itself (about 150 KB) is fetched on the visitor's first interaction,
// or 8 seconds after load, so it never competes with the page for the main thread.
const SNIPPET = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');${/^AW-\d+$/.test(GADS_ID) ? `gtag('config','${GADS_ID}');` : ""}(function(){var d=0,e=['pointerdown','pointermove','keydown','touchstart','scroll','wheel'];function l(){if(d)return;d=1;e.forEach(function(n){removeEventListener(n,l)});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';document.head.appendChild(s)}e.forEach(function(n){addEventListener(n,l,{passive:true})});function t(){setTimeout(l,8000)}if(document.readyState==='complete')t();else addEventListener('load',t)})();`;

export function Analytics() {
  if (!/^G-[A-Z0-9]+$/.test(GA_ID)) return null;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SNIPPET }} />
      <TrackClicks />
    </>
  );
}
