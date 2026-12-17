import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PolicyData } from "@/components/types";

interface PolicyViewProps {
  data: PolicyData;
}

export default function PolicyView({ data }: PolicyViewProps) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3">
          <div className="w-8 h-0.5 bg-[#0f766e] rounded-full" />
          <p className="text-xs font-bold uppercase tracking-widest text-[#0f766e]">
            {data.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900">
            {data.title}{" "}
            <span className="text-[#0f766e]">{data.titleHighlight}</span>
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">{data.intro}</p>
        </div>

        <div className="divide-y divide-slate-200 border-t border-slate-200">
          {data.items.map((item) => (
            <div key={item.title} className="py-5 space-y-1.5">
              <h3 className="text-base font-extrabold text-slate-900">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-[#eef7f6] border border-[#0f766e]/15 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0f766e]">
              {data.ctaEyebrow}
            </p>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              {data.ctaTitle}{" "}
              <span className="text-[#0f766e]">{data.ctaTitleHighlight}</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              {data.ctaSubtitle}
            </p>
          </div>
          <Link
            href={data.ctaHref}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0f766e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0d645d] transition-colors shrink-0 self-start sm:self-auto"
          >
            <span>{data.ctaLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
