import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import rehypeSlug from 'rehype-slug';
import fs from 'fs/promises';
import path from 'path';
import matter from 'gray-matter';
import PhoneTable from '@/components/PhoneTable';
import PhoneTableFromJson from '@/components/mdx/PhoneTableFromJson';
import DataTableFromJson from '@/components/mdx/DataTableFromJson';
import TikTokTableFromJson from '@/components/mdx/TikTokTableFromJson';
import YouTubeTableFromJson from '@/components/mdx/YouTubeTableFromJson';
import InstagramTableFromJson from '@/components/mdx/InstagramTableFromJson';
import type { Post } from '@/types/post';

const components = {
  PhoneTable,
  PhoneTableFromJson,
  DataTableFromJson,
  TikTokTableFromJson,
  YouTubeTableFromJson,
  InstagramTableFromJson,
};

export async function getMdxBySlug(slug: string): Promise<Post | null> {
  const contentDir = path.join(process.cwd(), 'content');
  const filePath = path.join(contentDir, `${slug}.mdx`);
  
  try {
    const source = await fs.readFile(filePath, 'utf8');
    const { data, content } = matter(source);
    
    return {
      ...(data as Omit<Post, 'slug' | 'content'>),
      slug,
      content: <MDXContent source={content} />
    };
  } catch {
    return null;
  }
}

// Function to get all static pages for SSG
export async function getAllStaticPages(): Promise<string[]> {
  const contentDir = path.join(process.cwd(), 'content');
  const files = await fs.readdir(contentDir);
  
  return files
    .filter(file => file.endsWith('.mdx'))
    .map(file => file.replace('.mdx', ''));
}

export async function serializeMDX(source: string) {
  return source;
}

export function MDXContent({ source }: { source: string }) {
  return (
    <MDXRemote
      source={source}
      components={components}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [rehypeHighlight, rehypeSlug],
        },
      }}
    />
  );
}
