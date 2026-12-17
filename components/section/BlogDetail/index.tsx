"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Clock,
  Search,
  ArrowRight,
  Link2,
  CheckCircle2,
  Briefcase,
  GraduationCap,
  Users,
  Sparkles,
} from "lucide-react";
import type { BlogPost } from "@/components/types";

interface BlogDetailProps {
  post: BlogPost;
  allPosts: BlogPost[];
}

export default function BlogDetail({ post, allPosts }: BlogDetailProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const initials = post.author
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  const related = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const recentPosts = allPosts
    .filter((p) =>
      searchQuery.trim()
        ? p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
        : true
    )
    .slice(0, 3);

  const categories = Array.from(new Set(allPosts.map((p) => p.category)));
  const categoryIcons = [Briefcase, GraduationCap, Users, Sparkles];
  const tags = [
    "Hiring",
    "Recruitment",
    "Talent Acquisition",
    "HR Trends",
    "Career Growth",
    "Leadership",
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    router.push("/thank-you");
  };

  return (
    <article className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Slash Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-500"
        >
          <Link href="/" className="text-[#0f766e] hover:underline">
            Home
          </Link>
          <span className="text-slate-400">/</span>
          <Link href="/blog" className="text-[#0f766e] hover:underline">
            Blog
          </Link>
          <span className="text-slate-400">/</span>
          <span className="text-slate-800 font-semibold truncate">
            {post.title}
          </span>
        </nav>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Article Content */}
          <div className="lg:col-span-8 space-y-6">
            <header className="space-y-4">
              <span className="inline-block rounded-full bg-[#ccfbf1] px-3.5 py-1 text-xs font-bold text-[#0f766e]">
                {post.category}
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1 text-xs sm:text-sm text-slate-600">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-2 font-semibold text-slate-800">
                    <span className="w-7 h-7 rounded-full bg-[#0f766e] text-white text-[11px] font-bold flex items-center justify-center">
                      {initials}
                    </span>
                    {post.author}
                  </span>
                  <span className="text-slate-300">|</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#0f766e]" />
                    {post.date}
                  </span>
                  <span className="text-slate-300">|</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#0f766e]" />
                    {post.readTime}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span>Share:</span>
                  <button
                    type="button"
                    aria-label="Copy link"
                    onClick={() =>
                      typeof navigator !== "undefined" &&
                      navigator.clipboard?.writeText(window.location.href)
                    }
                    className="w-7 h-7 rounded-md border border-slate-200 flex items-center justify-center hover:border-[#0f766e] hover:text-[#0f766e] transition-colors cursor-pointer"
                  >
                    <Link2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </header>

            <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-[240px] sm:h-[380px] object-cover object-top"
              />
            </div>

            <div className="space-y-5 text-slate-700 text-sm sm:text-base leading-relaxed">
              {post.content.map((para, idx) => (
                <React.Fragment key={idx}>
                  <p>{para}</p>
                  {idx === 1 && (
                    <blockquote className="rounded-xl bg-[#eef7f6] border-l-4 border-[#0f766e] p-5 text-slate-800 font-semibold italic">
                      &ldquo;{post.excerpt}&rdquo;
                    </blockquote>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-100">
              <span className="text-xs font-bold text-slate-700 mr-1">
                Tags:
              </span>
              {[post.category, "Recruitment", "Talent Acquisition", "2026 Trends"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#eef7f6] px-3 py-1 text-xs font-semibold text-[#0f766e]"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>

            {/* About the Author */}
            <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-5 flex items-start gap-4">
              <span className="w-12 h-12 rounded-full bg-[#0f766e] text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                {initials}
              </span>
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  About the Author
                </p>
                <h3 className="text-base font-extrabold text-slate-900">
                  {post.author}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {post.authorRole} at TalentZen, sharing practical insights,
                  hiring strategies, and the latest trends in recruitment.
                </p>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Recent Posts */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3.5">
              <h3 className="text-base font-extrabold text-slate-900">
                Recent Posts
              </h3>
              <div className="space-y-3">
                {recentPosts.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blog/${item.slug}`}
                    className="group flex items-center gap-3"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-16 h-12 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 group-hover:text-[#0f766e] transition-colors line-clamp-2">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {item.date}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <div className="pt-8 border-t border-slate-200 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">
                RELATED ARTICLES
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                More Insights for Your Hiring Strategy
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <article
                  key={item.slug}
                  className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <Link
                      href={`/blog/${item.slug}`}
                      className="block relative h-44 overflow-hidden"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute bottom-3 left-3 rounded-full bg-[#ccfbf1] px-3 py-1 text-[11px] font-bold text-[#0f766e]">
                        {item.category}
                      </span>
                    </Link>
                    <div className="p-5 space-y-2">
                      <div className="flex items-center gap-3 text-[11px] text-slate-500">
                        <span>{item.date}</span>
                        <span>|</span>
                        <span>{item.readTime}</span>
                      </div>
                      <Link href={`/blog/${item.slug}`} className="block">
                        <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0f766e] transition-colors leading-snug">
                          {item.title}
                        </h3>
                      </Link>
                      <p className="text-xs text-slate-600 line-clamp-2">
                        {item.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-4 pt-3 border-t border-slate-100">
                    <Link
                      href={`/blog/${item.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0f766e] group-hover:gap-2.5 transition-all"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
