import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type {
  ServiceItem,
  JobItem,
  CaseStudyItem,
  BlogPost,
} from "@/components/types";

interface SitemapProps {
  services: ServiceItem[];
  jobs: JobItem[];
  caseStudies: CaseStudyItem[];
  posts: BlogPost[];
}

export default function Sitemap({
  services,
  jobs,
  caseStudies,
  posts,
}: SitemapProps) {
  const mainPages = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Why Choose Us", href: "/why-choose-us" },
    { label: "Our Vision", href: "/our-vision" },
    { label: "Our Mission", href: "/our-mission" },
    { label: "Our Team", href: "/team" },
    { label: "Our Clients", href: "/our-clients" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Pricing", href: "/pricing" },
    { label: "Careers", href: "/careers" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-conditions" },
  ];

  const groups = [
    { title: "Main Pages", links: mainPages },
    {
      title: "Services",
      links: [
        { label: "All Services", href: "/services" },
        ...services.map((s) => ({
          label: s.title,
          href: `/services/${s.slug}`,
        })),
      ],
    },
    {
      title: "Jobs & Case Studies",
      links: [
        { label: "All Jobs", href: "/jobs" },
        ...jobs.map((j) => ({ label: j.title, href: j.href })),
        { label: "All Case Studies", href: "/case-studies" },
        ...caseStudies.map((c) => ({
          label: c.title,
          href: `/case-studies/${c.slug}`,
        })),
      ],
    },
    {
      title: "Blog & Insights",
      links: [
        { label: "All Articles", href: "/blog" },
        ...posts.map((p) => ({ label: p.title, href: `/blog/${p.slug}` })),
      ],
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {groups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-slate-200/80 bg-[#f8fafc] p-6 space-y-4"
            >
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  {group.title}
                </h2>
                <span className="mt-1.5 block w-8 h-0.5 bg-[#0f766e] rounded-full" />
              </div>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="group flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-600 hover:text-[#0f766e] transition-colors"
                    >
                      <ArrowRight className="w-3.5 h-3.5 text-[#0f766e]/60 group-hover:translate-x-0.5 transition-transform shrink-0" />
                      <span className="truncate">{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
