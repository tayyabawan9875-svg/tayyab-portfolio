"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  User,
  Phone,
  Mail,
  ArrowRight,
  CheckCircle,
  GraduationCap,
  MessageSquare,
  PenLine,
} from "lucide-react";
import { site } from "@/app/data/site";

const purposes = [
  {
    name: "Discuss a column",
    detail: "A question or a different view on something I have written",
  },
  {
    name: "Academic collaboration",
    detail: "Research in History, Political Science, or public affairs",
  },
  {
    name: "Writing request",
    detail: "A column, essay, or article",
  },
  {
    name: "Educational or professional opportunity",
    detail: "Teaching, administration, or public service",
  },
];

const GetInTouch: React.FC = () => {
  const [selectedPurpose, setSelectedPurpose] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const mailLink = `mailto:${site.email}?subject=${encodeURIComponent(
    selectedPurpose || "Message from your website",
  )}`;

  return (
    <section className="min-h-screen bg-[#F5F5F5] py-12 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#021B2C]/10 px-4 py-2 text-sm font-medium text-[#021B2C] ring-1 ring-[#021B2C]/20 mb-4">
            <CheckCircle className="h-4 w-4" />
            Get In Touch
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-[#021B2C] tracking-tight">
            Start A Conversation
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Thoughtful conversations about Pakistan and the world are always
            welcome.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl ring-1 ring-gray-100 overflow-hidden">
          {/* Purpose selection */}
          <div className="p-6 sm:p-8 border-b border-gray-100">
            <div className="flex items-start gap-3 mb-4">
              <User className="h-5 w-5 text-[#021B2C] mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-semibold text-[#021B2C]">
                  What would you like to talk about?
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Choose from the list below and it will be added to your email.
                </p>
              </div>
            </div>

            {/* Dropdown */}
            <div className="relative max-w-md">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 text-left text-gray-700 transition-all hover:border-[#021B2C]/50 focus:border-[#021B2C] focus:ring-2 focus:ring-[#021B2C]/20"
              >
                <span className="flex items-center gap-2">
                  {selectedPurpose ? (
                    <>
                      <User className="h-4 w-4 text-[#021B2C]" />
                      <span className="font-medium">{selectedPurpose}</span>
                    </>
                  ) : (
                    <span className="text-gray-400">
                      Select a subject...
                    </span>
                  )}
                </span>
                <ChevronDown
                  className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isDropdownOpen && (
                <div className="absolute z-10 mt-2 w-full rounded-xl border border-gray-200 bg-white shadow-lg overflow-hidden">
                  {purposes.map((purpose, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setSelectedPurpose(purpose.name);
                        setIsDropdownOpen(false);
                      }}
                      className="w-full px-4 py-3 text-left hover:bg-[#021B2C]/5 transition-colors border-b border-gray-50 last:border-b-0"
                    >
                      <div className="font-medium text-gray-800">
                        {purpose.name}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {purpose.detail}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <p className="text-sm text-gray-500 mt-3">
              Not on the list? Leave it blank and write about anything else.
            </p>
          </div>

          {/* Profile */}
          <div className="p-6 sm:p-8 border-b border-gray-100 bg-gradient-to-r from-[#021B2C]/5 to-[#021B2C]/5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <div className="flex-shrink-0">
                <div className="h-20 w-20 rounded-full bg-[#021B2C] flex items-center justify-center text-white text-2xl font-bold overflow-hidden">
                  <img
                    src={site.photo}
                    alt=""
                    width={40}
                    height={40}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-xl font-bold text-[#021B2C]">
                    {site.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#021B2C] px-2.5 py-0.5 text-xs font-medium text-white">
                    <PenLine className="h-3 w-3" />
                    Columnist
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
                  <span className="flex items-center gap-1.5">
                    <Phone className="h-4 w-4 text-[#021B2C]" />
                    <a
                      href={site.phoneLink}
                      className="hover:text-[#021B2C] transition-colors"
                    >
                      {site.phone}
                    </a>
                  </span>
                  <span className="hidden sm:block text-gray-300">|</span>
                  <span className="flex items-center gap-1.5">
                    <Mail className="h-4 w-4 text-[#021B2C]" />
                    <a
                      href={`mailto:${site.email}`}
                      className="hover:text-[#021B2C] transition-colors"
                    >
                      {site.email}
                    </a>
                  </span>
                  <span className="hidden sm:block text-gray-300">|</span>
                  <span className="flex items-center gap-1.5">
                    <GraduationCap className="h-4 w-4 text-[#021B2C]" />
                    University of Sargodha
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="p-6 sm:p-8">
            <div className="rounded-xl bg-[#021B2C] p-6 sm:p-8 text-center">
              <div className="flex flex-col items-center gap-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-6 w-6 text-white" />
                  <span className="text-white font-medium">
                    Send me an email
                  </span>
                </div>
                <p className="text-white/80 text-sm max-w-md">
                  Your email app will open with the subject already filled in.
                </p>
                <a
                  href={mailLink}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-[#021B2C] font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  Write An Email
                  <ArrowRight className="h-5 w-5" />
                </a>
                <div className="flex items-center gap-4 text-xs text-white/60 mt-2">
                  <span className="flex items-center gap-1">
                    <CheckCircle className="h-3.5 w-3.5" />
                    History
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <CheckCircle className="h-3.5 w-3.5" />
                    Politics
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <CheckCircle className="h-3.5 w-3.5" />
                    Public Affairs
                  </span>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
              <span className="flex items-center gap-2">
                <span className="h-8 w-8 rounded-full bg-[#021B2C]/10 flex items-center justify-center">
                  <GraduationCap className="h-4 w-4 text-[#021B2C]" />
                </span>
                <span>Dual Master&apos;s degrees</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="h-8 w-8 rounded-full bg-[#021B2C]/10 flex items-center justify-center">
                  <MessageSquare className="h-4 w-4 text-[#021B2C]" />
                </span>
                <span>3.5 years of teaching</span>
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default GetInTouch;
