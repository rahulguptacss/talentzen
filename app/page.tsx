import Hero from "@/components/section/Hero";
import About from "@/components/section/About";
import Statistics from "@/components/section/Statistics";
import Services from "@/components/section/Services";
import Industries from "@/components/section/Industries";
import WhyChoose from "@/components/section/WhyChoose";
import Process from "@/components/section/Process";
import Jobs from "@/components/section/Jobs";
import CaseStudies from "@/components/section/CaseStudies";
import Blog from "@/components/section/Blog";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export default function HomePage() {
  const sections =
    siteData.categories.Recruitment.templateComponents["template-1"].sections;

  return (
    <>
      <Hero data={sections.hero} />
      <About data={sections.about} />
      <Statistics data={sections.statistics} />
      <Services data={sections.services} />
      <Industries data={sections.industries} />
      <WhyChoose data={sections.whyChoose} />
      <Process data={sections.process} />
      <Jobs data={sections.careers} />
      <CaseStudies data={sections.caseStudies} />
      <Blog data={sections.blog} limit={3} />
    </>
  );
}
