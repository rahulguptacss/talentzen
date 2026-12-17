import { notFound } from "next/navigation";
import BlogDetail from "@/components/section/BlogDetail";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export async function generateStaticParams() {
  const posts =
    siteData.categories.Recruitment.templateComponents["template-1"].sections
      .blog.posts;
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const posts =
    siteData.categories.Recruitment.templateComponents["template-1"].sections
      .blog.posts;
  const post = posts.find((p) => p.slug === slug);

  if (!post) notFound();

  return <BlogDetail post={post} allPosts={posts} />;
}
