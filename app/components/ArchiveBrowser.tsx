"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowRight, Mail, X } from "lucide-react";
import {
  columnsIn,
  formatDate,
  getTopic,
  topics,
} from "@/app/data/columns";
import { formatDay } from "@/lib/format";
import { topicIcons } from "./topicIcons";

export type ArchiveItem = {
  id: string;
  href: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  minutes: number;
  image: string | null;
};

const PAGE = 12;
const field =
  "w-full border border-gray-300 rounded-lg p-3 bg-white text-black text-base";

/** Every archived article in one list: the columns, and anything moved here
 *  from Opinion. */
function ArchiveList({ items }: { items: ArchiveItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [oldestFirst, setOldestFirst] = useState(false);
  const [visible, setVisible] = useState(PAGE);

  const categories = useMemo(
    () => [...new Set(items.map((item) => item.category))].sort(),
    [items],
  );
  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return items
      .filter((item) => {
        const text = `${item.title} ${item.excerpt} ${item.category}`.toLowerCase();
        return (
          (!category || item.category === category) &&
          words.every((word) => text.includes(word))
        );
      })
      .sort((a, b) =>
        oldestFirst ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date),
      );
  }, [items, query, category, oldestFirst]);

  return (
    <section aria-labelledby="all-archived" className="mt-16">
      <h2 id="all-archived" className="text-3xl font-bold text-gray-900">
        All Archived Articles
      </h2>
      <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_16rem_11rem]">
        <input
          type="search"
          aria-label="Search the archive"
          placeholder="Search the archive"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisible(PAGE);
          }}
          className={field}
        />
        <select
          aria-label="Category"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setVisible(PAGE);
          }}
          className={field}
        >
          <option value="">All categories</option>
          {categories.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
        <select
          aria-label="Order"
          value={oldestFirst ? "oldest" : "newest"}
          onChange={(e) => setOldestFirst(e.target.value === "oldest")}
          className={field}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>
      <p role="status" className="mt-4 text-sm text-gray-600">
        {results.length === 1 ? "1 article" : `${results.length} articles`}
      </p>
      <ul className="mt-3 divide-y divide-gray-200 border-y border-gray-200">
        {results.slice(0, visible).map((item) => (
          <li key={item.id}>
            <Link href={item.href} className="group flex items-start gap-5 py-5">
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-gray-600">
                  {item.category}
                </span>
                <span
                  dir="auto"
                  className="mt-1 block text-xl font-bold text-gray-900 group-hover:underline"
                >
                  {item.title}
                </span>
                <span dir="auto" className="mt-1 line-clamp-2 text-gray-600">
                  {item.excerpt}
                </span>
                <span className="mt-2 block text-sm text-gray-500">
                  {formatDay(item.date)} · {item.minutes} min read
                </span>
              </span>
              {item.image && (
                <Image
                  src={item.image}
                  alt=""
                  width={320}
                  height={200}
                  className="h-20 w-28 shrink-0 rounded-lg object-cover sm:h-28 sm:w-44"
                />
              )}
            </Link>
          </li>
        ))}
      </ul>
      {results.length === 0 && (
        <p className="py-8 text-gray-600">
          Nothing matches that search. Try another word or category.
        </p>
      )}
      {visible < results.length && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setVisible((count) => count + PAGE)}
            className="px-6 py-3 bg-[#021B2C] hover:bg-[#012c49] text-white font-semibold rounded-lg transition"
          >
            Load More
          </button>
        </div>
      )}
    </section>
  );
}

export default function ArchiveBrowser({ items }: { items: ArchiveItem[] }) {
  const topic = getTopic(useSearchParams().get("topic"));
  const list = topic ? columnsIn(topic.id) : [];
  const Icon = topic ? topicIcons[topic.id] : null;

  return (
    <>
      <div className="bg-[#021B2C] text-white pt-32 pb-16 px-4 rounded-2xl">
        <div className="container mx-auto max-w-7xl">
          {topic && (
            <p className="text-white text-sm font-medium uppercase tracking-wider mb-2">
              Archive
            </p>
          )}
          <h1 className="text-4xl md:text-5xl font-bold">
            {topic ? topic.title : "ARTICLE ARCHIVE"}
          </h1>
          <p className="text-white mt-2 text-lg max-w-2xl">
            {topic
              ? topic.description
              : "A collection of published columns, research, historical perspectives, and political analysis."}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center px-3 py-1 bg-white/10 rounded-full text-sm">
              {topic ? list.length : items.length} Articles
            </span>
            {!topic && (
              <span className="inline-flex items-center px-3 py-1 bg-white/10 rounded-full text-sm">
                {topics.length} Topics
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {topic && Icon ? (
          <div className="mt-4 bg-white rounded-xl shadow-lg border border-gray-200 p-6 md:p-8 relative">
            <Link
              href="/archive"
              aria-label="Back to all topics"
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
            >
              <X className="w-6 h-6" />
            </Link>

            <div className="flex items-start gap-4 mb-6 pr-8">
              <div className="p-3 bg-[#021B2C]/10 rounded-full">
                <Icon className="w-8 h-8 text-[#021B2C]" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {topic.title}
                </h2>
                <p className="text-gray-600">{topic.description}</p>
              </div>
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Overview
            </h3>
            <p className="text-gray-700 leading-relaxed">{topic.overview}</p>

            <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">
              Columns
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {list.map((column) => (
                <li key={column.id}>
                  <Link
                    href={`/archive/${column.slug}`}
                    className="block h-full bg-gray-50 p-4 rounded-lg border border-gray-200 hover:border-[#021B2C] transition"
                  >
                    <span className="block font-semibold text-gray-900">
                      {column.title}
                    </span>
                    <span className="block mt-1 text-sm text-gray-600">
                      {column.excerpt}
                    </span>
                    <span className="block mt-2 text-xs text-gray-500">
                      {formatDate(column.date)} · {column.minutes} min read
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 p-4 bg-[#F0F7F3] rounded-lg border border-[#021B2C]/20">
              <h3 className="font-semibold text-[#021B2C] mb-3">
                Other Topics
              </h3>
              <ul className="flex flex-wrap gap-2">
                {topics
                  .filter((item) => item.id !== topic.id)
                  .map((item) => (
                    <li key={item.id}>
                      <Link
                        href={`/archive?topic=${item.id}`}
                        className="inline-block bg-white px-4 py-2 rounded-full text-sm text-gray-700 border border-gray-200 hover:border-[#021B2C] transition"
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/archive"
                className="inline-flex items-center px-6 py-3 bg-[#021B2C] hover:bg-[#012c49] text-white font-semibold rounded-lg transition"
              >
                All Topics
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link
                href="/contact-us"
                className="inline-flex items-center px-6 py-3 border border-gray-300 hover:bg-gray-50 text-gray-800 font-semibold rounded-lg transition"
              >
                Contact Me
                <Mail className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <>
            <h2 className="text-3xl font-bold text-gray-900 mt-4 mb-6">
              Columns By Topic
            </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {topics.map((item) => {
              const ItemIcon = topicIcons[item.id];
              return (
                <li key={item.id}>
                  <Link
                    href={`/archive?topic=${item.id}`}
                    className="block h-full bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:border-[#021B2C] hover:shadow-md transition"
                  >
                    <span className="flex items-center gap-3 mb-3">
                      <ItemIcon className="w-8 h-8 shrink-0 text-[#021B2C]" />
                      <span className="text-lg font-semibold text-gray-900">
                        {item.title}
                      </span>
                    </span>
                    <span className="block text-gray-600 text-sm">
                      {item.description}
                    </span>
                    <span className="block mt-3 text-sm font-semibold text-[#021B2C]">
                      {columnsIn(item.id).length} columns
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
            <ArchiveList items={items} />
          </>
        )}
      </div>
    </>
  );
}
