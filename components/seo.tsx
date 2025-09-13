import { Metadata } from 'next';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  openGraph?: {
    type?: string;
    url?: string;
    title?: string;
    description?: string;
    images?: Array<{
      url: string;
      width?: number;
      height?: number;
      alt?: string;
    }>;
  };
  twitter?: {
    handle?: string;
    site?: string;
    cardType?: string;
  };
  additionalMetaTags?: Array<{
    name: string;
    content: string;
  }>;
}

export function generateMetadata({
  title = 'AlatLacak - Cek Lokasi Nomor HLR & Operator',
  description = 'Layanan cek nomor HLR untuk menampilkan perkiraan lokasi registrasi kartu SIM dan asal operator di Indonesia.',
  canonical,
  openGraph,
  twitter,
  additionalMetaTags = [],
}: SEOProps): Metadata {
  const defaultOpenGraph = {
    type: 'website' as const,
    url: canonical || 'https://www.alatlacak.com',
    title,
    description,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
    ...openGraph,
  };

  const defaultTwitter = {
    handle: '@alatlacak_com',
    site: '@alatlacak_com',
    cardType: 'summary_large_image' as const,
    ...twitter,
  };

  return {
    title,
    description,
    openGraph: defaultOpenGraph,
    twitter: defaultTwitter,
    other: additionalMetaTags.reduce((acc, tag) => {
      acc[tag.name] = tag.content;
      return acc;
    }, {} as Record<string, string>),
  };
}

// Legacy component for backward compatibility
const SEO = () => null;
export default SEO;
