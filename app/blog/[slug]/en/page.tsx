import { redirect } from 'next/navigation';
import { getPostBySlug, getAllPosts } from '@/lib/posts';
import BlogPost from '../BlogPost';

// Force static generation for blog posts
export const dynamic = 'force-static';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug, 'en');

  if (!post) {
    return { title: 'Post Not Found' };
  }

  const canonicalUrl = `https://www.alatlacak.com/blog/${post.slug}/en`;
  const enUrl = canonicalUrl;
  const idUrl = `https://www.alatlacak.com/blog/${post.slug}`;
  const postWithThumbnail = post as typeof post & { thumbnail?: string };
  const ogImageUrl = postWithThumbnail.thumbnail
    ? postWithThumbnail.thumbnail
    : `https://www.alatlacak.com/api/og?url=${encodeURIComponent(`/blog/${post.slug}/en`)}`;

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        id: idUrl,
        en: enUrl,
        'x-default': idUrl,
      },
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
      url: canonicalUrl,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [ogImageUrl],
    },
  };
}

export default async function BlogPostEnglishPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug, 'en');

  if (!post) {
    // fallback to Indonesian version route if English file doesn't exist
    redirect(`/blog/${slug}`);
  }

  return <BlogPost slug={slug} locale={'en'} />;
}