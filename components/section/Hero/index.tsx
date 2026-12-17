"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles, TrendingUp } from "lucide-react";
import type { HeroData } from "@/components/types";

interface HeroProps {
  data: HeroData;
}

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const duration = 1400;
    let rafId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function Hero({ data }: HeroProps) {
  const words = data.title.split(" ");
  const leadTitle = words.slice(0, -2).join(" ");
  const accentTitle = words.slice(-2).join(" ");

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#f2fbfa] via-white to-[#e3f4f1] pt-12 pb-10">
      {/* Decorative background elements */}
      <div className="pointer-events-none absolute -top-28 -left-28 w-[420px] h-[420px] rounded-full bg-[#0f766e]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 right-0 w-[460px] h-[460px] rounded-full bg-[#14b8a6]/15 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(#0f766e 0.75px, transparent 0.75px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#0f766e]/20 px-3.5 py-1.5 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#0f766e] animate-pulse" />
              <span className="text-xs font-semibold tracking-wide text-[#0f766e]">
                People-First Recruitment &amp; Staffing
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-slate-900 leading-[1.15] tracking-tight">
              {leadTitle}{" "}
              <span className="text-[#0f766e] relative inline-block">
                {accentTitle}
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              {data.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href={data.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0f766e] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#0f766e]/20 hover:bg-[#0d645d] hover:-translate-y-0.5 transition-all"
              >
                {data.primaryCta.label}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={data.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-lg bg-white border border-slate-200 px-6 py-3 text-sm font-semibold text-[#0f766e] shadow-xs hover:bg-[#eef7f6] hover:border-[#0f766e]/30 hover:-translate-y-0.5 transition-all"
              >
                {data.secondaryCta.label}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Trust Micro-Metrics */}
            <div className="pt-4 border-t border-slate-200/80 grid grid-cols-3 gap-4 max-w-md">
              <div>
                <p className="text-lg sm:text-xl font-extrabold text-slate-900">
                  <CountUp target={500} suffix="+" />
                </p>
                <p className="text-[11px] sm:text-xs font-medium text-slate-500">
                  Placements
                </p>
              </div>
              <div>
                <p className="text-lg sm:text-xl font-extrabold text-slate-900">
                  <CountUp target={120} suffix="+" />
                </p>
                <p className="text-[11px] sm:text-xs font-medium text-slate-500">
                  Hiring Partners
                </p>
              </div>
              <div>
                <p className="text-lg sm:text-xl font-extrabold text-[#0f766e]">
                  <CountUp target={96} suffix="%" />
                </p>
                <p className="text-[11px] sm:text-xs font-medium text-slate-500">
                  Retention Rate
                </p>
              </div>
            </div>
          </div>

          {/* Right Image with Floating Cards */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl p-2 bg-white/80 backdrop-blur border border-white shadow-2xl">
              <div className="rounded-xl overflow-hidden">
                <img
                  src={data.image}
                  alt={data.imageAlt}
                  className="w-full h-[300px] sm:h-[370px] object-cover"
                />
              </div>

              {/* Floating Top-Right Badge */}
              <div className="hidden sm:flex items-center gap-2.5 absolute -top-4 -right-3 bg-white rounded-xl px-4 py-2.5 shadow-lg border border-slate-100">
                <div className="w-8 h-8 rounded-lg bg-[#eef7f6] flex items-center justify-center text-[#0f766e]">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-900">
                    98% Satisfaction
                  </p>
                  <p className="text-[11px] text-slate-500">Client Rating</p>
                </div>
              </div>

              {/* Floating Bottom-Left Badge */}
              <div className="hidden sm:flex items-center gap-2.5 absolute -bottom-4 -left-3 bg-white rounded-xl px-4 py-2.5 shadow-lg border border-slate-100">
                <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-900 flex items-center gap-1">
                    7-Day Shortlist
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0f766e]" />
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Vetted &amp; Ready Talent
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
