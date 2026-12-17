import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  current: string;
}

export default function PageHeader({ title, subtitle, current }: PageHeaderProps) {
  return (
    <section className="bg-gradient-to-br from-[#eef7f6] via-[#f4faf9] to-[#e0f2ef] py-12 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-[#0f766e] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#0f766e]">{current}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
