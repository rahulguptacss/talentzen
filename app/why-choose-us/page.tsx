import PageHeader from "@/components/section/PageHeader";
import WhyChoose from "@/components/section/WhyChoose";
import Process from "@/components/section/Process";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export default function WhyChooseUsPage() {
  const template =
    siteData.categories.Recruitment.templateComponents["template-1"];
  const page = template.pages.whyChoose;
  const sections = template.sections;

  return (
    <>
      <PageHeader
        title={page.title}
        subtitle={page.subtitle}
        current={page.current}
      />
      <WhyChoose data={sections.whyChoose} />
      <Process data={sections.process} />
    </>
  );
}
