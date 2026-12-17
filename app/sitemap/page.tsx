import PageHeader from "@/components/section/PageHeader";
import Sitemap from "@/components/section/Sitemap";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export default function SitemapPage() {
  const template =
    siteData.categories.Recruitment.templateComponents["template-1"];
  const page = template.pages.sitemap;
  const sections = template.sections;

  return (
    <>
      <PageHeader
        title={page.title}
        subtitle={page.subtitle}
        current={page.current}
      />
      <Sitemap
        services={sections.services.items}
        jobs={sections.careers.jobs}
        caseStudies={sections.caseStudies.items}
        posts={sections.blog.posts}
      />
    </>
  );
}
