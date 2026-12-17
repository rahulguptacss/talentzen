import React from "react";
import Link from "next/link";
import { Users, Zap, BadgeCheck, SlidersHorizontal, ArrowRight } from "lucide-react";
import type { WhyChooseData } from "@/components/types";

interface WhyChooseProps {
  data: WhyChooseData;
}

function FeatureIcon({ name }: { name: string }) {
  const cls = "w-5 h-5 text-[#0f766e]";
  switch (name) {
    case "users":
      return <Users className={cls} />;
    case "zap":
      return <Zap className={cls} />;
    case "check":
      return <BadgeCheck className={cls} />;
    case "sliders":
      return <SlidersHorizontal className={cls} />;
    default:
      return <Users className={cls} />;
  }
}

export default function WhyChoose({ data }: WhyChooseProps) {
  return (
    <section className="py-16 bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Image with Floating Badge */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white group">
              <img
                src={data.image}
                alt={data.imageAlt}
                className="w-full h-[320px] sm:h-[400px] object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {data.badgeText && (
              <div className="absolute -bottom-4 left-4 sm:left-6 bg-[#0B1B2B] text-white rounded-2xl px-5 py-3.5 shadow-xl overflow-hidden">
                <span className="absolute -bottom-3 -right-3 w-10 h-10 rounded-full bg-[#2dd4bf]/80" />
                <p className="relative z-10 text-base sm:text-lg font-extrabold leading-tight max-w-[160px]">
                  {data.badgeText}
                </p>
              </div>
            )}
          </div>

          {/* Right Content */}
          <div className="lg:col-span-7 space-y-6 pt-4 lg:pt-0">
            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0f766e]">
                {data.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-[1.15]">
                {data.title}
              </h2>
              {data.subtitle && (
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                  {data.subtitle}
                </p>
              )}
            </div>

            {/* 2x2 Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
              {data.features.map((feat, idx) => (
                <div
                  key={feat.title}
                  className="group flex items-start gap-3.5 p-3 rounded-xl hover:bg-white hover:shadow-sm transition-all duration-300"
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 ${
                      idx === 1 || idx === 2
                        ? "bg-[#ccfbf1]"
                        : "bg-[#eef7f6]"
                    }`}
                  >
                    <FeatureIcon name={feat.icon} />
                  </div>
                  <div className="space-y-0.5">
                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                      {feat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {data.ctaLabel && data.ctaHref && (
              <div className="pt-2">
                <Link
                  href={data.ctaHref}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0f766e] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#0f766e]/20 hover:bg-[#0d645d] hover:-translate-y-0.5 transition-all"
                >
                  <span>{data.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
