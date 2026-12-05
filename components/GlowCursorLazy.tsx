"use client";

import dynamic from "next/dynamic";

/** Loads the glow cursor after hydration, client only, so it adds nothing to first paint. */
export const GlowCursorLazy = dynamic(() => import("./GlowCursor"), { ssr: false });
