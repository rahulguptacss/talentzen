"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Search, Users, Building2 } from "lucide-react";
import type { PricingData } from "@/components/types";

interface PricingProps {
  data: PricingData;
}

function PlanIcon({ name, featured }: { name: string; featured?: boolean }) {
  const cls = `w-7 h-7 ${featured ? "text-white" : "text-[#0f766e]"}`;
  switch (name) {
    case "search":
      return <Search className={cls} />;
    case "users":
      return <Users className={cls} />;
    case "building":
      return <Building2 className={cls} />;
    default:
      return <Users className={cls} />;
  }
}

export default function Pricing({ data }: PricingProps) {
  const [annual, setAnnual] = useState(false);

  return (
    <section className="relative py-16 bg-white overflow-hidden">
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#ccfbf1]/40 blur-2xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {/* Centered Header + Toggle */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            {data.title}
          </h2>
          <p className="text-sm text-slate-600">{data.subtitle}</p>

          <div className="inline-flex items-center rounded-full border border-slate-200 bg-white p-1 shadow-xs">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`rounded-full px-5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                !annual
                  ? "bg-[#0f766e] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {data.monthlyLabel}
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`rounded-full px-5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                annual
                  ? "bg-[#0f766e] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {data.annualLabel}
            </button>
          </div>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {data.plans.map((plan) => {
            const price = annual ? plan.annualPrice : plan.monthlyPrice;
            return (
              <div
                key={plan.name}
                className={`rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                  plan.featured
                    ? "bg-[#0f766e] text-white shadow-xl"
                    : "bg-white text-slate-900 border border-[#0f766e]/25 shadow-sm"
                }`}
              >
                <div className="space-y-5">
                  <PlanIcon name={plan.icon} featured={plan.featured} />

                  <div className="space-y-1.5">
                    <h3 className="text-xl font-extrabold">{plan.name}</h3>
                    <p
                      className={`text-xs leading-relaxed ${
                        plan.featured ? "text-teal-100" : "text-slate-600"
                      }`}
                    >
                      {plan.description}
                    </p>
                  </div>

                  <div
                    className={`flex items-baseline gap-1 ${
                      plan.featured
                        ? "rounded-xl bg-white/10 px-4 py-2.5"
                        : ""
                    }`}
                  >
                    <span
                      className={`text-3xl font-extrabold ${
                        plan.featured ? "text-white" : "text-[#0f766e]"
                      }`}
                    >
                      {price}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        plan.featured ? "text-teal-100" : "text-slate-500"
                      }`}
                    >
                      {plan.period}
                    </span>
                  </div>

                  <ul className="space-y-2.5 pt-1">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2.5 text-xs sm:text-sm"
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 ${
                            plan.featured ? "text-[#5eead4]" : "text-[#0f766e]"
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-7">
                  <Link
                    href={`/contact?plan=${encodeURIComponent(plan.name)}`}
                    className={`w-full inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-bold transition-colors ${
                      plan.featured
                        ? "bg-white text-[#0f766e] hover:bg-[#eef7f6]"
                        : "bg-[#0f766e] text-white hover:bg-[#0d645d]"
                    }`}
                  >
                    {plan.ctaLabel}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footnote */}
        <p className="text-center text-xs text-slate-500">
          {data.footnote} <span className="mx-2 text-slate-300">|</span>{" "}
          <Link
            href={data.contactHref}
            className="font-semibold text-[#0f766e] underline hover:text-[#0d645d]"
          >
            {data.contactLabel}
          </Link>
        </p>
      </div>
    </section>
  );
}
