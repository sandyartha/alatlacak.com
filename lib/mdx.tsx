import { MDXRemote } from 'next-mdx-remote/rsc';
import { serialize } from 'next-mdx-remote/serialize';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import rehypeSlug from 'rehype-slug';
import PhoneTable from '@/components/PhoneTable';
import PhoneTableFromJson from '@/components/mdx/PhoneTableFromJson';
import DataTableFromJson from '@/components/mdx/DataTableFromJson';

export async function serializeMDX(content: string) {
  return await serialize(content, {
    mdxOptions: {
      remarkPlugins: [remarkGfm],
      rehypePlugins: [rehypeHighlight, rehypeSlug],
    },
  });
}

export function MDXContent({ source }: { source: any }) {
  return (
    <MDXRemote
      {...source}
      components={{
        // Expose whitelisted components for MDX
        PhoneTable,
        PhoneTableFromJson,
        DataTableFromJson,
      }}
    />
  );
}
