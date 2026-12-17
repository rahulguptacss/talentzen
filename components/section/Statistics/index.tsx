"use client";

import React, { useEffect, useRef, useState } from "react";
import { Users, Building2, Handshake, Award } from "lucide-react";
import type { StatisticsData } from "@/components/types";

interface StatisticsProps {
  data: StatisticsData;
}

function StatIcon({ name }: { name: string }) {
  const cls = "w-6 h-6 text-[#0f766e]";
  switch (name) {
    case "users":
      return <Users className={cls} />;
    case "building":
      return <Building2 className={cls} />;
    case "handshake":
      return <Handshake className={cls} />;
    case "award":
      return <Award className={cls} />;
    default:
      return <Users className={cls} />;
  }
}

function CountUp({
  target,
  suffix,
  start,
}: {
  target: number;
  suffix: string;
  start: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const duration = 1400;
    let rafId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, start]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function Statistics({ data }: StatisticsProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-10 bg-[#eef7f6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#0f766e]/15">
          {data.items.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-center gap-4 px-4"
            >
              <div className="w-14 h-14 rounded-full bg-[#ccfbf1] flex items-center justify-center shrink-0">
                <StatIcon name={item.icon} />
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#0f766e] leading-none">
                  <CountUp
                    target={item.value}
                    suffix={item.suffix}
                    start={visible}
                  />
                </p>
                <p className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
