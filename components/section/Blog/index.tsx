import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import type { BlogData } from "@/components/types";

interface BlogProps {
  data: BlogData;
  limit?: number;
}

export default function Blog({ data, limit }: BlogProps) {
  const posts = limit ? data.posts.slice(0, limit) : data.posts;

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">
              {data.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {data.title}
            </h2>
            <p className="text-sm text-slate-600 max-w-xl">{data.subtitle}</p>
          </div>

          {limit && (
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-lg border border-[#0f766e]/30 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0f766e] hover:bg-[#0f766e] hover:text-white transition-colors shrink-0"
            >
              <span>View All Articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="block relative h-48 overflow-hidden"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#ccfbf1] px-3.5 py-1 text-[11px] font-bold text-[#0f766e] shadow-xs">
                    {post.category}
                  </span>
                </Link>

                <div className="p-5 space-y-3">
                  <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {post.date}
                    </span>
                    <span className="text-slate-300">|</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {post.readTime}
                    </span>
                  </div>

                  <Link href={`/blog/${post.slug}`} className="block">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#0f766e] transition-colors leading-snug">
                      {post.title}
                    </h3>
                  </Link>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3.5 border-t border-slate-100">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0f766e] group-hover:gap-2.5 transition-all"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
