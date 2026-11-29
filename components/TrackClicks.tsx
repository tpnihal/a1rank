"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/** One delegated listener: WhatsApp, phone and email links anywhere on the site (English and Arabic) are tracked. */
export function TrackClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      const href = a?.getAttribute("href") || "";
      if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) track("click_whatsapp");
      else if (href.startsWith("tel:")) track("click_phone");
      else if (href.startsWith("mailto:")) track("click_email");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
