import { notFound } from "next/navigation"
import { getMdxBySlug } from "@/lib/mdx"
import { Metadata } from "next"
import PageLayout from "@/components/layouts/page-layout"

const validSlugs = ['about', 'contact', 'privacy-policy']

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  if (!validSlugs.includes(params.slug)) {
    return {}
  }

  const page = await getMdxBySlug(params.slug)
  
  if (!page) {
    return {}
  }

  const canonicalUrl = `https://www.alatlacak.com/${params.slug}`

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

export default async function StaticPage({
  params,
}: {
  params: { slug: string }
}) {
  if (!validSlugs.includes(params.slug)) {
    notFound()
  }

  const page = await getMdxBySlug(params.slug)

  if (!page) {
    notFound()
  }

  // Convert slug to title case for display
  const title = params.slug
    .split('-')
    .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

  return (
    <PageLayout title={title}>
      {page.content}
    </PageLayout>
  )
}

// Generate all valid static paths at build time
export async function generateStaticParams() {
  return validSlugs.map((slug) => ({
    slug,
  }))
}