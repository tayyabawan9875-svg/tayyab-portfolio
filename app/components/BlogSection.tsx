"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Newspaper, Sparkles, Tag } from "lucide-react";
import {
  formatDate,
  formatMonth,
  labelOf,
  monthsOf,
  pictureOf,
  topics,
  type Column,
  type TopicId,
} from "@/app/data/columns";
import { site } from "@/app/data/site";

const BlogSection: React.FC<{ columns: Column[] }> = ({ columns }) => {
  const totalWords = columns.reduce((sum, column) => sum + column.words, 0);
  const months = monthsOf(columns);
  const period =
    months.length > 1
      ? `Months, ${formatMonth(months[0])} to ${formatMonth(months[months.length - 1])}`
      : months.length === 1
        ? `Month, ${formatMonth(months[0])}`
        : "Months";
  const [visiblePosts, setVisiblePosts] = React.useState(6);
  const [selectedCategory, setSelectedCategory] = React.useState<TopicId | null>(
    null,
  );

  const filteredPosts = selectedCategory
    ? columns.filter((post) => post.topic === selectedCategory)
    : columns;

  const displayedPosts = filteredPosts.slice(0, visiblePosts);

  const loadMore = () => {
    setVisiblePosts((prev) => Math.min(prev + 3, filteredPosts.length));
  };

  return (
    <section className="py-16 sm:py-24 bg-[#F5F5F5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#021B2C]/10 px-4 py-2 text-sm font-medium text-[#021B2C] ring-1 ring-[#021B2C]/20 mb-4">
              <Newspaper className="h-4 w-4" />
              My Columns
            </div>
            <h2 className="text-4xl font-bold tracking-tight text-[#021B2C] sm:text-5xl">
              Latest Insights
            </h2>
            <p className="mt-2 text-lg text-gray-600">
              Pakistan&apos;s politics, history, and the wider world
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/archive"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#021B2C] hover:text-[#021B5C] transition-colors"
            >
              View All Columns
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <button
            onClick={() => {
              setSelectedCategory(null);
              setVisiblePosts(6);
            }}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              selectedCategory === null
                ? "bg-[#021B2C] text-white shadow-lg shadow-[#021B2C]/25"
                : "bg-white text-gray-600 hover:bg-[#021B2C]/10 ring-1 ring-gray-200"
            }`}
          >
            All Columns
          </button>
          {topics.map((topic) => (
            <button
              key={topic.id}
              onClick={() => {
                setSelectedCategory(topic.id);
                setVisiblePosts(6);
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === topic.id
                  ? "bg-[#021B2C] text-white shadow-lg shadow-[#021B2C]/25"
                  : "bg-white text-gray-600 hover:bg-[#021B2C]/10 ring-1 ring-gray-200"
              }`}
            >
              {topic.title}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {displayedPosts.map((post) => (
            <article
              key={post.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg ring-1 ring-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-[#021B2C]/20 flex flex-col"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[16/10]">
                <img
                  src={pictureOf(post, 800, 500)}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#021B2C]/60 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#021B2C]/90 backdrop-blur-sm px-3 py-1.5 text-xs font-medium text-white">
                    <Tag className="h-3 w-3" />
                    {labelOf(post)}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs text-white/80">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{formatDate(post.date)}</span>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-[#021B2C] group-hover:text-[#021B2C] transition-colors line-clamp-2">
                  <Link href={post.href} className="hover:underline">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-gray-500 line-clamp-3 flex-1">
                  {post.excerpt}
                </p>

                {/* Footer */}
                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-3">
                  <img
                    src={site.photo}
                    alt=""
                    className="h-9 w-9 rounded-full ring-2 ring-[#021B2C]/20 object-cover object-top"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#021B2C] truncate">
                      {site.name}
                    </p>
                    <p className="text-xs text-gray-400 truncate">
                      {post.minutes} min read
                    </p>
                  </div>
                  <Link
                    href={post.href}
                    aria-label={`Read ${post.title}`}
                    className="inline-flex items-center justify-center rounded-full bg-[#021B2C]/10 p-2 text-[#021B2C] hover:bg-[#021B2C] hover:text-white transition-all duration-300"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Load More */}
        {visiblePosts < filteredPosts.length && (
          <div className="mt-10 text-center">
            <button
              onClick={loadMore}
              className="inline-flex items-center gap-2 rounded-full bg-[#021B2C] px-8 py-3.5 text-sm font-medium text-white shadow-lg shadow-[#021B2C]/25 hover:bg-[#021B2C] transition-all duration-300 hover:scale-105"
            >
              <Sparkles className="h-4 w-4" />
              Load More Columns
            </button>
          </div>
        )}

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-4 text-center ring-1 ring-gray-100">
            <div className="text-2xl font-bold text-[#021B2C]">
              {columns.length}
            </div>
            <div className="text-xs text-gray-500">Columns</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center ring-1 ring-gray-100">
            <div className="text-2xl font-bold text-[#021B2C]">
              {topics.length}
            </div>
            <div className="text-xs text-gray-500">Topics</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center ring-1 ring-gray-100">
            <div className="text-2xl font-bold text-[#021B2C]">{Math.floor(totalWords / 1000)}k+</div>
            <div className="text-xs text-gray-500">Words</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center ring-1 ring-gray-100">
            <div className="text-2xl font-bold text-[#021B2C]">{months.length}</div>
            <div className="text-xs text-gray-500">{period}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
