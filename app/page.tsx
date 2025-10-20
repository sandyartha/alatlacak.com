import { notFound } from "next/navigation"
import { getMdxBySlug } from "@/lib/mdx"
import { Metadata } from "next"
import PageLayout from "@/components/layouts/page-layout"
import Home from "@/components/home"

// List of static pages
const staticPages = ['about', 'contact', 'privacy-policy']

export async function generateMetadata({ segment }: { segment: string | undefined }): Promise<Metadata> {
  // If this is home page
  if (!segment) {
    return {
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
  }

  // If segment is not a valid static page
  if (!staticPages.includes(segment)) {
    return {}
  }

  const page = await getMdxBySlug(segment)
  
  if (!page) {
    return {}
  }

  const canonicalUrl = `https://www.alatlacak.com/${segment}`

  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: page.title,
      description: page.description,
      type: 'website',
      url: canonicalUrl,
    },
  }
}

export default async function Page({ params }: { params?: { segment?: string } }) {
  const segment = params?.segment

  // If no segment, render home page
  if (!segment) {
    return <Home />
  }

  // If segment is not a valid static page
  if (!staticPages.includes(segment)) {
    notFound()
  }

  const page = await getMdxBySlug(segment)

  if (!page) {
    notFound()
  }

  // Convert segment to title case for display
  const title = segment
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

  return (
    <PageLayout title={title}>
      {page.content}
    </PageLayout>
  )
}