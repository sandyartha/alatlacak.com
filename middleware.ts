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
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");
  const userAgent = request.headers.get("user-agent")?.toLowerCase() || "";

  // 🔁 1️⃣ Redirect dari vercel.app ke domain utama
  if (hostname === "alatlacak.vercel.app") {
    if (pathname.startsWith("/api/")) {
      return NextResponse.next(); // jangan redirect API agar tetap jalan
    }
    const url = request.nextUrl.clone();
    url.hostname = "alatlacak.com";
    url.protocol = "https:";
    return NextResponse.redirect(url, 301);
  }

  // 🔒 2️⃣ Proteksi API /hlr/*
  if (pathname.startsWith("/api/hlr/")) {
    const allowed =
      (origin && ALLOWED_DOMAINS.includes(origin)) ||
      (referer && ALLOWED_DOMAINS.some((d) => referer.startsWith(d)));

    // Tolak akses tanpa referer atau origin valid
    if (!allowed) {
      return NextResponse.json({ error: "Forbidden: invalid domain" }, { status: 403 });
    }

    // Tolak user-agent mencurigakan (curl, wget, dll)
    if (BLOCKED_AGENTS.some((ua) => userAgent.includes(ua))) {
      return NextResponse.json({ error: "Forbidden: bot access blocked" }, { status: 403 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
