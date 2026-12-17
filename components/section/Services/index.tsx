import React from "react";
import Link from "next/link";
import {
  Users,
  Briefcase,
  Layers,
  Settings,
  Headphones,
  BarChart3,
  ArrowRight,
} from "lucide-react";
import type { ServicesData } from "@/components/types";

interface ServicesProps {
  data: ServicesData;
  showViewAll?: boolean;
}

function ServiceIcon({ name }: { name: string }) {
  const cls = "w-5 h-5 text-[#0f766e]";
  switch (name) {
    case "users":
      return <Users className={cls} />;
    case "briefcase":
      return <Briefcase className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "settings":
      return <Settings className={cls} />;
    case "headphones":
      return <Headphones className={cls} />;
    case "search":
      return <BarChart3 className={cls} />;
    default:
      return <Briefcase className={cls} />;
  }
}

export default function Services({ data, showViewAll = true }: ServicesProps) {
  return (
    <section className="py-16 bg-[#eef7f6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10">
          <div className="space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0f766e]">
              {data.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900">
              {data.title}
            </h2>
          </div>

          {data.subtitle && (
            <p className="text-xs sm:text-sm text-slate-600 max-w-sm lg:border-l lg:border-slate-300 lg:pl-6 leading-relaxed">
              {data.subtitle}
            </p>
          )}

          {showViewAll && data.viewAllLabel && data.viewAllHref && (
            <Link
              href={data.viewAllHref}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0f766e] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#0d645d] transition-colors shrink-0 self-start lg:self-auto"
            >
              <span>{data.viewAllLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* 3x2 Image + Overlapping Icon Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.items.map((item) => (
            <Link
              key={item.slug}
              id={item.slug}
              href={`/services/${item.slug}`}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-xs hover:-translate-y-1.5 hover:shadow-xl hover:border-[#0f766e]/30 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image (no hover effect on image) */}
                {item.image && (
                  <div className="h-44 w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                )}

                {/* Overlapping Icon Badge */}
                <div className="px-5">
                  <div className="w-11 h-11 rounded-xl bg-[#eef7f6] border-2 border-white shadow-xs flex items-center justify-center -mt-6 relative z-10">
                    <ServiceIcon name={item.icon} />
                  </div>
                </div>

                <div className="px-5 pt-3 pb-4 space-y-1.5">
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-[#0f766e] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0f766e] group-hover:gap-2.5 transition-all">
                <span>Explore Service</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
