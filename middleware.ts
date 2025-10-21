import { NextRequest, NextResponse } from "next/server";

const ALLOWED_DOMAINS = [
  "https://www.alatlacak.com",
  "https://alatlacak.com",
  "http://localhost:3000",
  "http://localhost:3001",
  "http://127.0.0.1:3000",
  "http://127.0.0.1:3001",
  "http://192.168.1.10:3001",
];

const BLOCKED_AGENTS = [
  "curl", "wget", "python", "postman", "httpclient", "scrapy",
  "bot", "crawler", "spider", "scraper", "automation", "selenium",
  "phantom", "headless", "puppeteer", "playwright", "requests",
  "urllib", "httpx", "aiohttp", "axios", "fetch", "got"
];

export function middleware(request: NextRequest) {
  const hostname = request.headers.get("host") || "";
  const pathname = request.nextUrl.pathname;
  const origin = request.headers.get("origin") || "";
  const referer = request.headers.get("referer") || "";
  const userAgent = request.headers.get("user-agent")?.toLowerCase() || "";

  const isVercelPreview = hostname.endsWith(".vercel.app");

  // 1) Redirect semua non-API ke domain kanonik (kecuali localhost untuk development)
  if (!pathname.startsWith("/api")) {
    const isLocalhost = hostname === "localhost" || hostname === "127.0.0.1" || hostname.startsWith("192.168.") || hostname.startsWith("10.") || hostname.startsWith("172.") || hostname.includes(":3000") || hostname.includes(":3001");
    
    if (!isLocalhost && (isVercelPreview || (hostname !== "www.alatlacak.com" && hostname !== "alatlacak.com"))) {
      const url = request.nextUrl.clone();
      url.hostname = "www.alatlacak.com";
      url.protocol = "https:";
      return NextResponse.redirect(url, 301);
    }
    return NextResponse.next();
  }

  // 2) Proteksi API: hanya dari host kanonik atau localhost (untuk development)
  const isLocalhost = hostname === "localhost" || hostname === "127.0.0.1" || hostname.startsWith("192.168.") || hostname.startsWith("10.") || hostname.startsWith("172.") || hostname.includes(":3000") || hostname.includes(":3001");
  
  if (!isLocalhost && hostname !== "www.alatlacak.com" && hostname !== "alatlacak.com") {
    return NextResponse.json({ error: "Forbidden host" }, { status: 403 });
  }

  // 3) Require origin/referer valid untuk API (kecuali localhost untuk development)
  const isLocalhostOrigin = origin.startsWith("http://localhost") || origin.startsWith("http://127.0.0.1") || origin.startsWith("http://192.168.") || origin.startsWith("http://10.") || origin.startsWith("http://172.") || origin.includes(":3000") || origin.includes(":3001");
  const isNoOrigin = !origin && !referer; // Allow requests without origin/referer for testing
  const allowed = isLocalhostOrigin || isNoOrigin || ALLOWED_DOMAINS.some((d) => origin.startsWith(d) || referer.startsWith(d));
  if (!allowed) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  // 4) Blokir UA mencurigakan untuk API (kecuali di development)
  const isDevelopment = hostname === "localhost" || hostname === "127.0.0.1" || hostname.includes(":3000") || hostname.includes(":3001");
  if (pathname.startsWith("/api/") && !isDevelopment && BLOCKED_AGENTS.some((ua) => userAgent.includes(ua))) {
    return NextResponse.json({ error: "Forbidden: bot access blocked" }, { status: 403 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/:path*",
  ],
};
