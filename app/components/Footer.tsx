"use client";

import Link from "next/link";
import Image from "next/image";
import FooterText from "./FooterText";
import { ArrowUp, Mail, MessageCircle, Phone } from "lucide-react";
import { site } from "@/app/data/site";
import { socialIcons } from "./socialIcons";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div data-no-print className="bg-[#1c1c1c] text-white rounded-t-3xl px-6 py-10 md:px-10 w-full mx-auto mt-10">
      {/* Top CTA Section */}
      <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold leading-snug">
          Ready To Join The <br className="hidden sm:block" /> Conversation?
        </h2>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <Link href="/contact-us">
            <button className="bg-[#021B2C] px-6 py-3 rounded-xl transition-transform duration-300 hover:translate-y-1 w-full sm:w-auto">
              Contact me
            </button>
          </Link>
        </div>
      </div>

      <hr className="border-gray-700 my-10" />

      {/* Main Content Columns */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-10">
        {/* Contact Info Column */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact Tayyab Awan</h3>
          <p className="mb-2 flex items-center gap-2">
            <Phone className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
            <Link
              href={site.phoneLink}
              className="hover:text-gray-300 transition-colors"
            >
              {site.phone}
            </Link>
          </p>

          <p className="mb-2 flex items-center gap-2">
            <Mail className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
            <Link
              href={`mailto:${site.email}`}
              className="break-all hover:text-gray-300 transition-colors"
            >
              {site.email}
            </Link>
          </p>
          <p className="mb-4 flex flex-row items-start gap-2">
            <MessageCircle className="w-5 h-5 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <a
              href={site.whatsappChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-300 transition-colors flex flex-col items-start gap-1"
            >
              The Indus Channel on WhatsApp
            </a>
          </p>
          {/* Social Links Row */}
          <div className="flex items-center gap-3 w-full">
            {socialIcons.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.alt}
                className="w-9 h-8 md:w-10 md:h-10 hover:text-gray-600 text-white hover:bg-white transition-colors rounded-full border border-white flex items-center justify-center hover:bg-white hover:text-[#1c1c1c] transition"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* logo + Scroll-to-top Column */}
        <div className="flex flex-row-reverse md:flex-col items-center md:items-end justify-between md:justify-end gap-6 md:gap-0">
          <button
            onClick={scrollToTop}
            className="w-14 h-14 rounded-full bg-[#021B2C] flex items-center justify-center flex-shrink-0 transition-transform hover:-translate-y-1 active:translate-y-0"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-7 h-7" aria-hidden="true" />
          </button>

          <div className="flex flex-col items-center md:mt-20">
            <Image
              src={site.logo}
              alt="Tayyab Awan logo"
              width={1536}
              height={1024}
              sizes="128px"
              className="w-32 h-auto"
            />
          </div>
        </div>
      </div>
      <FooterText />
    </div>
  );
}
