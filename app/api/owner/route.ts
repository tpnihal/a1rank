import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/**
 * Owner switch. /api/owner?key=<OWNER_KEY> turns the copy protection off in this browser for a year;
 * /api/owner?off=1 turns it back on. OWNER_KEY is a server env var; without it the route does nothing.
 */
export function GET(req: NextRequest) {
  const secret = process.env.OWNER_KEY;
  const url = new URL("/", req.url);
  const res = NextResponse.redirect(url);
  res.headers.set("X-Robots-Tag", "noindex");
  const q = req.nextUrl.searchParams;
  if (q.get("off")) {
    res.cookies.set("a1_owner", "", { path: "/", maxAge: 0 });
  } else if (secret && secret.length >= 12 && q.get("key") === secret) {
    res.cookies.set("a1_owner", "1", { path: "/", maxAge: 31536000, sameSite: "lax", secure: true, httpOnly: false });
  }
  return res;
}
