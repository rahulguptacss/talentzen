import React from "react";
import Link from "next/link";
import { ArrowRight, Bookmark, MapPin, Layers, Calendar } from "lucide-react";
import type { CareersData } from "@/components/types";

interface CareersProps {
  data: CareersData;
  showViewAll?: boolean;
}

export default function Careers({ data, showViewAll = true }: CareersProps) {
  return (
    <section className="py-16 bg-[#f8fafc] border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <span className="inline-block rounded-full bg-[#ccfbf1] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0f766e]">
              {data.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900">
              {data.title}
            </h2>
            {data.subtitle && (
              <p className="text-sm text-slate-600">{data.subtitle}</p>
            )}
          </div>

          {showViewAll && data.viewAllLabel && data.viewAllHref && (
            <Link
              href={data.viewAllHref}
              className="inline-flex items-center gap-2 rounded-lg border border-[#0f766e] px-5 py-2.5 text-sm font-semibold text-[#0f766e] hover:bg-[#0f766e] hover:text-white transition-all shrink-0 self-start sm:self-auto"
            >
              <span>{data.viewAllLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* 3x2 Job Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.jobs.map((job, idx) => {
            const isTealBadge = idx % 2 === 0;
            return (
              <div
                key={job.id}
                className="group bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:border-[#0f766e] hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3.5">
                  {/* Company Row */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0 ${
                          isTealBadge
                            ? "bg-[#0f766e] text-white"
                            : "bg-[#ccfbf1] text-[#0f766e]"
                        }`}
                      >
                        {job.initials}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-slate-800">
                        {job.company}
                      </span>
                    </div>
                    <Bookmark className="w-4 h-4 text-slate-400 group-hover:text-[#0f766e] transition-colors" />
                  </div>

                  {/* Job Title */}
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-[#0f766e] transition-colors leading-snug">
                    {job.title}
                  </h3>

                  {/* Location + Type Pill */}
                  <div className="flex items-center gap-3 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {job.location}
                    </span>
                    <span className="text-slate-300">|</span>
                    <span className="rounded-full bg-[#ccfbf1] px-2.5 py-0.5 text-[11px] font-bold text-[#0f766e]">
                      {job.type}
                    </span>
                  </div>

                  {/* Salary + Posted */}
                  <div className="flex items-center gap-4 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                      <Layers className="w-3.5 h-3.5 text-slate-400" />
                      {job.salary}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-slate-500">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {job.posted}
                    </span>
                  </div>
                </div>

                {/* Bottom Link */}
                <div className="pt-2 border-t border-slate-100">
                  <Link
                    href={job.href}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0f766e] group-hover:gap-2.5 transition-all"
                  >
                    <span>{job.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
