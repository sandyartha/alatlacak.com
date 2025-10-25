import { getMdxBySlug } from '@/lib/mdx';
import PageLayout from '@/components/layouts/page-layout';
import type { Metadata } from 'next';

// Generate static params for SSG
export async function generateStaticParams() {
  return [{ slug: 'about' }];
}

// Generate metadata at build time
export async function generateMetadata(): Promise<Metadata> {
  const page = await getMdxBySlug('about');
  
  if (!page) {
    return {
      title: 'About Us - AlatLacak.com',
      description: 'About page not found',
    };
  }

  return {
    title: page.title,
    description: page.description,
    openGraph: {
      title: page.title,
      description: page.description,
      url: 'https://www.alatlacak.com/about',
    },
  };
}

// Static page component - will be pre-rendered at build time
export default async function AboutPage() {
  const page = await getMdxBySlug('about');

  if (!page) {
    return <div>Page not found</div>;
  }

  return (
    <PageLayout title={page.title}>
      {page.content}
    </PageLayout>
  );
}
