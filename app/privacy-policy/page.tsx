import { getMdxBySlug } from '@/lib/mdx';
import PageLayout from '@/components/layouts/page-layout';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getMdxBySlug('privacy-policy');
  
  if (!page) {
    return {
      title: 'Privacy Policy - AlatLacak.com',
      description: 'Privacy Policy page not found',
    };
  }

  return {
    title: page.title,
    description: page.description,
    openGraph: {
      title: page.title,
      description: page.description,
      url: 'https://www.alatlacak.com/privacy-policy',
    },
  };
}

export default async function PrivacyPolicyPage() {
  const page = await getMdxBySlug('privacy-policy');

  if (!page) {
    return <div>Page not found</div>;
  }

  return (
    <PageLayout title={page.title}>
      {page.content}
    </PageLayout>
  );
}
