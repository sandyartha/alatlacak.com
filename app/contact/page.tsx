import { getMdxBySlug } from '@/lib/mdx';
import PageLayout from '@/components/layouts/page-layout';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getMdxBySlug('contact');
  
  if (!page) {
    return {
      title: 'Contact Us - AlatLacak.com',
      description: 'Contact page not found',
    };
  }

  return {
    title: page.title,
    description: page.description,
    openGraph: {
      title: page.title,
      description: page.description,
      url: 'https://www.alatlacak.com/contact',
    },
  };
}

export default async function ContactPage() {
  const page = await getMdxBySlug('contact');

  if (!page) {
    return <div>Page not found</div>;
  }

  return (
    <PageLayout title={page.title}>
      {page.content}
    </PageLayout>
  );
}
