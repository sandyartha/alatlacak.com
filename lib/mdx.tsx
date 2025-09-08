import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import rehypeSlug from 'rehype-slug';
import PhoneTable from '@/components/PhoneTable';
import PhoneTableFromJson from '@/components/mdx/PhoneTableFromJson';
import DataTableFromJson from '@/components/mdx/DataTableFromJson';

const components = {
  PhoneTable,
  PhoneTableFromJson,
  DataTableFromJson,
};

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
