import PageHeader from "@/components/section/PageHeader";
import Team from "@/components/section/Team";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export default function TeamPage() {
  const template =
    siteData.categories.Recruitment.templateComponents["template-1"];
  const page = template.pages.team;
  const sections = template.sections;

  return (
    <>
      <PageHeader
        title={page.title}
        subtitle={page.subtitle}
        current={page.current}
      />
      <Team data={sections.team} />
    </>
  );
}
