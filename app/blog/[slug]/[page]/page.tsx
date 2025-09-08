import { redirect } from "next/navigation";

interface PageProps {
  params: {
    slug: string;
    page: string;
  };
}

export default async function Page({ params }: PageProps) {
  const { slug, page } = params;
  return redirect(`/blog/${slug}?page=${page}`);
}
