"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Bookmark,
  Share2,
  MapPin,
  Briefcase,
  Layers,
  Clock,
  Calendar,
  Building2,
  UserCheck,
  GraduationCap,
  ShieldPlus,
  UploadCloud,
  CheckCircle2,
  ChevronDown,
  Check,
} from "lucide-react";
import type { JobItem } from "@/components/types";

interface JobDetailProps {
  job: JobItem;
  relatedJobs: JobItem[];
}

export default function JobDetail({ job, relatedJobs }: JobDetailProps) {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [experience, setExperience] = useState("");
  const [expOpen, setExpOpen] = useState(false);
  const [portfolio, setPortfolio] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [resumeName, setResumeName] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const overview = job.overview || job.description;
  const responsibilities = job.responsibilities || [
    `Lead key initiatives and deliverables for the ${job.title} role.`,
    "Collaborate closely with cross-functional teams to achieve business goals.",
    "Maintain high standards of quality, documentation, and execution.",
  ];
  const requirements = job.requirements || [
    `Proven experience in ${job.category} or a related discipline.`,
    "Strong problem-solving, communication, and stakeholder management skills.",
    "Ability to thrive in a fast-paced, collaborative environment.",
  ];
  const skills = job.skills || [job.category, "Communication", "Teamwork", "Strategy"];
  const benefits = job.benefits || [
    { title: "Flexible hours", description: "Manage your time and work with flexibility." },
    { title: "Learning budget", description: "Annual budget for courses, workshops, and tools." },
    { title: "Health coverage", description: "Comprehensive health insurance for you and your family." },
  ];
  const benefitIcons = [Calendar, GraduationCap, ShieldPlus];

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !agreed) return;
    router.push("/thank-you");
  };

  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Clean Slash Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-500"
        >
          <Link href="/" className="text-[#0f766e] hover:underline">
            Home
          </Link>
          <span className="text-slate-400">/</span>
          <Link href="/jobs" className="text-[#0f766e] hover:underline">
            Jobs
          </Link>
          <span className="text-slate-400">/</span>
          <span className="text-slate-800 font-semibold truncate">
            {job.title}
          </span>
        </nav>

        {/* Top Header Banner */}
        <div className="relative rounded-2xl bg-[#eef7f6] border border-[#0f766e]/10 p-5 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
          <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 pr-12 md:pr-0">
            <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#0f766e] text-white font-extrabold text-base sm:text-lg flex items-center justify-center shrink-0 shadow-sm">
              {job.initials}
            </span>
            <div className="space-y-1.5">
              <p className="text-xs sm:text-sm font-bold text-slate-700">
                {job.company}
              </p>
              <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                {job.title}
              </h1>
              <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1.5 text-xs text-slate-600 pt-0.5">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#0f766e]" />
                  {job.location}
                </span>
                <span className="hidden sm:inline text-slate-300">|</span>
                <span className="inline-flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-[#0f766e]" />
                  {job.type}
                </span>
                <span className="hidden sm:inline text-slate-300">|</span>
                <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                  <Layers className="w-3.5 h-3.5 text-[#0f766e]" />
                  {job.salary}
                </span>
                <span className="hidden sm:inline text-slate-300">|</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#0f766e]" />
                  {job.posted}
                </span>
              </div>
            </div>
          </div>

          <div className="absolute top-5 right-5 md:static flex items-center gap-2.5">
            <button
              type="button"
              aria-label="Share job"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:border-[#0f766e] hover:text-[#0f766e] transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 2-Column Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Details */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-2.5">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Job Overview
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {overview}
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Key Responsibilities
              </h2>
              <ul className="space-y-2">
                {responsibilities.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-600"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0f766e] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Requirements &amp; Qualifications
              </h2>
              <ul className="space-y-2">
                {requirements.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-600"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0f766e] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Skills Required
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-[#ccfbf1] px-3.5 py-1 text-xs font-bold text-[#0f766e]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Benefits &amp; Perks
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {benefits.map((b, idx) => {
                  const Icon = benefitIcons[idx % benefitIcons.length];
                  return (
                    <div
                      key={b.title}
                      className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-4 hover:-translate-y-1 hover:border-[#0f766e]/40 hover:bg-[#eef7f6]/50 hover:shadow-md transition-all duration-300"
                    >
                      <Icon className="w-5 h-5 text-[#0f766e] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-slate-900">
                          {b.title}
                        </p>
                        <p className="text-[11px] text-slate-500 leading-relaxed mt-0.5">
                          {b.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* About the Company (Left Column Bottom) */}
            <div className="pt-6 border-t border-slate-200 space-y-4">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                About the Company
              </h2>
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-[#0f766e] text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                  {job.initials}
                </span>
                <span className="text-base font-bold text-slate-900">
                  {job.company}
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {job.companyAbout ||
                  `${job.company} is a fast-growing organization partnering with TalentZen to build high-performing teams.`}
              </p>
              <Link
                href="/jobs"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0f766e] hover:gap-2.5 transition-all"
              >
                <span>View All Jobs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            {/* Job Summary Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                Job Summary
              </h3>
              <div className="space-y-3 text-xs sm:text-sm">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-slate-500">
                    <Briefcase className="w-4 h-4 text-slate-400" />
                    Experience
                  </span>
                  <span className="font-semibold text-slate-900">
                    {job.experience || "2–4 years"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-slate-500">
                    <UserCheck className="w-4 h-4 text-slate-400" />
                    Employment Type
                  </span>
                  <span className="font-semibold text-slate-900">{job.type}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-slate-500">
                    <Building2 className="w-4 h-4 text-slate-400" />
                    Workplace
                  </span>
                  <span className="font-semibold text-slate-900">
                    {job.workplace || "Hybrid"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-slate-500">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    Location
                  </span>
                  <span className="font-semibold text-slate-900">
                    {job.location}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-slate-500">
                    <Layers className="w-4 h-4 text-slate-400" />
                    Salary
                  </span>
                  <span className="font-semibold text-slate-900">
                    {job.salary}
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="#apply-form"
                  className="w-full inline-flex items-center justify-center rounded-lg bg-[#0f766e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0d645d] transition-colors"
                >
                  Apply Now
                </a>
              </div>
            </div>

            {/* Apply for this Job Form Card */}
            <div
              id="apply-form"
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3"
            >
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                  Apply for this Job
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {job.title} &bull; {job.company}
                </p>
              </div>

              {submitted ? (
                <div className="py-8 text-center space-y-2 bg-[#eef7f6] rounded-xl p-4">
                  <CheckCircle2 className="w-9 h-9 text-[#0f766e] mx-auto" />
                  <p className="text-sm font-bold text-slate-900">
                    Application Submitted!
                  </p>
                  <p className="text-xs text-slate-600">
                    Our recruitment team will review your profile and reach out soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-semibold text-[#0f766e] underline cursor-pointer"
                  >
                    Submit another application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApply} className="space-y-2.5">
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
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0f766e] focus:outline-none"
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
                      placeholder="Enter your email address"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0f766e] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Enter your phone number"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0f766e] focus:outline-none"
                    />
                  </div>

                  <div className="relative">
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Total Experience <span className="text-red-500">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setExpOpen(!expOpen)}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-left flex items-center justify-between focus:border-[#0f766e] focus:outline-none cursor-pointer"
                    >
                      <span className={experience ? "text-slate-900" : "text-slate-400"}>
                        {experience || "Select total experience"}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#0f766e] transition-transform duration-200 ${
                          expOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {expOpen && (
                      <div className="absolute left-0 right-0 top-full mt-1 z-30 bg-white rounded-xl shadow-xl border border-slate-200 py-1 overflow-hidden">
                        {["0–1 years", "1–3 years", "3–5 years", "5+ years"].map((opt) => {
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

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Portfolio / LinkedIn URL
                    </label>
                    <input
                      type="url"
                      value={portfolio}
                      onChange={(e) => setPortfolio(e.target.value)}
                      placeholder="https://your-portfolio-or-linkedin.com"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0f766e] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Resume (Required) <span className="text-red-500">*</span>
                    </label>
                    <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/70 p-3 text-center cursor-pointer hover:border-[#0f766e]/50 transition-colors">
                      <UploadCloud className="w-6 h-6 text-[#0f766e] mb-1" />
                      <span className="text-xs font-bold text-[#0f766e]">
                        {resumeName || "Upload Resume"}
                      </span>
                      <span className="text-[10px] text-slate-400 mt-0.5">
                        PDF, DOC, DOCX (Max 5 MB)
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) setResumeName(file.name);
                        }}
                      />
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Cover Letter (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={coverLetter}
                      onChange={(e) => setCoverLetter(e.target.value)}
                      placeholder={`Tell us briefly about your interest in ${job.company}...`}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0f766e] focus:outline-none"
                    />
                  </div>

                  <label className="flex items-start gap-2 text-[11px] text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="mt-0.5 accent-[#0f766e]"
                    />
                    <span>
                      I agree to the processing of my personal data as described
                      in the{" "}
                      <Link href="/contact" className="text-[#0f766e] underline">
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
              )}
            </div>
          </div>
        </div>

        {/* Related Jobs */}
        <div className="pt-8 border-t border-slate-200 space-y-5">
          <h2 className="text-xl font-extrabold text-slate-900">
            Related Jobs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedJobs.map((rel) => (
              <div
                key={rel.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-[#0f766e] hover:shadow-md transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-[#0f766e] text-white text-xs font-extrabold flex items-center justify-center">
                      {rel.initials}
                    </span>
                    <span className="text-xs font-bold text-slate-700">
                      {rel.company}
                    </span>
                  </div>
                  <Bookmark className="w-4 h-4 text-slate-400" />
                </div>

                <h3 className="text-base font-extrabold text-slate-900">
                  {rel.title}
                </h3>

                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {rel.location}
                  </span>
                  <span>|</span>
                  <span className="inline-flex items-center gap-1">
                    <Briefcase className="w-3.5 h-3.5" />
                    {rel.type}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs font-bold text-slate-800">
                    {rel.salary}
                  </span>
                  <Link
                    href={rel.href}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#ccfbf1] px-3.5 py-1.5 text-xs font-bold text-[#0f766e] hover:bg-[#0f766e] hover:text-white transition-colors"
                  >
                    <span>View Job</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
