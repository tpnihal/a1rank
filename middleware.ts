import { NextRequest, NextResponse } from "next/server";

/**
 * Hotlink protection for images: a request that carries a Referer from another website is refused.
 * Requests with no Referer (crawlers, social-preview bots, direct visits, Google Images) still work.
 */
const OK_HOSTS = ["a1rank.com", "www.a1rank.com", "localhost", "127.0.0.1"];

export function middleware(req: NextRequest) {
  const ref = req.headers.get("referer");
  if (ref) {
    try {
      const host = new URL(ref).hostname;
      if (!OK_HOSTS.includes(host) && !host.endsWith(".a1rank.com")) {
        return new NextResponse("Hotlinking is not allowed", { status: 403 });
      }
    } catch {}
  }
  return NextResponse.next();
}

export const config = { matcher: ["/_next/image", "/images/:path*", "/:file*.(png|jpg|jpeg|webp|avif|gif)"] };
