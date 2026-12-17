"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { TestimonialsData } from "@/components/types";

interface TestimonialsProps {
  data: TestimonialsData;
  layout?: "carousel" | "grid";
}

export default function Testimonials({
  data,
  layout = "carousel",
}: TestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const total = data.items.length;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (total <= 1 || paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [total, paused]);

  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % total);

  const trackItems = [...data.items, ...data.items];

  if (layout === "grid") {
    return (
      <section className="relative py-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0f766e]">
              {data.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              {data.title}
            </h2>
            <p className="text-sm text-slate-600">{data.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.items.map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="group h-full rounded-3xl bg-white text-slate-900 p-7 border border-slate-200 shadow-sm hover:bg-[#0f766e] hover:text-white hover:border-[#0f766e] hover:shadow-xl transition-all duration-300 flex flex-col justify-between gap-6 min-h-[300px]"
              >
                <div className="space-y-3">
                  <span className="font-serif text-5xl leading-none text-[#0f766e] group-hover:text-white/90 transition-colors block">
                    &ldquo;
                  </span>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-700 group-hover:text-white/95 transition-colors">
                    {item.quote}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  <div className="flex items-center gap-3.5">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-slate-100 group-hover:border-white/30 transition-colors shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="border-l border-slate-200 group-hover:border-white/25 pl-3.5 transition-colors">
                      <p className="text-sm font-bold text-slate-900 group-hover:text-white transition-colors">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-500 group-hover:text-teal-100 transition-colors">
                        {item.role}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className="relative py-16 bg-white overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Decorative mint-green background shapes */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#ccfbf1]/50 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#ccfbf1]/50 blur-2xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left 30% Content Area */}
          <div className="lg:col-span-4 space-y-5">
            <div className="inline-flex items-center gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0f766e]">
                {data.eyebrow}
              </p>
              <span className="w-8 h-px bg-[#0f766e]/40" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-[1.15]">
              {data.title}
            </h2>

            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              {data.subtitle}
            </p>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full border border-slate-200 bg-white text-slate-700 flex items-center justify-center hover:bg-[#0f766e] hover:border-[#0f766e] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full border border-slate-200 bg-white text-slate-700 flex items-center justify-center hover:bg-[#0f766e] hover:border-[#0f766e] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right 70% Smooth One-by-One Sliding Track */}
          <div className="lg:col-span-8 overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{
                transform: `translateX(-${
                  activeIndex * (isMobile ? 100 : 50)
                }%)`,
              }}
            >
              {trackItems.map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="w-full md:w-1/2 shrink-0 px-3"
                >
                  <div className="group h-full rounded-3xl bg-white text-slate-900 p-7 border border-slate-200 shadow-sm hover:bg-[#0f766e] hover:text-white hover:border-[#0f766e] hover:shadow-xl transition-all duration-300 flex flex-col justify-between gap-6 min-h-[320px]">
                    <div className="space-y-3">
                      <span className="font-serif text-5xl leading-none text-[#0f766e] group-hover:text-white/90 transition-colors block">
                        &ldquo;
                      </span>
                      <p className="text-sm sm:text-base leading-relaxed text-slate-700 group-hover:text-white/95 transition-colors">
                        {item.quote}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center gap-1 text-amber-400">
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>

                      <div className="flex items-center gap-3.5">
                        <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-slate-100 group-hover:border-white/30 transition-colors shrink-0">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover object-top"
                          />
                        </div>
                        <div className="border-l border-slate-200 group-hover:border-white/25 pl-3.5 transition-colors">
                          <p className="text-sm font-bold text-slate-900 group-hover:text-white transition-colors">
                            {item.name}
                          </p>
                          <p className="text-xs text-slate-500 group-hover:text-teal-100 transition-colors">
                            {item.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
