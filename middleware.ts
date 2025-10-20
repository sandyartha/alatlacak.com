import { NextRequest, NextResponse } from "next/server";

const ALLOWED_DOMAINS = [
  "https://www.alatlacak.com",
  "https://alatlacak.com",
  "http://localhost:3000",
];

const BLOCKED_AGENTS = ["curl", "wget", "python", "postman", "httpclient", "scrapy"];

export function middleware(request: NextRequest) {
  const hostname = request.headers.get("host") || "";
  const pathname = request.nextUrl.pathname;
  const origin = request.headers.get("origin") || "";
  const referer = request.headers.get("referer") || "";
  const userAgent = request.headers.get("user-agent")?.toLowerCase() || "";

  const isVercelPreview = hostname.endsWith(".vercel.app");

  // 1) Redirect semua non-API ke domain kanonik
  if (!pathname.startsWith("/api")) {
    if (isVercelPreview || (hostname !== "www.alatlacak.com" && hostname !== "alatlacak.com")) {
      const url = request.nextUrl.clone();
      url.hostname = "www.alatlacak.com";
      url.protocol = "https:";
      return NextResponse.redirect(url, 301);
    }
    return NextResponse.next();
  }

  // 2) Proteksi API: hanya dari host kanonik
  if (hostname !== "www.alatlacak.com" && hostname !== "alatlacak.com") {
    return NextResponse.json({ error: "Forbidden host" }, { status: 403 });
  }

  // 3) Require origin/referer valid untuk API
  const allowed = ALLOWED_DOMAINS.some((d) => origin.startsWith(d) || referer.startsWith(d));
  if (!allowed) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  // 4) Blokir UA mencurigakan untuk API
  if (pathname.startsWith("/api/") && BLOCKED_AGENTS.some((ua) => userAgent.includes(ua))) {
    return NextResponse.json({ error: "Forbidden: bot access blocked" }, { status: 403 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/:path*",
  ],
};
