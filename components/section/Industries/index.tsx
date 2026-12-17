import React from "react";
import type { IndustriesData } from "@/components/types";

interface IndustriesProps {
  data: IndustriesData;
}

export default function Industries({ data }: IndustriesProps) {
  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">
            {data.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {data.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {data.items.map((item) => (
            <div
              key={item.slug}
              className="group relative rounded-xl overflow-hidden shadow-sm h-48 border border-slate-100"
            >
              <img
                src={item.image}
                alt={item.imageAlt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4">
                <h3 className="text-sm sm:text-base font-bold text-white">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
