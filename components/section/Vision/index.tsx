import React from "react";
import { Heart, Sparkles, ShieldCheck } from "lucide-react";
import type { VisionData } from "@/components/types";

interface VisionProps {
  data: VisionData;
}

function PillarIcon({ name }: { name: string }) {
  const cls = "w-5 h-5 text-[#0f766e] group-hover:text-white transition-colors";
  switch (name) {
    case "heart":
      return <Heart className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
    case "shield":
      return <ShieldCheck className={cls} />;
    default:
      return <Sparkles className={cls} />;
  }
}

export default function Vision({ data }: VisionProps) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2">
              <span className="w-6 h-0.5 bg-[#0f766e] rounded-full" />
              <p className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">
                {data.eyebrow}
              </p>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight">
              {data.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {data.description}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-lg border-4 border-[#eef7f6] group">
              <img
                src={data.image}
                alt={data.imageAlt}
                className="w-full h-[260px] sm:h-[320px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group rounded-2xl border border-slate-200/80 bg-[#f8fafc] p-6 space-y-3 hover:-translate-y-1.5 hover:border-[#0f766e]/40 hover:bg-white hover:shadow-lg transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-[#eef7f6] group-hover:bg-[#0f766e] flex items-center justify-center transition-colors duration-300">
                <PillarIcon name={pillar.icon} />
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
