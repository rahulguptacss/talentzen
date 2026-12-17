import { notFound } from "next/navigation";
import JobDetail from "@/components/section/JobDetail";
import rawData from "@/components/data/data.json";
import type { SiteData } from "@/components/types";

const siteData = rawData as SiteData;

export async function generateStaticParams() {
  const jobs =
    siteData.categories.Recruitment.templateComponents["template-1"].sections
      .careers.jobs;
  return jobs.map((job) => ({ id: job.id }));
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const jobs =
    siteData.categories.Recruitment.templateComponents["template-1"].sections
      .careers.jobs;
  const job = jobs.find((j) => j.id === id);

  if (!job) notFound();

  const relatedJobs = jobs.filter((j) => j.id !== id).slice(0, 3);

  return <JobDetail job={job} relatedJobs={relatedJobs} />;
}
