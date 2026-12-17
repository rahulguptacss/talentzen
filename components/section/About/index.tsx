import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Award } from "lucide-react";
import type { AboutData } from "@/components/types";

interface AboutProps {
  data: AboutData;
}

export default function About({ data }: AboutProps) {
  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Image with Decorative Frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl bg-[#eef7f6] p-3 border border-[#0f766e]/10 shadow-sm">
              <div className="rounded-xl overflow-hidden shadow-md">
                <img
                  src={data.image}
                  alt={data.imageAlt}
                  className="w-full h-[270px] sm:h-[330px] object-cover"
                />
              </div>

              {/* Floating Badge */}
              <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 -right-4 bg-white rounded-xl px-4 py-3 shadow-lg border border-slate-100">
                <div className="w-10 h-10 rounded-lg bg-[#0f766e] flex items-center justify-center text-white shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-slate-900 leading-tight">
                    People-First
                  </p>
                  <p className="text-[11px] font-medium text-slate-500">
                    Boutique HR Partner
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-7 space-y-5">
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

            {data.highlights && data.highlights.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {data.highlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl bg-[#f8fafc] border border-slate-100 p-4 space-y-1.5 hover:border-[#0f766e]/25 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0f766e] shrink-0" />
                      <h3 className="text-sm font-bold text-slate-900">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0f766e] hover:text-[#0d645d] transition-colors group"
              >
                <span>Learn More About Us</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
