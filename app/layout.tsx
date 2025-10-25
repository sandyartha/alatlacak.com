import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { Providers } from "@/components/providers";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.alatlacak.com'),
  title: "Lacak Lokasi Nomor HP Lewat HLR - AlatLacak.com",
  description:
    "Layanan cek nomor HLR untuk menampilkan perkiraan lokasi registrasi kartu SIM dan asal operator. Bukan lokasi GPS real-time.",
  keywords: [
    "cek nomor HLR",
    "cek lokasi nomor",
    "asal operator",
    "lokasi kartu SIM",
    "cek HLR Indonesia",
    "alat lacak lokasi nomor",
    "alat lacak lokasi SIM",
    "alat lacak lokasi operator",
    "alat lacak lokasi kartu SIM",
    "alat lacak lokasi HLR",
    "alat lacak lokasi nomor HLR",
    "alat lacak lokasi nomor SIM",
  ],
  openGraph: {
    type: "website",
    siteName: "AlatLacak",
    locale: "id_ID",
    url: "https://www.alatlacak.com",
    title: "AlatLacak.com - Cek Lokasi Nomor Berdasarkan HLR",
    description:
      "Cek lokasi nomor HLR dan asal operator. Perkiraan lokasi registrasi SIM, bukan GPS real-time.",
    images: [
      {
        url: "/api/og?title=AlatLacak.com%20-%20Cek%20Lokasi%20Nomor%20Berdasarkan%20HLR",
        width: 1200,
        height: 630,
        alt: "AlatLacak - Cek Nomor HLR",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AlatLacak.com - Cek Lokasi Nomor Berdasarkan HLR",
    description: "Cek lokasi nomor HLR dan asal operator. Perkiraan lokasi registrasi SIM, bukan GPS real-time.",
    images: ["/api/og?title=AlatLacak.com%20-%20Cek%20Lokasi%20Nomor%20Berdasarkan%20HLR"],
  },
  authors: [
    {
      name: "AlatLacak",
      url: "https://www.alatlacak.com",
    },
  ],
  creator: "AlatLacak",
  icons: [
    {
      rel: "icon",
      url: "/favicon.ico",
    },
    {
      rel: "apple-touch-icon",
      url: "/apple-touch-icon.png",
    },
    {
      rel: "icon",
      type: "image/png",
      url: "/favicon-32x32.png",
      sizes: "32x32",
    },
    {
      rel: "icon",
      type: "image/png",
      url: "/favicon-16x16.png",
      sizes: "16x16",
    },
    {
      rel: "icon",
      type: "image/png",
      url: "/android-chrome-192x192.png",
      sizes: "192x192",
    },
    {
      rel: "icon",
      type: "image/png",
      url: "/android-chrome-512x512.png",
      sizes: "512x512",
    },
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: "/site.webmanifest",
  alternates: {
    canonical: "https://www.alatlacak.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${geistSans.className} antialiased`} suppressHydrationWarning>
        <Providers>
          {children}
        </Providers>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
