import React from "react";
import Link from "next/link";
import { Phone, Mail, Clock, ArrowRight } from "lucide-react";
import type { TopbarData } from "@/components/types";

interface TopbarProps {
  data: TopbarData;
}

export default function Topbar({ data }: TopbarProps) {
  return (
    <div className="bg-[#0B1B2B] text-slate-300 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 sm:gap-6 overflow-hidden">
          <a
            href={`tel:${data.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 hover:text-[#2dd4bf] transition-colors shrink-0"
          >
            <Phone className="w-3.5 h-3.5 text-[#2dd4bf]" />
            <span>{data.phone}</span>
          </a>
          <a
            href={`mailto:${data.email}`}
            className="inline-flex items-center gap-1.5 hover:text-[#2dd4bf] transition-colors shrink-0"
          >
            <Mail className="w-3.5 h-3.5 text-[#2dd4bf]" />
            <span>{data.email}</span>
          </a>
          <span className="hidden md:inline-flex items-center gap-1.5 text-slate-400">
            <Clock className="w-3.5 h-3.5 text-[#2dd4bf]" />
            <span>{data.hours}</span>
          </span>
        </div>
        <Link
          href={data.ctaHref}
          className="hidden sm:inline-flex items-center gap-1 font-semibold text-[#2dd4bf] hover:text-white transition-colors shrink-0"
        >
          <span>{data.ctaLabel}</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}
