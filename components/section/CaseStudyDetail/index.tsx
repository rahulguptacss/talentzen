import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Target,
  Layers,
  Users,
  Search,
  ClipboardCheck,
  Handshake,
  Briefcase,
  Building2,
  Calendar,
  Zap,
  Sparkles,
  Mail,
  Link2,
  Mountain,
} from "lucide-react";
import type { CaseStudyItem } from "@/components/types";

interface CaseStudyDetailProps {
  item: CaseStudyItem;
  related: CaseStudyItem[];
}

export default function CaseStudyDetail({
  item,
  related,
}: CaseStudyDetailProps) {
  const allItems = [item, ...related];

  const solutionCards = [
    {
      title: "Targeted Sourcing",
      description:
        "Focused outreach to engage qualified, relevant talent.",
      icon: Target,
    },
    {
      title: "Structured Assessment",
      description:
        "A consistent, skills-based evaluation process to identify the right fit.",
      icon: Layers,
    },
    {
      title: "Seamless Onboarding",
      description:
        "A coordinated handover to help new hires integrate quickly and effectively.",
      icon: Users,
    },
  ];

  const approachSteps = [
    {
      title: "Discover",
      description: "Align on hiring needs, team goals, and the skills required.",
      icon: Search,
    },
    {
      title: "Source",
      description: "Proactively find and engage qualified candidates.",
      icon: Users,
    },
    {
      title: "Evaluate",
      description: "Assess technical skills, experience, and team fit.",
      icon: ClipboardCheck,
    },
    {
      title: "Hire",
      description:
        "Present the best candidates, support decision-making, and manage onboarding.",
      icon: Handshake,
    },
  ];

  const outcomeCards = [
    {
      title: "Stronger Talent Pipeline",
      description:
        "A qualified and engaged pipeline for current and future hiring needs.",
      icon: Sparkles,
    },
    {
      title: "Better Role Alignment",
      description:
        "Candidates who meet the technical requirements and fit the team and culture.",
      icon: Layers,
    },
    {
      title: "Streamlined Hiring",
      description:
        "A smooth and efficient hiring experience from search to onboarding.",
      icon: Zap,
    },
  ];

  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Slash Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-500"
        >
          <Link href="/" className="text-[#0f766e] hover:underline">
            Home
          </Link>
          <span className="text-slate-400">/</span>
          <Link href="/case-studies" className="text-[#0f766e] hover:underline">
            Case Studies
          </Link>
          <span className="text-slate-400">/</span>
          <span className="text-slate-800 font-semibold truncate">
            {item.title}
          </span>
        </nav>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Main Content */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-3">
              <span className="inline-block rounded-full bg-[#ccfbf1] px-3.5 py-1 text-xs font-bold text-[#0f766e]">
                {item.industry}
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                {item.title}
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.summary}
              </p>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-[240px] sm:h-[360px] object-cover object-top"
              />
            </div>

            {/* Project Overview */}
            <div className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 border-l-4 border-[#0f766e] pl-3">
                Project Overview
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                TalentZen partnered with {item.client} to build a
                high-performing team that could support their next phase of
                growth. The goal was to quickly identify, attract, and hire
                specialized talent while ensuring a strong fit for the
                company&apos;s culture and long-term plans.
              </p>
            </div>

            {/* The Challenge */}
            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 border-l-4 border-[#0f766e] pl-3">
                The Challenge
              </h2>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#eef7f6] text-[#0f766e] flex items-center justify-center shrink-0">
                  <Mountain className="w-6 h-6" />
                </div>
                <ul className="space-y-1.5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0f766e] mt-2 shrink-0" />
                    <span>{item.challenge || item.summary}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0f766e] mt-2 shrink-0" />
                    <span>
                      Find specialized talent in a competitive market within{" "}
                      {item.timeline || "a tight timeline"}.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0f766e] mt-2 shrink-0" />
                    <span>
                      Ensure strong technical capability and cultural fit for
                      long-term success.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Our Solution */}
            <div className="space-y-4">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 border-l-4 border-[#0f766e] pl-3">
                Our Solution
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {solutionCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.title}
                      className="rounded-xl bg-[#eef7f6] border border-[#0f766e]/10 p-4 space-y-2"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-5 h-5 text-[#0f766e] shrink-0" />
                        <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                          {card.title}
                        </h3>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recruitment Approach */}
            <div className="space-y-5">
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 border-l-4 border-[#0f766e] pl-3">
                  Recruitment Approach
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
                  A focused, end-to-end recruitment process designed to deliver
                  the right talent, efficiently and at scale.
                </p>
              </div>

              <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="hidden lg:block absolute top-6 left-[12%] right-[12%] h-px bg-[#0f766e]/30 z-0" />
                {approachSteps.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.title}
                      className="relative z-10 text-center space-y-2"
                    >
                      <div className="w-12 h-12 rounded-full bg-[#0f766e] text-white flex items-center justify-center mx-auto shadow-sm">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {step.title}
                      </h3>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* The Outcome */}
            <div className="space-y-4">
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 border-l-4 border-[#0f766e] pl-3">
                  The Outcome
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
                  A stronger, more capable team positioned to support{" "}
                  {item.client}&apos;s continued growth.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {outcomeCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.title}
                      className="rounded-xl bg-[#eef7f6] border border-[#0f766e]/10 p-4 space-y-2"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-5 h-5 text-[#0f766e] shrink-0" />
                        <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                          {card.title}
                        </h3>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Case Study Overview */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3.5">
              <h3 className="text-base font-extrabold text-slate-900">
                Case Study Overview
              </h3>
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between py-1 border-b border-slate-100">
                  <span className="inline-flex items-center gap-2 text-slate-500">
                    <Building2 className="w-4 h-4 text-[#0f766e]" />
                    Industry:
                  </span>
                  <span className="font-bold text-slate-900">
                    {item.industry}
                  </span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-slate-100">
                  <span className="inline-flex items-center gap-2 text-slate-500">
                    <Briefcase className="w-4 h-4 text-[#0f766e]" />
                    Impact:
                  </span>
                  <span className="font-bold text-slate-900">
                    {item.metric} {item.metricLabel}
                  </span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-slate-100">
                  <span className="inline-flex items-center gap-2 text-slate-500">
                    <Target className="w-4 h-4 text-[#0f766e]" />
                    Placements:
                  </span>
                  <span className="font-bold text-slate-900">
                    {item.rolesPlaced || "15+ Hires"}
                  </span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="inline-flex items-center gap-2 text-slate-500">
                    <Calendar className="w-4 h-4 text-[#0f766e]" />
                    Timeline:
                  </span>
                  <span className="font-bold text-slate-900">
                    {item.timeline || "6 Weeks"}
                  </span>
                </div>
              </div>
            </div>

            {/* Explore Case Studies */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
              <h3 className="text-base font-extrabold text-slate-900">
                Explore Case Studies
              </h3>
              <div className="space-y-2.5">
                {allItems.map((cs) => {
                  const active = cs.slug === item.slug;
                  return (
                    <Link
                      key={cs.slug}
                      href={`/case-studies/${cs.slug}`}
                      className={`flex items-center justify-between gap-3 p-2.5 rounded-xl border transition-all ${
                        active
                          ? "border-[#0f766e] bg-[#eef7f6]"
                          : "border-slate-100 hover:border-[#0f766e]/40 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={cs.image}
                          alt={cs.title}
                          className="w-14 h-11 rounded-lg object-cover shrink-0"
                        />
                        <span className="text-xs font-bold text-slate-900 line-clamp-2">
                          {cs.title}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#0f766e] shrink-0" />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Need a Similar Hiring Solution? */}
            <div className="rounded-2xl bg-[#0f766e] text-white p-6 space-y-3.5 shadow-md">
              <h3 className="text-lg font-extrabold leading-snug">
                Need a Similar Hiring Solution?
              </h3>
              <p className="text-xs text-teal-100 leading-relaxed">
                Tell us about your hiring goals, and our team will recommend the
                right recruitment approach for your business.
              </p>
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-[#0f766e] hover:bg-[#eef7f6] transition-colors"
              >
                <span>Talk to Our Experts</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Share Case Study */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
              <h3 className="text-sm font-extrabold text-slate-900">
                Share Case Study
              </h3>
              <div className="flex items-center gap-2.5">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on LinkedIn"
                  className="w-9 h-9 rounded-lg bg-[#eef7f6] text-[#0f766e] font-extrabold text-xs flex items-center justify-center hover:bg-[#0f766e] hover:text-white transition-colors"
                >
                  in
                </a>
                <Link
                  href="/contact"
                  aria-label="Email"
                  className="w-9 h-9 rounded-lg bg-[#eef7f6] text-[#0f766e] flex items-center justify-center hover:bg-[#0f766e] hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </Link>
                <span
                  aria-label="Copy link"
                  className="w-9 h-9 rounded-lg bg-[#eef7f6] text-[#0f766e] flex items-center justify-center"
                >
                  <Link2 className="w-4 h-4" />
                </span>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Case Studies */}
        {related.length > 0 && (
          <div className="pt-8 border-t border-slate-200 space-y-5">
            <h2 className="text-xl font-extrabold text-slate-900 border-l-4 border-[#0f766e] pl-3">
              Related Case Studies
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/case-studies/${rel.slug}`}
                  className="group rounded-2xl border border-slate-200 bg-white p-4 hover:border-[#0f766e]/40 hover:shadow-md transition-all flex items-center gap-4"
                >
                  <img
                    src={rel.image}
                    alt={rel.title}
                    className="w-28 h-24 rounded-xl object-cover shrink-0"
                  />
                  <div className="space-y-1.5 min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#0f766e]">
                      {rel.industry}
                    </p>
                    <h3 className="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-[#0f766e] transition-colors line-clamp-1">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {rel.summary}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0f766e]">
                      <span>View Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
