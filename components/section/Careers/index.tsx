"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  TrendingUp,
  Laptop,
  Users,
  BookOpen,
  Briefcase,
  MapPin,
  Clock,
  UploadCloud,
  Mail,
  ChevronDown,
  Check,
} from "lucide-react";
import type { CareersPageData } from "@/components/types";

interface CareersProps {
  data: CareersPageData;
}

function CultureIcon({ name }: { name: string }) {
  const cls = "w-5 h-5 text-[#0f766e]";
  switch (name) {
    case "trending":
      return <TrendingUp className={cls} />;
    case "laptop":
      return <Laptop className={cls} />;
    case "users":
      return <Users className={cls} />;
    case "book":
      return <BookOpen className={cls} />;
    default:
      return <TrendingUp className={cls} />;
  }
}

export default function Careers({ data }: CareersProps) {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState(
    data.openings[0]?.title || ""
  );
  const [roleOpen, setRoleOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [experience, setExperience] = useState("");
  const [expOpen, setExpOpen] = useState(false);
  const [resumeName, setResumeName] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [consent, setConsent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !consent) return;
    router.push("/thank-you");
  };

  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Hero Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0f766e]">
              {data.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              {data.heroTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg">
              {data.heroSubtitle}
            </p>
            <div>
              <a
                href="#openings"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0f766e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0d645d] transition-colors"
              >
                <span>{data.heroCtaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-lg border-4 border-[#eef7f6]">
              <img
                src={data.heroImage}
                alt={data.heroImageAlt}
                className="w-full h-[260px] sm:h-[320px] object-cover"
              />
            </div>
          </div>
        </div>

        {/* Life at TalentZen */}
        <div className="space-y-8">
          <div className="space-y-2 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {data.lifeTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {data.lifeSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {data.cultureCards.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl bg-[#eef7f6] border border-[#0f766e]/10 p-5 space-y-3 hover:-translate-y-1 hover:shadow-md transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-xs">
                  <CultureIcon name={card.icon} />
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Current Openings + Apply Form */}
        <div
          id="openings"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left Openings */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {data.openingsTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                {data.openingsSubtitle}
              </p>
            </div>

            <div className="space-y-4">
              {data.openings.map((job) => (
                <div
                  key={job.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-[#0f766e]/50 hover:shadow-md transition-all space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-[#eef7f6] text-[#0f766e] flex items-center justify-center shrink-0">
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-extrabold text-slate-900">
                          {job.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-1">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#0f766e]" />
                            {job.location}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#0f766e]" />
                            {job.type}
                          </span>
                        </div>
                      </div>
                    </div>

                    <a
                      href="#career-apply"
                      onClick={() => setSelectedRole(job.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0f766e] hover:gap-2.5 transition-all shrink-0 self-start sm:self-center"
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed pl-14">
                    {job.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Apply Form */}
          <div
            id="career-apply"
            className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-md space-y-4"
          >
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Apply for a Position
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Tell us about yourself and the role you&apos;re interested in.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="relative">
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Role <span className="text-red-500">*</span>
                </label>
                <button
                  type="button"
                  onClick={() => setRoleOpen(!roleOpen)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-left flex items-center justify-between focus:border-[#0f766e] focus:outline-none cursor-pointer"
                >
                  <span className="text-slate-900">{selectedRole}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#0f766e] transition-transform duration-200 ${
                      roleOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {roleOpen && (
                  <div className="absolute left-0 right-0 top-full mt-1 z-30 bg-white rounded-xl shadow-xl border border-slate-200 py-1 overflow-hidden">
                    {data.openings.map((o) => {
                      const selected = selectedRole === o.title;
                      return (
                        <button
                          key={o.title}
                          type="button"
                          onClick={() => {
                            setSelectedRole(o.title);
                            setRoleOpen(false);
                          }}
                          className={`w-full px-3 py-2 text-xs text-left flex items-center justify-between transition-colors cursor-pointer ${
                            selected
                              ? "bg-[#eef7f6] text-[#0f766e] font-bold"
                              : "text-slate-700 hover:bg-[#eef7f6] hover:text-[#0f766e]"
                          }`}
                        >
                          <span>{o.title}</span>
                          {selected && <Check className="w-3.5 h-3.5 text-[#0f766e]" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-[#0f766e] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-[#0f766e] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-[#0f766e] focus:outline-none"
                  />
                </div>
                <div className="relative">
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Years of Experience <span className="text-red-500">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setExpOpen(!expOpen)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-left flex items-center justify-between focus:border-[#0f766e] focus:outline-none cursor-pointer"
                  >
                    <span className={experience ? "text-slate-900" : "text-slate-400"}>
                      {experience || "Select experience"}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#0f766e] transition-transform duration-200 ${
                        expOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {expOpen && (
                    <div className="absolute left-0 right-0 top-full mt-1 z-30 bg-white rounded-xl shadow-xl border border-slate-200 py-1 overflow-hidden">
                      {["0–2 years", "2–5 years", "5+ years"].map((opt) => {
                        const selected = experience === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setExperience(opt);
                              setExpOpen(false);
                            }}
                            className={`w-full px-3 py-2 text-xs text-left flex items-center justify-between transition-colors cursor-pointer ${
                              selected
                                ? "bg-[#eef7f6] text-[#0f766e] font-bold"
                                : "text-slate-700 hover:bg-[#eef7f6] hover:text-[#0f766e]"
                            }`}
                          >
                            <span>{opt}</span>
                            {selected && <Check className="w-3.5 h-3.5 text-[#0f766e]" />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Resume / CV <span className="text-red-500">*</span>
                </label>
                <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-[#eef7f6]/40 p-3.5 text-center cursor-pointer hover:border-[#0f766e]/50 transition-colors">
                  <UploadCloud className="w-5 h-5 text-[#0f766e] mb-1" />
                  <span className="text-xs font-bold text-slate-700">
                    {resumeName || "Upload your resume (PDF, DOC, or DOCX)"}
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) setResumeName(f.name);
                    }}
                  />
                </label>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Cover Letter (Optional)
                </label>
                <textarea
                  rows={3}
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  placeholder="Tell us briefly why you're a great fit for this role..."
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-[#0f766e] focus:outline-none"
                />
              </div>

              <label className="flex items-start gap-2 text-[11px] text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 accent-[#0f766e]"
                />
                <span>
                  I consent to TalentZen collecting and using my personal data
                  in accordance with the{" "}
                  <Link
                    href="/privacy-policy"
                    className="text-[#0f766e] underline"
                  >
                    Privacy Policy
                  </Link>
                  . <span className="text-red-500">*</span>
                </span>
              </label>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0f766e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0d645d] transition-colors cursor-pointer"
              >
                <span>Submit Application</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom CTA Bar */}
        <div className="rounded-2xl bg-[#eef7f6] border border-[#0f766e]/15 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-white text-[#0f766e] flex items-center justify-center shrink-0 shadow-xs">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                {data.bottomCtaTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-xl mt-0.5">
                {data.bottomCtaSubtitle}
              </p>
            </div>
          </div>
          <a
            href="#career-apply"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0f766e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0d645d] transition-colors shrink-0 self-start sm:self-auto"
          >
            <span>{data.bottomCtaLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
