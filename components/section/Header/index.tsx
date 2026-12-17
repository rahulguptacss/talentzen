"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import type { HeaderData } from "@/components/types";

interface HeaderProps {
  data: HeaderData;
}

export default function Header({ data }: HeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openSubDropdown, setOpenSubDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
    setOpenSubDropdown(null);
  };

  useEffect(() => {
    closeMobileMenu();
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/70"
          : "bg-white/90 backdrop-blur-sm border-b border-slate-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0 group">
          <img
            src={data.logo}
            alt={`${data.logoText}${data.logoAccent}`}
            className="h-16 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1.5">
          {data.navLinks.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            if (item.children && item.children.length > 0) {
              return (
                <div key={item.label} className="relative group">
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
                      isActive
                        ? "text-[#0f766e] bg-[#eef7f6]"
                        : "text-slate-700 hover:text-[#0f766e] hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                    <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
                  </Link>
                  <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute left-0 top-full pt-2.5 w-52">
                    <div className="bg-white rounded-xl shadow-xl border border-slate-100 p-1.5">
                      {item.children.map((child) =>
                        child.children && child.children.length > 0 ? (
                          <div key={child.label} className="relative group/sub">
                            <Link
                              href={child.href}
                              className="flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#eef7f6] hover:text-[#0f766e] transition-colors"
                            >
                              <span>{child.label}</span>
                              <ChevronDown className="w-3.5 h-3.5 -rotate-90 opacity-60" />
                            </Link>
                            <div className="invisible opacity-0 group-hover/sub:visible group-hover/sub:opacity-100 transition-all duration-200 absolute right-full top-0 pr-1.5 w-52">
                              <div className="bg-white rounded-xl shadow-xl border border-slate-100 p-1.5">
                                {child.children.map((sub) => (
                                  <Link
                                    key={sub.label}
                                    href={sub.href}
                                    className="block px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium text-slate-700 hover:bg-[#eef7f6] hover:text-[#0f766e] transition-colors"
                                  >
                                    {sub.label}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          </div>
                        ) : (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#eef7f6] hover:text-[#0f766e] transition-colors"
                          >
                            <span>{child.label}</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0f766e] opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200" />
                          </Link>
                        )
                      )}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
                  isActive
                    ? "text-[#0f766e] bg-[#eef7f6]"
                    : "text-slate-700 hover:text-[#0f766e] hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href={data.ctaButton.href}
            className="hidden lg:inline-flex items-center gap-2 rounded-lg bg-[#0f766e] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#0d645d] hover:shadow transition-all"
          >
            <span>{data.ctaButton.label}</span>
            <ArrowRight className="w-4 h-4 hidden sm:inline" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-10 h-10 rounded-xl bg-[#eef7f6] border border-[#0f766e]/20 text-[#0f766e] flex items-center justify-center hover:bg-[#0f766e] hover:text-white transition-all cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu with Smooth Accordion */}
      <div
        className={`lg:hidden grid transition-all duration-300 ease-in-out ${
          mobileOpen
            ? "grid-rows-[1fr] opacity-100 border-t border-slate-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden bg-white shadow-lg">
          <div className="px-4 py-4 space-y-1.5 max-h-[80vh] overflow-y-auto">
            {data.navLinks.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.children && item.children.length > 0) {
                const isOpen = openDropdown === item.label;
                return (
                  <div key={item.label} className="space-y-1">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown(isOpen ? null : item.label)
                      }
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold cursor-pointer ${
                        isActive
                          ? "text-[#0f766e] bg-[#eef7f6]"
                          : "text-slate-800 hover:bg-slate-50"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[#0f766e]" : ""
                        }`}
                      />
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pl-4 space-y-1 border-l-2 border-[#0f766e]/20 ml-3 py-1">
                          {item.children.map((child) => {
                            if (child.children && child.children.length > 0) {
                              const subOpen = openSubDropdown === child.label;
                              return (
                                <div key={child.label} className="space-y-1">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setOpenSubDropdown(
                                        subOpen ? null : child.label
                                      )
                                    }
                                    className="w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:text-[#0f766e] cursor-pointer"
                                  >
                                    <span>{child.label}</span>
                                    <ChevronDown
                                      className={`w-3.5 h-3.5 transition-transform duration-300 ${
                                        subOpen ? "rotate-180 text-[#0f766e]" : ""
                                      }`}
                                    />
                                  </button>
                                  <div
                                    className={`grid transition-all duration-300 ease-in-out ${
                                      subOpen
                                        ? "grid-rows-[1fr] opacity-100"
                                        : "grid-rows-[0fr] opacity-0"
                                    }`}
                                  >
                                    <div className="overflow-hidden pl-3 space-y-1 border-l border-[#0f766e]/20 ml-3">
                                      {child.children.map((sub) => (
                                        <Link
                                          key={sub.label}
                                          href={sub.href}
                                          onClick={closeMobileMenu}
                                          className="block px-3 py-1.5 rounded-md text-xs text-slate-600 hover:text-[#0f766e]"
                                        >
                                          {sub.label}
                                        </Link>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              );
                            }

                            return (
                              <Link
                                key={child.label}
                                href={child.href}
                                onClick={closeMobileMenu}
                                className="block px-3 py-2 rounded-md text-sm text-slate-600 hover:text-[#0f766e] hover:bg-[#eef7f6]/60"
                              >
                                {child.label}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className={`block px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-[#0f766e] bg-[#eef7f6]"
                      : "text-slate-800 hover:text-[#0f766e] hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-2">
              <Link
                href={data.ctaButton.href}
                onClick={closeMobileMenu}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0f766e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0d645d] transition-colors"
              >
                <span>{data.ctaButton.label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
