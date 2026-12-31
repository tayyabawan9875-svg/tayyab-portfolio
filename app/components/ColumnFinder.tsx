"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  formatDate,
  formatMonth,
  labelOf,
  monthsOf,
  topics,
  type Column,
} from "@/app/data/columns";

export default function ColumnFinder({ columns }: { columns: Column[] }) {
  const months = useMemo(() => monthsOf(columns), [columns]);
  const [keyword, setKeyword] = useState("");
  const [topic, setTopic] = useState("");
  const [month, setMonth] = useState("");
  const [length, setLength] = useState("");
  const [oldestFirst, setOldestFirst] = useState(false);
  const [results, setResults] = useState<Column[]>(columns);

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const words = keyword.toLowerCase().split(/\s+/).filter(Boolean);
    const found = columns.filter((column) => {
      const text =
        `${column.title} ${column.excerpt} ${labelOf(column)}`.toLowerCase();
      return (
        words.every((word) => text.includes(word)) &&
        (!topic || column.topic === topic) &&
        column.date.startsWith(month) &&
        (!length || (length === "short") === column.minutes <= 3)
      );
    });
    setResults(oldestFirst ? found.reverse() : found);
  };

  const breakdown = useMemo(
    () =>
      topics
        .map((item) => ({
          label: item.title,
          value: results.filter((column) => column.topic === item.id).length,
        }))
        .concat({
          label: "Other",
          value: results.filter((column) => !column.topic).length,
        })
        .filter((item) => item.value > 0),
    [results],
  );

  return (
    <div className="bg-white py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between gap-6 mb-10">
          <div className="w-full md:max-w-lg">
            <h1 className="text-[#021B2C] font-bold uppercase text-center md:text-start tracking-wide text-md sm:text-lg">
              Column Finder
            </h1>
            <h2 className="text-2xl md:text-3xl font-bold text-center md:text-start text-black mt-3">
              Find The Column You Are Looking For
            </h2>
          </div>
          <div className="w-full md:max-w-md text-center md:text-start">
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              Search the full collection by keyword, topic, month, or reading
              time, and go straight to the column you want.
            </p>
          </div>
        </div>

        {/* Main Content Split */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Inputs Section */}
          <form
            onSubmit={handleSearch}
            className="w-full lg:w-2/3 bg-white shadow-md border border-gray-400 rounded-xl p-5 sm:p-8">
            <h3 className="text-lg sm:text-xl font-semibold text-black mb-6">
              Choose what interests you and see the matching columns.
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="finder-keyword"
                    className="block text-sm font-medium text-black mb-2"
                  >
                    Keyword
                  </label>
                  <input
                    id="finder-keyword"
                    type="text"
                    value={keyword}
                    placeholder="e.g. amendment, water, elections"
                    onChange={(e) => setKeyword(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-3 text-black text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="finder-topic"
                    className="block text-sm font-medium text-black mb-2"
                  >
                    Topic
                  </label>
                  <select
                    id="finder-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-3 text-black text-sm"
                  >
                    <option value="">All topics</option>
                    {topics.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="finder-month"
                    className="block text-sm font-medium text-black mb-2"
                  >
                    Month
                  </label>
                  <select
                    id="finder-month"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-3 text-black text-sm"
                  >
                    <option value="">Any month</option>
                    {months.map((item) => (
                      <option key={item} value={item}>
                        {formatMonth(item)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="finder-length"
                    className="block text-sm font-medium text-black mb-2"
                  >
                    Reading Time
                  </label>
                  <select
                    id="finder-length"
                    value={length}
                    onChange={(e) => setLength(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg p-3 text-black text-sm"
                  >
                    <option value="">Any length</option>
                    <option value="short">Up to 3 minutes</option>
                    <option value="long">More than 3 minutes</option>
                  </select>
                </div>

                <div className="pt-1">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={oldestFirst}
                      onChange={(e) => setOldestFirst(e.target.checked)}
                      className="h-5 w-5 accent-[#021B2C]"
                    />
                    <span className="text-black font-medium text-sm">
                      Show oldest first
                    </span>
                  </label>
                </div>
              </div>
            </div>

            <p className="text-gray-500 text-sm mt-8">
              Every column can be read in full on this website.
            </p>

            <button
              type="submit"
              className="bg-[#021B2C] text-white rounded-lg p-3 font-semibold mt-5 w-full transition duration-300 hover:-translate-y-1 hover:bg-[#021B2C]"
            >
              Find Columns
            </button>
          </form>

          {/* Results Display Section */}
          <div className="w-full lg:w-1/3 bg-[#202020] text-white rounded-xl p-6 sm:p-8 flex flex-col">
            <p className="text-gray-300 text-sm text-center">
              Columns found
            </p>

            <p
              role="status"
              className="text-4xl sm:text-5xl font-bold mt-3 text-center break-all"
            >
              {results.length}
            </p>

            <h3 className="text-lg font-bold mt-8 text-center">
              {results.length === 0
                ? "Try a different search"
                : results.length <= 8
                  ? "Your Columns"
                  : "By Topic"}
            </h3>

            <div className="mt-6 space-y-4 flex-1">
              {results.length <= 8
                ? results.map((column) => (
                    <Link
                      key={column.id}
                      href={column.href}
                      className="block hover:underline"
                    >
                      <span className="block font-bold text-sm">
                        {column.title}
                      </span>
                      <span className="text-gray-400 text-xs">
                        {formatDate(column.date)}
                      </span>
                    </Link>
                  ))
                : breakdown.map(({ label, value }) => (
                    <div
                      key={label}
                      className="flex justify-between items-center gap-4"
                    >
                      <span className="text-gray-400 text-sm">{label}</span>
                      <span className="font-bold text-sm tabular-nums">
                        {value}
                      </span>
                    </div>
                  ))}
            </div>

            <Link
              href={topic ? `/archive?topic=${topic}` : "/archive"}
              className="block w-full mt-8 bg-white text-black text-center py-3 rounded-lg font-semibold hover:bg-gray-100 transition text-sm"
            >
              Browse By Topic
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
