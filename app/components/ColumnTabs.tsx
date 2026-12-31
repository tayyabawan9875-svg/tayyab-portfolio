"use client";
import { useState } from "react";
import { topics, type Column, type TopicId } from "@/app/data/columns";
import ColumnCarousel from "./ColumnCarousel";
import { topicIcons } from "./topicIcons";

export default function ColumnTabs({ columns }: { columns: Column[] }) {
  const [activeTab, setActiveTab] = useState<TopicId>(topics[0].id);

  const currentColumns = columns.filter((column) => column.topic === activeTab).slice(0, 7);

  return (
    <section className="py-16 sm:py-24 relative bg-[#F5F5F5] overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Section - Only rendered once */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#021B2C]/10 px-3 py-1.5 text-xs font-medium text-[#021B2C] ring-1 ring-[#021B2C]/20 uppercase tracking-wider">
            Column Library
          </span>
          <div className="text-center lg:text-left pt-4">
            <p className="text-[#021B2C] uppercase tracking-[0.2em] sm:tracking-[0.3em] font-bold mb-4 text-sm sm:text-base">
              Read &amp; Reflect
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold leading-tight text-gray-900">
              Pick a topic below to see the latest columns written about it.
            </h1>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
          {topics.map((tab) => {
            const Icon = topicIcons[tab.id];
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-[#021B2C] text-white shadow-lg shadow-[#021B2C]/25 ring-2 ring-[#021B2C]/50"
                    : "bg-white text-gray-700 hover:bg-[#021B2C]/10 ring-1 ring-gray-200 hover:ring-[#021B2C]/30"
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 ${isActive ? "text-white" : "text-gray-500"}`}
                />
                {tab.title}
              </button>
            );
          })}
        </div>

        {/* Single Carousel Section - Renders only one carousel */}
        <div className="mt-12">
          {currentColumns.length > 0 ? (
            <ColumnCarousel key={activeTab} columns={currentColumns} />
          ) : (
            <p className="py-16 text-center text-gray-600">No columns on this topic yet.</p>
          )}
        </div>
      </div>
    </section>
  );
}