import { notFound } from "next/navigation";
import CaseStudyDetail from "@/components/section/CaseStudyDetail";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export async function generateStaticParams() {
  const items =
    siteData.categories.Recruitment.templateComponents["template-1"].sections
      .caseStudies.items;
  return items.map((item) => ({ slug: item.slug }));
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const items =
    siteData.categories.Recruitment.templateComponents["template-1"].sections
      .caseStudies.items;
  const item = items.find((c) => c.slug === slug);

  if (!item) notFound();

  const related = items.filter((c) => c.slug !== slug).slice(0, 2);

  return <CaseStudyDetail item={item} related={related} />;
}
