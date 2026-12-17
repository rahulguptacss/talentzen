import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { FooterData, SocialLink } from "@/components/types";

interface FooterProps {
  data: FooterData;
}

function SocialIcon({ platform }: { platform: SocialLink["platform"] }) {
  switch (platform) {
    case "linkedin":
      return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case "instagram":
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "facebook":
      return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );
    case "x":
      return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
  }
}

export default function Footer({ data }: FooterProps) {
  return (
    <footer className="bg-[#0B1B2B] text-slate-300 overflow-hidden">
      {/* Top Diagonal Split Banner */}
      <div className="relative bg-[#081523] border-b border-slate-800/80">
        {/* Angled Teal Accent Background on Left */}
        <div
          className="hidden lg:block absolute inset-y-0 left-0 w-[64%] bg-gradient-to-r from-[#0d645d] to-[#0f766e]"
          style={{ clipPath: "polygon(0 0, 100% 0, 93% 100%, 0 100%)" }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 py-7">
            <h3 className="text-xl sm:text-2xl lg:text-[28px] font-extrabold text-white tracking-tight">
              {data.topBanner.title}
            </h3>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href={data.topBanner.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-md bg-[#2dd4bf] px-5 py-2.5 text-sm font-bold text-[#0B1B2B] shadow-sm hover:bg-[#5eead4] hover:-translate-y-0.5 transition-all"
              >
                <span>{data.topBanner.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={data.topBanner.secondaryCta.href}
                className="inline-flex items-center justify-center rounded-md border border-white/60 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 hover:-translate-y-0.5 transition-all"
              >
                {data.topBanner.secondaryCta.label}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <img
                src={data.logo}
                alt={`${data.logoText}${data.logoAccent}`}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-xs font-medium text-slate-300">
              {data.tagline}
            </p>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xs">
              {data.description}
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-2">
              {data.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-md border border-slate-600/80 flex items-center justify-center text-slate-300 hover:border-[#2dd4bf] hover:text-[#2dd4bf] hover:-translate-y-0.5 transition-all"
                >
                  <SocialIcon platform={social.platform} />
                </a>
              ))}
            </div>
          </div>

          {/* 4 Link Columns */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {data.columns.map((col) => (
              <div key={col.title} className="space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-white">{col.title}</h4>
                  <span className="mt-1.5 block w-6 h-0.5 bg-[#2dd4bf] rounded-full" />
                </div>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-xs sm:text-sm text-slate-300 hover:text-[#2dd4bf] hover:translate-x-1 inline-block transition-all"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Divider & Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-slate-700/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            {data.copyright} Powered by{" "}
            <a
              href="https://lestow.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#2dd4bf] hover:underline"
            >
              Lestow
            </a>
          </p>

          <div className="flex items-center gap-4 flex-wrap justify-center">
            {data.legalLinks.map((item, idx) => (
              <React.Fragment key={item.label}>
                <Link
                  href={item.href}
                  className="hover:text-[#2dd4bf] transition-colors"
                >
                  {item.label}
                </Link>
                {idx < data.legalLinks.length - 1 && (
                  <span className="text-slate-600">|</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
