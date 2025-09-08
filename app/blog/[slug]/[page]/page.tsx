import { redirect } from "next/navigation";

import { Metadata } from 'next';

interface PageProps {
  params: Promise<{
    slug: string;
    page: string;
  }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `Page ${page} - Blog`
  };
}

export default async function Page({ params, searchParams }: PageProps) {
  const { slug, page } = await params;
  const sp = await searchParams;
  return redirect(`/blog/${slug}?page=${page}${sp.q ? `&q=${sp.q}` : ''}`);
}
