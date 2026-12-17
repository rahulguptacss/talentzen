import PageHeader from "@/components/section/PageHeader";
import Mission from "@/components/section/Mission";
import Process from "@/components/section/Process";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export default function OurMissionPage() {
  const template =
    siteData.categories.Recruitment.templateComponents["template-1"];
  const page = template.pages.mission;
  const sections = template.sections;

  return (
    <>
      <PageHeader
        title={page.title}
        subtitle={page.subtitle}
        current={page.current}
      />
      <Mission data={sections.mission} />
      <Process data={sections.process} />
    </>
  );
}
