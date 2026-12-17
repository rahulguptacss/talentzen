import PageHeader from "@/components/section/PageHeader";
import Clients from "@/components/section/Clients";
import Statistics from "@/components/section/Statistics";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export default function OurClientsPage() {
  const template =
    siteData.categories.Recruitment.templateComponents["template-1"];
  const page = template.pages.clients;
  const sections = template.sections;

  return (
    <>
      <PageHeader
        title={page.title}
        subtitle={page.subtitle}
        current={page.current}
      />
      <Clients data={sections.clients} />
      <Statistics data={sections.statistics} />
    </>
  );
}
