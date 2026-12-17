"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowRight, HelpCircle } from "lucide-react";
import type { FaqData } from "@/components/types";

interface FaqProps {
  data: FaqData;
}

export default function Faq({ data }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2">
                <span className="w-6 h-0.5 bg-[#0f766e] rounded-full" />
                <p className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">
                  {data.eyebrow}
                </p>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight">
                {data.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {data.subtitle}
              </p>
            </div>

            <div className="rounded-2xl bg-[#0B1B2B] text-white p-6 space-y-4 shadow-lg">
              <div className="w-10 h-10 rounded-xl bg-[#0f766e]/30 text-[#2dd4bf] flex items-center justify-center">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-extrabold">Still have questions?</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Can&apos;t find the answer you&apos;re looking for? Our
                  recruitment specialists are ready to help.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2dd4bf] px-5 py-2.5 text-sm font-bold text-[#0B1B2B] hover:bg-[#5eead4] transition-colors"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Numbered Accordion Column */}
          <div className="lg:col-span-7 space-y-3.5">
            {data.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? "border-[#0f766e] bg-[#eef7f6]/40 shadow-sm"
                      : "border-slate-200 bg-white hover:border-[#0f766e]/40"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="flex items-center gap-3.5">
                      <span
                        className={`w-7 h-7 rounded-lg text-xs font-extrabold flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? "bg-[#0f766e] text-white"
                            : "bg-[#eef7f6] text-[#0f766e]"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className={`text-sm sm:text-base font-bold transition-colors ${
                          isOpen ? "text-[#0f766e]" : "text-slate-900"
                        }`}
                      >
                        {item.question}
                      </span>
                    </span>

                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-[#0f766e] text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-4 pl-16 text-xs sm:text-sm text-slate-600 leading-relaxed bg-white border-t border-slate-100 pt-3">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
