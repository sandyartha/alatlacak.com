import { Navbar } from "@/components/navbar";
import Footer from "@/components/footer";
import Section from "@/components/section";
import { getPostBySlug, getAllPosts } from "@/lib/posts";
import { serializeMDX, MDXContent } from "@/lib/mdx";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, Tag, ArrowLeft, BookOpen, Type } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { notFound } from "next/navigation";
import DateFormatter from "@/components/date-formatter";
import { getReadingStats } from "@/lib/reading-time";
import { ArticleJsonLd } from "@/components/json-ld";

// Force static generation for blog posts
export const dynamic = 'force-static';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
  searchParams: Promise<{
    page?: string;
    q?: string;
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
  const post = getPostBySlug(slug);
  
  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  const canonicalUrl = `https://www.alatlacak.com/blog/${post.slug}`;
  
  // Generate OG image URL - only if no manual thumbnail is provided
  const postWithThumbnail = post as typeof post & { thumbnail?: string };
  const ogImageUrl = postWithThumbnail.thumbnail 
    ? postWithThumbnail.thumbnail 
    : `https://www.alatlacak.com/api/og?url=${encodeURIComponent(`/blog/${post.slug}`)}`;

  return {
    title: `${post.title} - Blog Cek Nomor HLR`,
    description: post.excerpt,
    alternates: {
      canonical: canonicalUrl,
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

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  
  if (!post) {
    notFound();
  }

  const mdxSource = await serializeMDX(post.content);
  const allPosts = getAllPosts();
  const relatedPosts = allPosts
    .filter((p) => p.slug !== post.slug && p.tags.some((t) => post.tags.includes(t)))
    .slice(0, 3);

  // Generate OG image URL for JSON-LD
  const postWithThumbnail = post as typeof post & { thumbnail?: string };
  const ogImageUrl = postWithThumbnail.thumbnail 
    ? postWithThumbnail.thumbnail 
    : `https://www.alatlacak.com/api/og?url=${encodeURIComponent(`/blog/${post.slug}`)}`;

  return (
    <>
      <ArticleJsonLd
        url={`https://www.alatlacak.com/blog/${post.slug}`}
        title={post.title}
        description={post.excerpt}
        publishedTime={post.date}
        authorName={post.author}
        images={[ogImageUrl]}
        keywords={post.tags}
      />
      <Navbar />
      <main className="pt-16 xs:pt-20 sm:pt-24">
        <Section>
          <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            <Button variant="ghost" asChild className="mb-6">
              <Link href="/blog">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Kembali ke Blog
              </Link>
            </Button>

            {/* Article Header */}
            <div className="mb-8">
              <h1 className="text-4xl xs:text-5xl sm:text-6xl font-bold tracking-tight mb-6">
                {post.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <DateFormatter dateString={post.date} />
                </div>
                <span className="text-muted-foreground/40">•</span>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>{post.author}</span>
                </div>
                <span className="text-muted-foreground/40">•</span>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  <span>{getReadingStats(post.content).readingTime} menit baca</span>
                </div>
                <span className="text-muted-foreground/40">•</span>
                <div className="flex items-center gap-2">
                  <Type className="h-4 w-4" />
                  <span>{getReadingStats(post.content).words.toLocaleString()} kata</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    <Tag className="h-3 w-3 mr-1" />
                    {tag}
                  </Badge>
                ))}
              </div>

              <p className="text-xl text-muted-foreground">
                {post.excerpt}
              </p>
            </div>

            {/* Article Content */}
            <article className="prose prose-lg max-w-none dark:prose-invert [&_a]:text-blue-600 [&_a]:dark:text-blue-400 [&_a]:underline [&_a]:decoration-blue-600/30 [&_a]:dark:decoration-blue-400/30 [&_a]:underline-offset-2 [&_a]:hover:text-blue-700 [&_a]:dark:hover:text-blue-300 [&_a]:hover:decoration-blue-600/60 [&_a]:dark:hover:decoration-blue-400/60 [&_a]:transition-all [&_a]:duration-200">
              <MDXContent source={mdxSource} />
            </article>

            {relatedPosts.length > 0 && (
              <div className="mt-16 border-t border-border pt-12">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold mb-2">Artikel Terkait</h2>
                  <p className="text-muted-foreground">Baca artikel lain yang mungkin menarik untuk Anda</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {relatedPosts.map((rp) => (
                    <article key={rp.slug} className="group rounded-lg border border-border hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 overflow-hidden bg-card">
                      <div className="p-6">
                        <div className="flex items-center text-xs text-muted-foreground mb-3">
                          <Calendar className="h-3 w-3 mr-1" />
                          <DateFormatter dateString={rp.date} />
                          <span className="mx-2">•</span>
                          <User className="h-3 w-3 mr-1" />
                          <span>{rp.author}</span>
                        </div>
                        
                        <h3 className="text-lg font-semibold mb-3 line-clamp-2 group-hover:text-blue-500 transition-colors">
                          <Link href={`/blog/${rp.slug}`}>
                            {rp.title}
                          </Link>
                        </h3>
                        
                        {rp.excerpt && (
                          <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                            {rp.excerpt}
                          </p>
                        )}
                        
                        <div className="flex flex-wrap gap-1 mb-4">
                          {rp.tags.slice(0, 3).map((tag) => (
                            <Badge key={`${rp.slug}-${tag}`} variant="secondary" className="text-xs">
                              <Tag className="h-2 w-2 mr-1" />
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        
                        <Link 
                          href={`/blog/${rp.slug}`}
                          className="inline-flex items-center text-blue-500 hover:text-blue-400 text-sm font-medium transition-colors"
                        >
                          Baca selengkapnya
                          <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
