"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Mail, Target, Users, Layers, Handshake } from "lucide-react";
import type { TeamMember } from "@/components/types";

interface TeamDetailProps {
  member: TeamMember;
}

export default function TeamDetail({ member }: TeamDetailProps) {
  const [animateSkills, setAnimateSkills] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setAnimateSkills(true));
    return () => cancelAnimationFrame(id);
  }, []);
  const fullBio = member.fullBio || [
    member.bio,
    "Passionate about building high-performing teams, working closely with clients to understand their goals, design effective hiring strategies, and create great experiences for both organizations and candidates.",
  ];

  const expertise = member.expertise || [
    {
      title: "Strategic Recruitment",
      description: "Designs effective hiring strategies to attract top talent.",
    },
    {
      title: "People Leadership",
      description: "Builds and develops high-performing teams.",
    },
    {
      title: "Workforce Planning",
      description: "Aligns talent strategy with long-term business goals.",
    },
    {
      title: "Client Partnerships",
      description: "Creates trusted, long-term relationships that deliver results.",
    },
  ];
  const expertiseIcons = [Target, Users, Layers, Handshake];

  const skills = member.skills || [
    { name: "Talent Strategy", level: 92 },
    { name: "Leadership", level: 88 },
    { name: "HR Consulting", level: 84 },
    { name: "Client Relations", level: 94 },
  ];

  const journey = member.journey || [
    {
      title: "Recruitment Consultant",
      description: "Built a strong foundation in talent acquisition and client delivery.",
    },
    {
      title: "Head of Recruitment",
      description: "Led recruitment operations, scaled high-performing teams and client partnerships.",
    },
    {
      title: member.role,
      description: "Now leads TalentZen's vision, growth and people strategy.",
    },
  ];

  const approach =
    member.approach ||
    "People are at the heart of every successful organization. My approach is to bring clarity, partnership and a long-term mindset to every hiring challenge.";

  return (
    <section className="py-10 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Slash Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-500"
        >
          <Link href="/" className="text-[#0f766e] hover:underline">
            Home
          </Link>
          <span className="text-slate-400">/</span>
          <Link href="/team" className="text-[#0f766e] hover:underline">
            Our Team
          </Link>
          <span className="text-slate-400">/</span>
          <span className="text-slate-800 font-semibold truncate">
            {member.name}
          </span>
        </nav>

        {/* Top Profile Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-100 bg-[#eef7f6]">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-[300px] sm:h-[360px] object-cover object-top"
              />
              <span className="absolute -top-4 -right-4 w-14 h-14 rounded-full bg-[#a7f3d0]/90" />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">
                TEAM MEMBER
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                {member.name}
              </h1>
              <p className="text-base font-bold text-[#0f766e]">{member.role}</p>
            </div>

            <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
              {fullBio.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0f766e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0d645d] transition-colors"
              >
                <span className="font-extrabold">in</span>
                <span>Connect on LinkedIn</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[#0f766e] px-5 py-2.5 text-sm font-semibold text-[#0f766e] hover:bg-[#eef7f6] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Get in Touch</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Middle 2-Column Grid: Areas of Expertise + Professional Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Areas of Expertise */}
          <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              Areas of Expertise
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {expertise.map((item, idx) => {
                const Icon = expertiseIcons[idx % expertiseIcons.length];
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200/80 p-3.5 flex items-start gap-3 hover:border-[#0f766e]/40 hover:bg-[#eef7f6]/30 transition-all"
                  >
                    <Icon className="w-5 h-5 text-[#0f766e] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="text-[11px] text-slate-600 leading-relaxed mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Professional Skills */}
          <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              Professional Skills
            </h2>
            <div className="space-y-4 pt-1">
              {skills.map((skill) => (
                <div key={skill.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-800">
                    <span>{skill.name}</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#eef7f6] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0f766e] transition-all duration-1000 ease-out"
                      style={{
                        width: animateSkills ? `${skill.level}%` : "0%",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Professional Journey */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-6">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            Professional Journey
          </h2>
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="hidden md:block absolute top-2.5 left-[15%] right-[15%] h-0.5 bg-[#0f766e]/30 z-0" />
            {journey.map((step) => (
              <div key={step.title} className="relative z-10 text-center space-y-2">
                <div className="w-5 h-5 rounded-full bg-white border-4 border-[#0f766e] mx-auto" />
                <h3 className="text-sm font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* My Approach Quote Bar */}
        <div className="rounded-2xl bg-[#eef7f6] border border-[#0f766e]/15 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
          <span className="text-base font-extrabold text-[#0f766e] shrink-0 sm:border-r sm:border-[#0f766e]/25 sm:pr-6">
            My Approach
          </span>
          <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
            &ldquo;{approach}&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
}
