import React from "react";
import type { ClientsData } from "@/components/types";

interface ClientsProps {
  data: ClientsData;
}

export default function Clients({ data }: ClientsProps) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 space-y-2">
          <div className="w-8 h-0.5 bg-[#0f766e] rounded-full" />
          <p className="text-xs font-bold uppercase tracking-widest text-slate-600">
            {data.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900">
            {data.title}{" "}
            <span className="text-[#0f766e]">{data.titleHighlight}</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
            {data.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {data.items.map((client) => (
            <div
              key={client.name}
              className="group rounded-xl border border-slate-200/80 bg-white h-24 flex items-center justify-center px-4 shadow-xs hover:-translate-y-1 hover:border-[#0f766e]/40 hover:shadow-md transition-all duration-300"
            >
              {client.logo ? (
                <img
                  src={client.logo}
                  alt={client.name}
                  className="max-h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <span
                  className="text-base sm:text-lg font-extrabold tracking-tight text-center transition-transform duration-300 group-hover:scale-105"
                  style={{ color: client.color }}
                >
                  {client.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
