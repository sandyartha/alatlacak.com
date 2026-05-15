import { Metadata } from "next"
import Home from "@/components/home"
import { getMdxBySlug } from "@/lib/mdx"

// Force static generation for home page
export const dynamic = 'force-static'

export async function generateMetadata(): Promise<Metadata> {
  // Get content from MDX for consistent metadata
  const indexContent = await getMdxBySlug('index');

  const title = indexContent?.title ?? "Jasa Lacak Nomor HP | Cari Lokasi HLR, All Operator | AlatLacak.com";
  const description = indexContent?.description ?? "Lacak nomor HP semua operator. Cek lokasi HLR, kode area, dan provider dengan mudah melacak SIM dengan cepat, akurat, dan gratis!";

  return {
    title,
    description,
    alternates: {
      canonical: "https://www.alatlacak.com",
    },
    openGraph: {
      title,
      description,
      url: "https://www.alatlacak.com",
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
  };
}

export default async function Page() {
  return <Home />
}