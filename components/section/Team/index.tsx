import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { TeamData } from "@/components/types";

interface TeamProps {
  data: TeamData;
}

export default function Team({ data }: TeamProps) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div className="inline-flex items-center justify-center gap-2">
            <span className="w-6 h-0.5 bg-[#0f766e] rounded-full" />
            <p className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">
              {data.eyebrow}
            </p>
            <span className="w-6 h-0.5 bg-[#0f766e] rounded-full" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900">
            {data.title}
          </h2>
          <p className="text-sm text-slate-600">{data.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.members.map((member) => (
            <div
              key={member.name}
              className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:-translate-y-1.5 hover:border-[#0f766e]/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-56 overflow-hidden bg-[#eef7f6]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Top-right mint corner accent */}
                  <span className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-[#a7f3d0]/90" />
                </div>

                <div className="p-4 space-y-1 text-left">
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-[#0f766e] transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs font-bold text-[#0f766e]">
                    {member.role}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed pt-0.5 line-clamp-2">
                    {member.bio}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-3 pt-2.5 border-t border-slate-100">
                <Link
                  href={`/team/${member.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0f766e] group-hover:gap-2.5 transition-all"
                >
                  <span>View Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
