import { Navbar } from "@/components/navbar";
import Footer from "@/components/footer";
import Section from "@/components/section";
import { getPostBySlug, getAllPosts } from "@/lib/posts";
import { serializeMDX, MDXContent } from "@/lib/mdx";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, Tag, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { notFound } from "next/navigation";
import DateFormatter from "@/components/date-formatter";
import DataTableFromJson from "@/components/mdx/DataTableFromJson";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
  searchParams?: {
    page?: string;
    q?: string;
  };
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  
  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  const canonicalUrl = `https://alatlacak.com/blog/${post.slug}`;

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
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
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

  return (
    <>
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
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>{post.author}</span>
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
            <article itemScope itemType="https://schema.org/Article">
              <meta itemProp="datePublished" content={post.date} />
              <meta itemProp="author" content={post.author} />
              <div className="prose prose-lg max-w-none dark:prose-invert" itemProp="articleBody">
                <MDXContent source={mdxSource} />
              </div>

              {(slug === "samsung" || slug === "tiktok") && (
                <section className="mt-8">
                  <DataTableFromJson src={slug as "samsung" | "tiktok"} />
                </section>
              )}
            </article>

            {relatedPosts.length > 0 && (
              <div className="mt-14 border-t pt-10">
                <h2 className="text-2xl font-semibold mb-6">Artikel terkait</h2>
                <ul className="space-y-4">
                  {relatedPosts.map((rp) => (
                    <li key={rp.slug} className="group">
                      <Link href={`/blog/${rp.slug}`} className="text-lg font-medium text-primary group-hover:underline">
                        {rp.title}
                      </Link>
                      <div className="mt-1 text-sm text-muted-foreground flex flex-wrap items-center gap-3">
                        <DateFormatter dateString={rp.date} />
                        <span>•</span>
                        <span>{rp.author}</span>
                        <span>•</span>
                        <span className="flex flex-wrap gap-1">
                          {rp.tags.slice(0, 3).map((tag) => (
                            <Badge key={`${rp.slug}-${tag}`} variant="secondary">{tag}</Badge>
                          ))}
                        </span>
                      </div>
                      {rp.excerpt && (
                        <p className="mt-1 text-sm text-muted-foreground">{rp.excerpt}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
