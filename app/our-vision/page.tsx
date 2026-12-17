import PageHeader from "@/components/section/PageHeader";
import Vision from "@/components/section/Vision";
import Process from "@/components/section/Process";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export default function OurVisionPage() {
  const template =
    siteData.categories.Recruitment.templateComponents["template-1"];
  const page = template.pages.vision;
  const sections = template.sections;

  return (
    <>
      <PageHeader
        title={page.title}
        subtitle={page.subtitle}
        current={page.current}
      />
      <Vision data={sections.vision} />
      <Process data={sections.process} />
    </>
  );
}
