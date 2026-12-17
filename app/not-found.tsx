import React from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28 bg-gradient-to-br from-[#eef7f6] via-white to-[#e0f2ef] flex-1 flex items-center">
      <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#0f766e]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#14b8a6]/10 blur-3xl" />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-6">
        <span className="inline-block rounded-full bg-[#ccfbf1] px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#0f766e]">
          Error 404
        </span>

        <h1 className="text-6xl sm:text-8xl font-extrabold text-[#0f766e] tracking-tight leading-none">
          404
        </h1>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Page Not Found
        </h2>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md mx-auto">
          The page you are looking for might have been moved, renamed, or
          doesn&apos;t exist anymore.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0f766e] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#0f766e]/20 hover:bg-[#0d645d] hover:-translate-y-0.5 transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 rounded-lg bg-white border border-slate-200 px-6 py-3 text-sm font-semibold text-[#0f766e] hover:bg-[#eef7f6] hover:border-[#0f766e]/30 hover:-translate-y-0.5 transition-all"
          >
            <Briefcase className="w-4 h-4" />
            <span>Browse Open Jobs</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
