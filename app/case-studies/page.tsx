import PageHeader from "@/components/section/PageHeader";
import CaseStudies from "@/components/section/CaseStudies";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export default function CaseStudiesPage() {
  const template =
    siteData.categories.Recruitment.templateComponents["template-1"];
  const page = template.pages.caseStudies;
  const sections = template.sections;

  return (
    <>
      <PageHeader
        title={page.title}
        subtitle={page.subtitle}
        current={page.current}
      />
      <CaseStudies data={sections.caseStudies} showViewAll={false} />
    </>
  );
}
