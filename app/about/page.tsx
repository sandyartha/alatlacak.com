import { getMdxBySlug } from '@/lib/mdx';
import type { Metadata } from 'next';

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
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-6">{page.title}</h1>
        <div className="prose prose-lg max-w-none">
          {page.content}
        </div>
      </div>
    </div>
  );
}
