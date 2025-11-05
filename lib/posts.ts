import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'content/blog');

export type Locale = 'id' | 'en';

export interface Post {
  slug: string;
  lang?: Locale;
  title: string;
  date: string;
  author: string;
  tags: string[];
  excerpt: string;
  content: string;
  preserveSlug?: boolean;
  thumbnail?: string;
  draft?: boolean;
}

export function getAllPosts(locale?: Locale): Post[] {
  const fileNames = fs.readdirSync(postsDirectory);
  
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith('.mdx'))
    .map((fileName) => {
      // Extract slug and language from filename
      // Format: slug.lang.mdx or slug.mdx
      const langMatch = fileName.match(/\.(id|en)\.mdx$/);
      const slug = langMatch 
        ? fileName.replace(/\.(id|en)\.mdx$/, '')
        : fileName.replace(/\.mdx$/, '');
      
      const lang = langMatch ? (langMatch[1] as Locale) : 'id';
      
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      return {
        slug,
        lang,
        title: data.title,
        date: data.date,
        author: data.author,
        tags: data.tags || [],
        excerpt: data.excerpt,
        content,
        thumbnail: data.thumbnail,
        draft: data.draft === true,
      };
    })
    .filter((post) => !post.draft); // Filter out draft posts

  // Filter by locale if provided, else return all
  const filtered = locale 
    ? allPostsData.filter((post) => post.lang === locale)
    : allPostsData;

  return filtered.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string, locale: Locale = 'id'): Post | null {
  try {
    const baseSlug = slug.split('?')[0];
    
    // Try with locale suffix first, then fallback to default
    const possibleFiles = [
      `${baseSlug}.${locale}.mdx`,
      ...(locale === 'id' ? [`${baseSlug}.mdx`] : []) // Only try .mdx for Indonesian
    ];

    for (const fileName of possibleFiles) {
      const fullPath = path.join(postsDirectory, fileName);
      
      if (fs.existsSync(fullPath)) {
        const fileContents = fs.readFileSync(fullPath, 'utf8');
        const { data, content } = matter(fileContents);
        
        // Detect language from filename
        const lang = fileName.includes('.id.') ? 'id' : 
                    fileName.includes('.en.') ? 'en' : 'id';
        
        // Skip draft posts
        if (data.draft === true) {
          return null;
        }
        
        // Special handling for paginated content
        const isPaginatedContent = ["daftar-top-tiktok", "daftar-top-youtube", "daftar-top-youtuber", "daftar-top-instagram"].includes(baseSlug);
        
        return {
          slug: baseSlug,
          lang,
          title: data.title,
          date: data.date,
          author: data.author,
          tags: data.tags || [],
          excerpt: data.excerpt,
          content,
          preserveSlug: isPaginatedContent,
          thumbnail: data.thumbnail,
          draft: false,
        };
      }
    }
    
    return null;
  } catch {
    return null;
  }
}

export function getPostLocales(slug: string): Locale[] {
  const locales: Locale[] = [];
  const baseSlug = slug.split('?')[0];
  
  const possibleFiles = [
    { fileName: `${baseSlug}.id.mdx`, locale: 'id' as Locale },
    { fileName: `${baseSlug}.en.mdx`, locale: 'en' as Locale },
    { fileName: `${baseSlug}.mdx`, locale: 'id' as Locale }, // fallback
  ];
  
  possibleFiles.forEach(({ fileName, locale }) => {
    const fullPath = path.join(postsDirectory, fileName);
    if (fs.existsSync(fullPath) && !locales.includes(locale)) {
      // Check if the post is not a draft
      try {
        const fileContents = fs.readFileSync(fullPath, 'utf8');
        const { data } = matter(fileContents);
        if (data.draft !== true) {
          locales.push(locale);
        }
      } catch {
        // If we can't read the file, skip it
      }
    }
  });
  
  return locales;
}

export function getPostsByTag(tag: string, locale?: Locale): Post[] {
  const allPosts = getAllPosts(locale);
  return allPosts.filter((post) => post.tags.includes(tag));
}

export function getAllTags(locale?: Locale): string[] {
  const allPosts = getAllPosts(locale);
  const tags = allPosts.flatMap((post) => post.tags);
  return [...new Set(tags)].sort();
}
