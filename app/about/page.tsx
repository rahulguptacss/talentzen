import PageHeader from "@/components/section/PageHeader";
import About from "@/components/section/About";
import WhyChoose from "@/components/section/WhyChoose";
import Process from "@/components/section/Process";
import Testimonials from "@/components/section/Testimonials";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export default function AboutPage() {
  const template =
    siteData.categories.Recruitment.templateComponents["template-1"];
  const page = template.pages.about;
  const sections = template.sections;

  return (
    <>
      <PageHeader
        title={page.title}
        subtitle={page.subtitle}
        current={page.current}
      />
      <About data={sections.about} />
      <WhyChoose data={sections.whyChoose} />
      <Process data={sections.process} />
      <Testimonials data={sections.testimonials} />
    </>
  );
}
