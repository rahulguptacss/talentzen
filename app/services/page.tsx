import PageHeader from "@/components/section/PageHeader";
import Services from "@/components/section/Services";
import Process from "@/components/section/Process";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export default function ServicesPage() {
  const template =
    siteData.categories.Recruitment.templateComponents["template-1"];
  const page = template.pages.services;
  const sections = template.sections;

  return (
    <>
      <PageHeader
        title={page.title}
        subtitle={page.subtitle}
        current={page.current}
      />
      <Services data={sections.services} showViewAll={false} />
      <Process data={sections.process} />
    </>
  );
}
