"use client";

import dynamic from "next/dynamic";

/** Loads the content guard after hydration, client only, so it adds nothing to first paint. */
export const ContentGuardLazy = dynamic(() => import("./ContentGuard"), { ssr: false });
