# OG Image Generator Integration

## Overview
OG Image Generator telah terintegrasi ke dalam metadata blog dan layout utama. Generator menggunakan design GitHub-like yang clean dan professional.

## Implementation

### 1. Blog Post Integration (`app/blog/[slug]/page.tsx`)

```typescript
export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  
  if (!post) {
    return { title: "Post Not Found" };
  }

  const canonicalUrl = `https://www.alatlacak.com/blog/${post.slug}`;
  
  // Generate OG image URL - only if no manual thumbnail is provided
  const ogImageUrl = post.thumbnail 
    ? post.thumbnail 
    : `/api/og?title=${encodeURIComponent(post.title)}`;

  return {
    title: `${post.title} - Blog Cek Nomor HLR`,
    description: post.excerpt,
    alternates: { canonical: canonicalUrl },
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
```

### 2. Layout Integration (`app/layout.tsx`)

```typescript
export const metadata: Metadata = {
  // ... other metadata
  openGraph: {
    type: "website",
    siteName: "AlatLacak",
    locale: "id_ID",
    url: "https://www.alatlacak.com",
    title: "AlatLacak.com - Cek Lokasi Nomor Berdasarkan HLR",
    description: "Cek lokasi nomor HLR dan asal operator. Perkiraan lokasi registrasi SIM, bukan GPS real-time.",
    images: [
      {
        url: "/api/og?title=AlatLacak.com%20-%20Cek%20Lokasi%20Nomor%20Berdasarkan%20HLR",
        width: 1200,
        height: 630,
        alt: "AlatLacak - Cek Nomor HLR",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AlatLacak.com - Cek Lokasi Nomor Berdasarkan HLR",
    description: "Cek lokasi nomor HLR dan asal operator. Perkiraan lokasi registrasi SIM, bukan GPS real-time.",
    images: ["/api/og?title=AlatLacak.com%20-%20Cek%20Lokasi%20Nomor%20Berdasarkan%20HLR"],
  },
};
```

## Usage

### Automatic OG Image Generation
Blog posts tanpa field `thumbnail` akan otomatis menggunakan OG image generator:

```markdown
---
title: "Judul Artikel"
date: 2025-01-01
author: "Penulis"
tags: [tag1, tag2]
excerpt: "Deskripsi artikel"
---
```

**Result**: `/api/og?title=Judul%20Artikel`

### Manual Thumbnail Override
Blog posts dengan field `thumbnail` akan menggunakan gambar manual:

```markdown
---
title: "Judul Artikel"
date: 2025-01-01
author: "Penulis"
tags: [tag1, tag2]
excerpt: "Deskripsi artikel"
thumbnail: /images/blog/custom-thumbnail.jpg
---
```

**Result**: `/images/blog/custom-thumbnail.jpg`

## API Endpoint

### `/api/og?title={title}`

**Parameters:**
- `title` (string): Judul artikel (URL encoded)

**Response:**
- **Type**: PNG image
- **Size**: 1200x630 pixels
- **Cache**: 1 tahun (31536000 detik)

**Example:**
```
/api/og?title=Cek%20Lokasi%20Nomor%20HP
/api/og?title=HLR%20Lookup%20Indonesia
/api/og?title=AlatLacak%20-%20Cek%20Nomor%20Gratis
```

## Design Features

### GitHub-like Design
- **Background**: White (#ffffff)
- **Logo**: Blue gradient dengan shadow
- **Typography**: Inter font dengan hierarchy
- **Layout**: Clean dan professional

### Visual Elements
- **Logo**: 80x80px dengan rounded corners
- **Title**: 48px bold, dark gray
- **Subtitle**: 20px medium, gray
- **Description**: 24px regular, dark gray
- **Features**: 18px dengan colored dots

### Features Display
- **Semua Operator**: Green dot (#10b981)
- **Real-time Data**: Blue dot (#3b82f6)
- **Gratis**: Orange dot (#f59e0b)

## SEO Benefits

### Social Media Sharing
- **Twitter**: Large image card
- **Facebook**: Rich link preview
- **LinkedIn**: Professional appearance
- **WhatsApp**: Image preview

### Performance
- **Edge Runtime**: < 100ms response time
- **Global CDN**: Vercel Edge Network
- **Caching**: 1 tahun cache
- **Scalable**: Handle high traffic

## Error Handling

### Fallback Image
Jika terjadi error, sistem akan menampilkan fallback image sederhana:

```typescript
// Fallback image
return new ImageResponse(
  (
    <div style={{
      height: '100%',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#ffffff',
      color: '#1f2937',
      fontSize: '48px',
      fontWeight: 'bold',
    }}>
      AlatLacak.com
    </div>
  ),
  {
    width: 1200,
    height: 630,
    headers: {
      'Cache-Control': 'public, max-age=3600',
      'Content-Type': 'image/png',
    },
  }
);
```

## Testing

### Local Development
```bash
# Test OG image generator
curl "http://localhost:3000/api/og?title=Test%20Title"

# Test blog post metadata
curl "http://localhost:3000/blog/daftar-top-instagram"
```

### Production
```bash
# Test OG image generator
curl "https://www.alatlacak.com/api/og?title=Test%20Title"

# Test blog post metadata
curl "https://www.alatlacak.com/blog/daftar-top-instagram"
```

## Best Practices

### 1. Title Optimization
- Gunakan judul yang menarik dan SEO-friendly
- Hindari karakter khusus yang perlu URL encoding
- Maksimal 60 karakter untuk hasil terbaik

### 2. Manual Thumbnail
- Gunakan gambar dengan rasio 1200x630
- Format PNG atau JPG
- Ukuran file < 1MB
- Optimasi untuk web

### 3. Performance
- OG image generator sudah di-cache 1 tahun
- Manual thumbnail akan di-cache oleh browser
- Gunakan CDN untuk gambar manual

## Troubleshooting

### Common Issues

1. **OG Image tidak muncul**
   - Check URL encoding pada title
   - Verify API endpoint berfungsi
   - Check console untuk error

2. **Manual thumbnail tidak digunakan**
   - Verify field `thumbnail` di frontmatter
   - Check path gambar benar
   - Verify file gambar ada

3. **Performance issues**
   - Check cache headers
   - Verify Edge Runtime
   - Monitor response time

### Debug Commands

```bash
# Check OG image generator
curl -I "http://localhost:3000/api/og?title=Test"

# Check blog metadata
curl -s "http://localhost:3000/blog/daftar-top-instagram" | grep -i "og:image"

# Check manual thumbnail
curl -I "http://localhost:3000/images/blog/instagram-top-100-2025.jpg"
```

## Conclusion

OG Image Generator telah terintegrasi dengan sempurna ke dalam sistem blog. Sistem ini memberikan:

- **Automatic**: OG image generator untuk semua blog post
- **Manual Override**: Thumbnail manual untuk post khusus
- **Performance**: Edge runtime dengan caching optimal
- **SEO**: Rich social media previews
- **Professional**: Design GitHub-like yang clean

Sistem ini siap untuk production dan dapat handle traffic tinggi dengan performa optimal.
