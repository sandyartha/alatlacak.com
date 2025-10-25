import { Metadata } from "next"
import Home from "@/components/home"

// Force static generation for home page
export const dynamic = 'force-static'

export const metadata: Metadata = {
  title: "Lacak Nomor HP | Cari Lokasi HLR, All Operator | AlatLacak.com",
  description: "Lacak nomor HP semua operator. Cek lokasi HLR, kode area, dan provider dengan mudah melacak SIM dengan cepat, akurat, dan gratis!",
  alternates: {
    canonical: "https://www.alatlacak.com",
  },
  openGraph: {
    title: "Alat Lacak - Cek Lokasi Nomor & HLR, Operator",
    description: "Cek nomor HLR, lokasi, dan operator dengan mudah. Dapatkan informasi alamat lengkap tentang nomor telepon seluler di Indonesia.",
    url: "https://alatlacak.com",
    siteName: "AlatLacak.com",
    locale: "id_ID",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
}

export default function Page() {
  return <Home />
}