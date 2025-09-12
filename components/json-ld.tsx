interface JsonLdProps {
  data: Record<string, unknown>;
}

export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data),
      }}
    />
  );
}

export function ArticleJsonLd({
  url,
  title,
  description,
  publishedTime,
  modifiedTime,
  authorName,
  images = [],
  keywords = []
}: {
  url: string
  title: string
  description: string
  publishedTime: string
  modifiedTime?: string
  authorName: string
  images?: string[]
  keywords?: string[]
}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: title,
          description: description,
          author: {
            '@type': 'Person',
            name: authorName,
          },
          image: images,
          datePublished: publishedTime,
          dateModified: modifiedTime || publishedTime,
          url: url,
          keywords: keywords,
          publisher: {
            '@type': 'Organization',
            name: 'Alat Lacak',
            logo: {
              '@type': 'ImageObject',
              url: 'https://www.alatlacak.com/logo.png'
            }
          },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': url,
          },
        }),
      }}
    />
  )
}
