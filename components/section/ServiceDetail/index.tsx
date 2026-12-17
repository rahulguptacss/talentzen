"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Users,
  Briefcase,
  Layers,
  Settings,
  Headphones,
  BarChart3,
  MessageSquare,
  ClipboardCheck,
  Search,
  Handshake,
} from "lucide-react";
import type { ServiceItem } from "@/components/types";

interface ServiceDetailProps {
  service: ServiceItem;
  allServices: ServiceItem[];
}

function ServiceIcon({ name, active }: { name: string; active?: boolean }) {
  const cls = `w-4 h-4 ${active ? "text-white" : "text-[#0f766e]"}`;
  switch (name) {
    case "users":
      return <Users className={cls} />;
    case "briefcase":
      return <Briefcase className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "settings":
      return <Settings className={cls} />;
    case "headphones":
      return <Headphones className={cls} />;
    case "search":
      return <BarChart3 className={cls} />;
    default:
      return <Briefcase className={cls} />;
  }
}

export default function ServiceDetail({
  service,
  allServices,
}: ServiceDetailProps) {
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [requirements, setRequirements] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const offerings = [
    {
      title: "Talent Sourcing",
      description:
        "Proactively identify and engage qualified talent aligned to your requirements.",
      icon: Users,
    },
    {
      title: "Candidate Screening",
      description:
        "Thoroughly assess skills, experience, and cultural fit to shortlist the best talent.",
      icon: ClipboardCheck,
    },
    {
      title: "Interview Coordination",
      description:
        "Manage the end-to-end interview process for a smooth and efficient experience.",
      icon: Briefcase,
    },
    {
      title: "Offer & Onboarding",
      description:
        "Support offer discussions and ensure a seamless onboarding for a strong start.",
      icon: Handshake,
    },
  ];

  const processSteps = [
    {
      title: "Understand",
      description: "Learn your hiring needs, role requirements, and team culture.",
      icon: MessageSquare,
    },
    {
      title: "Source",
      description: "Find and engage the right talent from our extensive network.",
      icon: Search,
    },
    {
      title: "Assess",
      description: "Evaluate candidates through screening and in-depth interviews.",
      icon: ClipboardCheck,
    },
    {
      title: "Hire",
      description: "Present top candidates, support offers, and onboard your new hire.",
      icon: Briefcase,
    },
  ];

  const benefits = [
    "Build a stable, high-performing team for long-term growth.",
    "Save time and resources with a streamlined, end-to-end hiring process.",
    "Gain talent that fits your skills, culture, and future business needs.",
  ];

  const faqs = [
    {
      q: `How long does it take to fill a ${service.title.toLowerCase()} role?`,
      a: "Most roles receive a curated shortlist within 7 business days, with typical placements completed in 2–4 weeks depending on seniority.",
    },
    {
      q: "What types of roles can you help with?",
      a: "We support mid-level specialists, senior engineers, functional heads, and executive leadership across IT, Healthcare, Finance, and Retail.",
    },
    {
      q: "How do you ensure the right cultural fit?",
      a: "Every candidate goes through structured competency and culture-alignment interviews calibrated to your team's values.",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !company.trim()) return;
    setSubmitted(true);
    setFullName("");
    setEmail("");
    setPhone("");
    setCompany("");
    setRequirements("");
  };

  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Slash Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-500"
        >
          <Link href="/" className="text-[#0f766e] hover:underline">
            Home
          </Link>
          <span className="text-slate-400">/</span>
          <Link href="/services" className="text-[#0f766e] hover:underline">
            Services
          </Link>
          <span className="text-slate-400">/</span>
          <span className="text-slate-800 font-semibold truncate">
            {service.title}
          </span>
        </nav>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Main Content */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
                {service.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-600">
                {service.description}
              </p>
            </div>

            {service.image && (
              <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-[240px] sm:h-[340px] object-cover object-top"
                />
              </div>
            )}

            {/* Service Overview */}
            <div className="space-y-2.5">
              <h2 className="text-xl font-extrabold text-slate-900">
                Service Overview
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {service.details || service.description}
              </p>
            </div>

            {/* What We Offer */}
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold text-slate-900">
                What We Offer
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {offerings.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-slate-200/80 bg-white p-4 flex items-start gap-3.5 hover:border-[#0f766e]/40 hover:shadow-sm transition-all"
                    >
                      <div className="w-11 h-11 rounded-xl bg-[#eef7f6] text-[#0f766e] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-sm font-bold text-slate-900">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Our Recruitment Process */}
            <div className="space-y-5">
              <h2 className="text-xl font-extrabold text-slate-900">
                Our Recruitment Process
              </h2>
              <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="hidden lg:block absolute top-6 left-[12%] right-[12%] h-px bg-[#0f766e]/30 z-0" />
                {processSteps.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.title}
                      className="group relative z-10 text-center space-y-2 p-3 transition-all duration-300"
                    >
                      <div className="w-12 h-12 rounded-full bg-[#eef7f6] border border-[#0f766e]/20 text-[#0f766e] group-hover:bg-[#0f766e] group-hover:text-white group-hover:scale-110 group-hover:shadow-md flex items-center justify-center mx-auto transition-all duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#0f766e] transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Benefits */}
            <div className="space-y-3">
              <h2 className="text-xl font-extrabold text-slate-900">
                Benefits of {service.title}
              </h2>
              <ul className="space-y-2.5">
                {benefits.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 text-sm text-slate-600"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0f766e] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* FAQ */}
            <div className="space-y-3">
              <h2 className="text-xl font-extrabold text-slate-900">
                Frequently Asked Questions
              </h2>
              <div className="space-y-2.5">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.q}
                      className={`rounded-xl border transition-colors overflow-hidden ${
                        isOpen
                          ? "border-[#0f766e]/30 bg-[#eef7f6]/40"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
                      >
                        <span
                          className={`text-xs sm:text-sm font-bold transition-colors ${
                            isOpen ? "text-[#0f766e]" : "text-slate-900"
                          }`}
                        >
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-[#0f766e]" : "text-slate-500"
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
                          <div className="px-4 pb-3.5 text-xs sm:text-sm text-slate-600 border-t border-slate-100 pt-2.5 bg-white">
                            {faq.a}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Our Services Navigation Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
              <h3 className="text-base font-extrabold text-slate-900">
                Our Services
              </h3>
              <ul className="space-y-1.5">
                {allServices.map((s) => {
                  const active = s.slug === service.slug;
                  return (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                          active
                            ? "bg-[#0f766e] text-white shadow-xs"
                            : "text-slate-700 hover:bg-[#eef7f6] hover:text-[#0f766e]"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <ServiceIcon name={s.icon} active={active} />
                          <span>{s.title}</span>
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom Teal CTA Bar */}
        <div className="rounded-2xl bg-gradient-to-r from-[#0c5e58] to-[#0f766e] p-6 sm:p-8 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-6">
            <h2 className="text-xl sm:text-2xl font-extrabold">
              Ready to Build Your Dream Team?
            </h2>
            <p className="text-xs sm:text-sm text-teal-100 lg:border-l lg:border-white/25 lg:pl-6 max-w-md">
              Partner with TalentZen HR for a seamless, high-quality hiring
              experience.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-[#0f766e] hover:bg-[#eef7f6] transition-colors shrink-0 self-start lg:self-auto"
          >
            <span>Get in Touch</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
