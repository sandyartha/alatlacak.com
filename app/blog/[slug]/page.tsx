import { getPostBySlug, getAllPosts, type Locale } from "@/lib/posts";
import BlogPost from "./BlogPost";

// Force static generation for blog posts
export const dynamic = 'force-static';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
  searchParams: Promise<{
    page?: string;
    q?: string;
    lang?: string;
  }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { lang } = await searchParams;
  const locale = (lang === 'en' ? 'en' : 'id') as Locale;
  const post = getPostBySlug(slug, locale);
  
  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  const canonicalUrl = `https://www.alatlacak.com/blog/${post.slug}`;
  const enUrl = `https://www.alatlacak.com/blog/${post.slug}/en`;
  const idUrl = canonicalUrl;
  
  // Generate OG image URL - only if no manual thumbnail is provided
  const postWithThumbnail = post as typeof post & { thumbnail?: string };
  const ogImageUrl = postWithThumbnail.thumbnail 
    ? postWithThumbnail.thumbnail 
    : `https://www.alatlacak.com/api/og?url=${encodeURIComponent(`/blog/${post.slug}`)}`;

  return {
    title: `${post.title}`,
    description: post.excerpt,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        id: idUrl,
        en: enUrl,
        'x-default': canonicalUrl,
      },
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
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
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [ogImageUrl],
    },
  };
}

export default async function BlogPostPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { lang } = await searchParams;
  const locale = (lang === 'en' ? 'en' : 'id') as Locale;

  return <BlogPost slug={slug} locale={locale} />;
}
