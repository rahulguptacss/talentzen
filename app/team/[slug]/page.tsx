import { notFound } from "next/navigation";
import TeamDetail from "@/components/section/TeamDetail";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export async function generateStaticParams() {
  const members =
    siteData.categories.Recruitment.templateComponents["template-1"].sections
      .team.members;
  return members.map((m) => ({ slug: m.slug }));
}

export default async function TeamDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const members =
    siteData.categories.Recruitment.templateComponents["template-1"].sections
      .team.members;
  const member = members.find((m) => m.slug === slug);

  if (!member) notFound();

  return <TeamDetail member={member} />;
}
