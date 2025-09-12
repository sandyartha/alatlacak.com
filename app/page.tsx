import CTABanner from "@/components/cta-banner";
import FAQ from "@/components/faq";
import Features from "@/components/features";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import HLRLookup from "@/components/hlr-lookup";
import { Navbar } from "@/components/navbar";
import Testimonials from "@/components/testimonials";
import Section from "@/components/section";
import CardPost from "@/components/card-post";
import { getAllPosts } from "@/lib/posts";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Metadata } from "next";
import JsonLd from "@/components/json-ld";

export const metadata: Metadata = {
  title: "Alat Lacak - Cek Lokasi Nomor & HLR, Operator",
  description: "Cek nomor HLR, lokasi, dan operator dengan mudah. Dapatkan informasi alamat lengkap tentang nomor telepon seluler di Indonesia.",
  alternates: {
    canonical: "https://www.alatlacak.com",
  },
  openGraph: {
    title: "Alat Lacak - Cek Lokasi Nomor & HLR, Operator",
    description: "Cek nomor HLR, lokasi, dan operator dengan mudah. Dapatkan informasi alamat lengkap tentang nomor telepon seluler di Indonesia.",
    url: "https://alatlacak.com",
    siteName: "Alat Lacak",
    locale: "id_ID",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function Home() {
  const latestPosts = getAllPosts().slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Alat Lacak",
    url: "https://alatlacak.com",
    description: "Cek nomor HLR, lokasi, dan operator dengan mudah. Dapatkan informasi alamat lengkap tentang nomor telepon seluler di Indonesia.",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://www.alatlacak.com?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    },
    creator: {
      "@type": "Organization",
      name: "Alat Lacak",
      url: "https://alatlacak.com",
      logo: {
        "@type": "ImageObject",
        url: "https://www.alatlacak.com/android-chrome-512x512.png"
      }
    }
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main className="pt-16 xs:pt-20 sm:pt-24">
        <Hero />
        <HLRLookup />
        <Features />
        
        {/* Artikel Terbaru */}
        <Section id="blog" background="muted">
          <div className="text-center mb-12">
            <h3 className="text-3xl xs:text-4xl sm:text-5xl font-bold tracking-tight">
              Artikel Terbaru
            </h3>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Dapatkan update seputar cek nomor HLR, cek lokasi nomor, asal operator,
              dan penggunaan layanan yang efektif.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {latestPosts.map((post) => (
              <CardPost key={post.slug} post={post} />
            ))}
          </div>
          
          <div className="text-center">
            <Button asChild size="lg" className="rounded-full">
              <Link href="/blog">
                Lihat Semua Artikel <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Section>
        
        {/* <Pricing /> */}
        <FAQ />
        <Testimonials />
        <CTABanner />
        <Footer />
      </main>
    </>
  );
}
