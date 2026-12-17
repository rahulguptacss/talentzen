"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Target, Lightbulb, ChevronDown, Check } from "lucide-react";
import type { CaseStudiesData } from "@/components/types";

interface CaseStudiesProps {
  data: CaseStudiesData;
  showViewAll?: boolean;
}

export default function CaseStudies({
  data,
  showViewAll = true,
}: CaseStudiesProps) {
  const industries = [
    "All Industries",
    ...Array.from(new Set(data.items.map((item) => item.industry))),
  ];
  const [activeIndustry, setActiveIndustry] = useState("All Industries");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filtered =
    activeIndustry === "All Industries"
      ? data.items
      : data.items.filter((item) => item.industry === activeIndustry);

  return (
    <section className="py-16 bg-[#f8fafc] border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Centered Header + Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto space-y-4"
        >
          <div className="inline-flex items-center justify-center gap-3">
            <span className="w-8 h-px bg-[#0f766e]" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0f766e]">
              {data.eyebrow}
            </p>
            <span className="w-8 h-px bg-[#0f766e]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            {data.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {data.subtitle}
          </p>

          {/* Mobile Custom Dropdown Filter */}
          <div ref={dropdownRef} className="sm:hidden pt-2 max-w-xs mx-auto relative">
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-label="Filter case studies by industry"
              className={`w-full flex items-center justify-between rounded-2xl border bg-white px-4 py-3 text-xs font-bold transition-all duration-200 shadow-sm cursor-pointer ${
                dropdownOpen
                  ? "border-[#0f766e] ring-2 ring-[#0f766e]/15 text-[#0f766e]"
                  : "border-slate-200 text-slate-800 hover:border-[#0f766e]/40"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#0f766e]" />
                {activeIndustry}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#0f766e] transition-transform duration-200 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`absolute left-0 right-0 mt-2 z-30 origin-top rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-xl transition-all duration-200 ${
                dropdownOpen
                  ? "opacity-100 scale-100 pointer-events-auto"
                  : "opacity-0 scale-95 pointer-events-none"
              }`}
            >
              {industries.map((ind) => {
                const active = activeIndustry === ind;
                return (
                  <button
                    key={ind}
                    type="button"
                    onClick={() => {
                      setActiveIndustry(ind);
                      setDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#eef7f6] text-[#0f766e] font-bold"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <span>{ind}</span>
                    {active && <Check className="w-4 h-4 text-[#0f766e]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Desktop / Tablet Pill Tabs */}
          <div className="hidden sm:flex flex-wrap items-center justify-center gap-2 pt-2">
            {industries.map((ind) => {
              const active = activeIndustry === ind;
              return (
                <button
                  key={ind}
                  type="button"
                  onClick={() => setActiveIndustry(ind)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-[#0f766e] text-white shadow-sm"
                      : "bg-[#eef7f6] text-[#0f766e] hover:bg-[#ccfbf1]"
                  }`}
                >
                  {ind}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filtered.map((item, idx) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                href={`/case-studies/${item.slug}`}
                className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:-translate-y-1.5 hover:border-[#0f766e]/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full"
              >
              <div>
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 backdrop-blur px-3 py-1 text-[11px] font-bold text-slate-800 shadow-xs">
                    {item.industry}
                  </span>
                  <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#0f766e] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>

                <div className="p-5 space-y-4">
                  <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-[#0f766e] transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#eef7f6] text-[#0f766e] flex items-center justify-center shrink-0 mt-0.5">
                      <Target className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">
                        Challenge
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                        {item.challenge || item.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#eef7f6] text-[#0f766e] flex items-center justify-center shrink-0 mt-0.5">
                      <Lightbulb className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">
                        Our Solution
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                        {item.solution || item.summary}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs font-bold text-[#0f766e] group-hover:gap-2.5 transition-all">
                <span>Explore Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {showViewAll && (
          <div className="text-center">
            <Link
              href="/case-studies"
              className="inline-flex items-center justify-center rounded-full border border-[#0f766e] px-6 py-2.5 text-xs sm:text-sm font-bold text-[#0f766e] hover:bg-[#0f766e] hover:text-white transition-colors"
            >
              View All Case Studies
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
