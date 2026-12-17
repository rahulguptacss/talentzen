"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Check,
} from "lucide-react";
import type { ContactData } from "@/components/types";

interface ContactProps {
  data: ContactData;
}

const INQUIRY_OPTIONS = [
  "Hire Talent / Permanent Recruitment",
  "Executive Search",
  "Contract Staffing",
  "HR Consulting",
  "Job Seeker / Career",
  "General Inquiry",
];

export default function Contact({ data }: ContactProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [inquiryType, setInquiryType] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    router.push("/thank-you");
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2">
                <span className="w-6 h-0.5 bg-[#0f766e] rounded-full" />
                <p className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">
                  {data.eyebrow}
                </p>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {data.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {data.subtitle}
              </p>
            </div>

            <div className="space-y-3.5">
              <a
                href={`tel:${data.phone.replace(/\s+/g, "")}`}
                className="flex items-start gap-4 rounded-2xl border border-slate-200/80 p-4 hover:border-[#0f766e]/40 hover:bg-[#eef7f6]/40 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-[#eef7f6] flex items-center justify-center text-[#0f766e] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Phone
                  </h3>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">
                    {data.phone}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${data.email}`}
                className="flex items-start gap-4 rounded-2xl border border-slate-200/80 p-4 hover:border-[#0f766e]/40 hover:bg-[#eef7f6]/40 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-[#eef7f6] flex items-center justify-center text-[#0f766e] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Email
                  </h3>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">
                    {data.email}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-slate-200/80 p-4">
                <div className="w-11 h-11 rounded-xl bg-[#eef7f6] flex items-center justify-center text-[#0f766e] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Office
                  </h3>
                  <p className="text-sm font-semibold text-slate-800 mt-0.5">
                    {data.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-slate-200/80 p-4">
                <div className="w-11 h-11 rounded-xl bg-[#eef7f6] flex items-center justify-center text-[#0f766e] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Working Hours
                  </h3>
                  <p className="text-sm font-semibold text-slate-800 mt-0.5">
                    {data.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-lg">
              {submitted ? (
                <div className="py-12 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#0f766e] mx-auto" />
                  <h3 className="text-xl font-extrabold text-slate-900">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Thank you for contacting TalentZen. Our recruitment
                    specialists will get back to you within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#0f766e] underline cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="mb-2">
                    <h3 className="text-xl font-extrabold text-slate-900">
                      Send Us a Message
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      Fill out the form below and our team will respond promptly.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0f766e] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1.5">
                        Work Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0f766e] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0f766e] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-800 mb-1.5">
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Your company name"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0f766e] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Custom Styled Dropdown */}
                  <div className="relative">
                    <label className="block text-xs font-bold text-slate-800 mb-1.5">
                      How Can We Help?
                    </label>
                    <button
                      type="button"
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-left flex items-center justify-between focus:border-[#0f766e] focus:outline-none cursor-pointer"
                    >
                      <span
                        className={
                          inquiryType ? "text-slate-900" : "text-slate-400"
                        }
                      >
                        {inquiryType || "Select an inquiry type"}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#0f766e] transition-transform duration-200 ${
                          dropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {dropdownOpen && (
                      <div className="absolute left-0 right-0 top-full mt-1.5 z-30 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 overflow-hidden">
                        {INQUIRY_OPTIONS.map((opt) => {
                          const selected = inquiryType === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                setInquiryType(opt);
                                setDropdownOpen(false);
                              }}
                              className={`w-full px-3.5 py-2 text-xs sm:text-sm text-left flex items-center justify-between transition-colors cursor-pointer ${
                                selected
                                  ? "bg-[#eef7f6] text-[#0f766e] font-bold"
                                  : "text-slate-700 hover:bg-[#eef7f6] hover:text-[#0f766e]"
                              }`}
                            >
                              <span>{opt}</span>
                              {selected && (
                                <Check className="w-4 h-4 text-[#0f766e]" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1.5">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your hiring needs or career goals..."
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0f766e] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f766e] px-7 py-3 text-sm font-semibold text-white shadow-md shadow-[#0f766e]/20 hover:bg-[#0d645d] hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <span>Send Message</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
