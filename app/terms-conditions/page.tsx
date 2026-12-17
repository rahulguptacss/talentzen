import PageHeader from "@/components/section/PageHeader";
import PolicyView from "@/components/section/PolicyView";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export default function TermsConditionsPage() {
  const template =
    siteData.categories.Recruitment.templateComponents["template-1"];
  const page = template.pages.termsConditions;
  const sections = template.sections;

  return (
    <>
      <PageHeader
        title={page.title}
        subtitle={page.subtitle}
        current={page.current}
      />
      <PolicyView data={sections.termsConditions} />
    </>
  );
}
