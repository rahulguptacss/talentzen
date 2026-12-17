import { notFound } from "next/navigation";
import ServiceDetail from "@/components/section/ServiceDetail";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export async function generateStaticParams() {
  const services =
    siteData.categories.Recruitment.templateComponents["template-1"].sections
      .services.items;
  return services.map((item) => ({ slug: item.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const services =
    siteData.categories.Recruitment.templateComponents["template-1"].sections
      .services.items;
  const service = services.find((s) => s.slug === slug);

  if (!service) notFound();

  return <ServiceDetail service={service} allServices={services} />;
}
