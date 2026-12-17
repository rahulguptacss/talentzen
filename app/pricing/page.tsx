import PageHeader from "@/components/section/PageHeader";
import Pricing from "@/components/section/Pricing";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export default function PricingPage() {
  const template =
    siteData.categories.Recruitment.templateComponents["template-1"];
  const page = template.pages.pricing;
  const sections = template.sections;

  return (
    <>
      <PageHeader
        title={page.title}
        subtitle={page.subtitle}
        current={page.current}
      />
      <Pricing data={sections.pricing} />
    </>
  );
}
