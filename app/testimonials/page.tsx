import PageHeader from "@/components/section/PageHeader";
import Testimonials from "@/components/section/Testimonials";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export default function TestimonialsPage() {
  const template =
    siteData.categories.Recruitment.templateComponents["template-1"];
  const page = template.pages.testimonials;
  const sections = template.sections;

  return (
    <>
      <PageHeader
        title={page.title}
        subtitle={page.subtitle}
        current={page.current}
      />
      <Testimonials data={sections.testimonials} layout="grid" />
    </>
  );
}
