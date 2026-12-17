import React from "react";
import { ClipboardList, Search, Users, Handshake } from "lucide-react";
import type { ProcessData } from "@/components/types";

interface ProcessProps {
  data: ProcessData;
}

function StepIcon({ name }: { name: string }) {
  const cls = "w-6 h-6 text-[#0f766e]";
  switch (name) {
    case "clipboard":
      return <ClipboardList className={cls} />;
    case "search":
      return <Search className={cls} />;
    case "users":
      return <Users className={cls} />;
    case "handshake":
      return <Handshake className={cls} />;
    default:
      return <ClipboardList className={cls} />;
  }
}

export default function Process({ data }: ProcessProps) {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">
            {data.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {data.title}
          </h2>
        </div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Connector line on desktop */}
          <div className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-px bg-slate-200 z-0" />

          {data.steps.map((step) => (
            <div key={step.title} className="relative z-10 flex items-start gap-3.5 bg-white pr-2">
              <div className="w-14 h-14 rounded-full bg-[#eef7f6] border border-[#0f766e]/15 flex items-center justify-center shrink-0 shadow-xs">
                <StepIcon name={step.icon} />
              </div>
              <div className="pt-1 space-y-1">
                <h3 className="text-base font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
