"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Mail, BookOpen, Lock, CheckCircle2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { socialIcons } from "./socialIcons";


export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const firstName = formData.get("firstName") as string;
    const lastName = formData.get("lastName") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const state = formData.get("state") as string;
    const primaryGoal = formData.get("primaryGoal") as string;
    const message = formData.get("message") as string;

    const emailSubject = encodeURIComponent(
      `Website message from ${firstName} ${lastName}`,
    );
    const emailBody = encodeURIComponent(
      `Name: ${firstName} ${lastName}
Email: ${email}
Phone: ${phone}
Province / Region: ${state}
Purpose: ${primaryGoal}

Message:
${message || "No additional message provided."}

---
This message was sent from the Tayyab Awan website.`,
    );

    window.open(
      `mailto:mtaiza9875@gmail.com?subject=${emailSubject}&body=${emailBody}`,
      "_blank",
    );

    setIsSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#021B2C] flex items-center justify-center">
        <div className="max-w-2xl mx-auto bg-white shadow-lg p-8 border border-slate-200 rounded-2xl text-center">
          <div className="w-16 h-16 bg-[#021B2C] flex items-center justify-center mx-auto mb-4 rounded-full">
            <CheckCircle2 className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-2">
            Message Ready!
          </h3>
          <p className="text-slate-600 mb-2">
            Your email client has been opened with your message pre-filled.
          </p>
          <p className="text-slate-500 text-sm mb-6">
            If it didn&apos;t open, please contact us directly at{" "}
            <a
              href="mailto:mtaiza9875@gmail.com"
              className="text-[#021B2C] underline font-medium"
            >
              mtaiza9875@gmail.com
            </a>
          </p>
          <Button
            onClick={() => setSubmitted(false)}
            className="bg-[#021B2C] hover:bg-[#003B1A] text-white"
          >
            Send Another Message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f5f5f5] min-h-screen text-[#1f1f1f]">
      {/* Hero Section */}
      <div className="relative rounded-2xl text-white py-16 sm:py-24 text-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=2073&q=80")',
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.4,
          }}
        />
        <div className="absolute inset-0 z-1 bg-[#021B2C] opacity-65" />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <p className="text-white uppercase tracking-[4px] font-bold text-xs sm:text-sm mb-3">
            Columnist · Political Analyst · Educator
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Contact Tayyab Awan
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto font-light">
            Interested in history, politics, or public affairs? Let&apos;s connect.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-12 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column - Contact Info */}
          <div className="lg:col-span-5 space-y-10">
            {/* Profile Section */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                Hi, I&apos;m Tayyab Awan
              </h2>
              <p className="text-2xl font-semibold text-[#021B2C] mb-4">
                Columnist &amp; Political Analyst
              </p>
              <p className="text-gray-600 leading-relaxed text-[15px]">
                I am a columnist, political affairs writer, and academic
                professional holding dual Master&apos;s degrees in History and
                Political Science from the University of Sargodha, with 3.5
                years of teaching experience.
              </p>
              <p className="text-gray-600 leading-relaxed text-[15px] mt-4">
                I write about the institutions, ideas, decisions, and
                developments that shape Pakistan and the international
                community. Whether you are interested in academic collaboration,
                research, writing, or professional engagement, I would be
                pleased to connect.
              </p>
            </div>

            {/* Quick Contact */}
            <div className="border-t border-gray-300 pt-8 space-y-6">
              <h3 className="font-semibold text-lg">Contact Me</h3>

              <a
                href="tel:+923411619176"
                className="flex items-start gap-4 group"
              >
                <div className="w-10 h-10 rounded-full bg-white border border-gray-300 flex items-center justify-center text-[#021B2C] shrink-0 group-hover:bg-[#021B2C] group-hover:text-white transition">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-lg text-gray-900 leading-tight group-hover:text-[#021B2C] transition">
                    0341 1619176
                  </p>
                  <p className="text-gray-500 text-xs mt-1">Phone</p>
                </div>
              </a>

              <a
                href="mailto:mtaiza9875@gmail.com"
                className="flex items-start gap-4 group"
              >
                <div className="w-10 h-10 rounded-full bg-white border border-gray-300 flex items-center justify-center text-[#021B2C] shrink-0 group-hover:bg-[#021B2C] group-hover:text-white transition">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-lg text-gray-900 leading-tight group-hover:text-[#021B2C] transition break-all">
                    mtaiza9875@gmail.com
                  </p>
                  <p className="text-gray-500 text-xs mt-1">Email</p>
                </div>
              </a>

              <a
                href="https://whatsapp.com/channel/0029VbC5i7R8qIzl8TJCuZ3P"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 group"
              >
                <div className="w-10 h-10 rounded-full bg-white border border-gray-300 flex items-center justify-center text-[#021B2C] shrink-0 group-hover:bg-[#021B2C] group-hover:text-white transition">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-md text-gray-900 leading-tight group-hover:text-[#021B2C] transition">
                    The Indus Channel
                  </p>
                  <p className="text-gray-600 text-sm mt-1">
                    Follow on WhatsApp
                  </p>
                </div>
              </a>

              <Link
                href="/archive"
                className="flex items-start gap-4 group"
              >
                <div className="w-10 h-10 rounded-full bg-white border border-gray-300 flex items-center justify-center text-[#021B2C] shrink-0 group-hover:bg-[#021B2C] group-hover:text-white transition">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-md text-gray-900 leading-tight group-hover:text-[#021B2C] transition">
                    My Columns
                  </p>
                  <p className="text-gray-600 text-sm mt-1">
                    Read them all on this website
                  </p>
                </div>
              </Link>
            </div>

            {/* Social Icons */}
            <div className="border-t border-gray-300 pt-8">
              <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-500 mb-4">
                Follow &amp; Connect
              </h3>
              <div className="flex flex-wrap gap-3">
                {socialIcons.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-8 md:w-10 md:h-10 hover:text-white text-[#021B2C] hover:bg-[#021B2C] transition-colors rounded-full border border-[#021B2C] flex items-center justify-center hover:bg-[#021B2C] transition"
                    aria-label={social.alt}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-300 pt-8">
              <p className="text-sm text-gray-500">
                <span className="font-semibold">Education:</span> MA History (2022)
                · MA Political Science (2023) · University of Sargodha
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white shadow-lg border border-gray-200 rounded-2xl p-6 sm:p-10">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                Send a Message
              </h3>

              <div className="flex flex-wrap gap-3 mb-6">
                <a
                  href="mailto:mtaiza9875@gmail.com"
                  className="flex items-center gap-2 text-xs text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-full transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  mtaiza9875@gmail.com
                </a>
                <a
                  href="tel:+923411619176"
                  className="flex items-center gap-2 text-xs text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-full transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  0341 1619176
                </a>
              </div>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-2">
                      First Name *
                    </label>
                    <input
                      name="firstName"
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#021B2C] bg-gray-50"
                      placeholder="First name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-2">
                      Last Name *
                    </label>
                    <input
                      name="lastName"
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#021B2C] bg-gray-50"
                      placeholder="Last name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-2">
                      Email Address *
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#021B2C] bg-gray-50"
                      placeholder="name@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-2">
                      Phone Number *
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#021B2C] bg-gray-50"
                      placeholder="03XX XXXXXXX"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-2">
                    Province / Region *
                  </label>
                  <select
                    name="state"
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#021B2C] bg-gray-50 text-slate-900"
                  >
                    <option value="">Select a province or region...</option>
                    <option value="Punjab">Punjab</option>
                    <option value="Sindh">Sindh</option>
                    <option value="Khyber Pakhtunkhwa">Khyber Pakhtunkhwa</option>
                    <option value="Balochistan">Balochistan</option>
                    <option value="Islamabad Capital Territory">Islamabad Capital Territory</option>
                    <option value="Gilgit-Baltistan">Gilgit-Baltistan</option>
                    <option value="Azad Jammu and Kashmir">Azad Jammu and Kashmir</option>
                    <option value="Outside Pakistan">Outside Pakistan</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-2">
                    Purpose *
                  </label>
                  <select
                    name="primaryGoal"
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#021B2C] bg-gray-50 text-slate-900"
                  >
                    <option value="">Select a purpose...</option>
                    <option value="Academic collaboration">Academic collaboration</option>
                    <option value="Educational opportunity">Educational opportunity</option>
                    <option value="Research">Research</option>
                    <option value="Writing">Writing</option>
                    <option value="Professional engagement">Professional engagement</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#021B2C] bg-gray-50 resize-none"
                    placeholder="Write your message here..."
                  ></textarea>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#021B2C] hover:bg-[#003B1A] text-white font-semibold py-6 rounded-xl disabled:opacity-70 transition transform duration-300 hover:-translate-y-0.5 shadow-md"
                >
                  {isSubmitting ? "Opening Email..." : "Send Message"}
                </Button>

                <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                  <Lock className="w-3.5 h-3.5" />
                  <span>
                    Your email client will open with your message pre-filled
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12 text-xs text-gray-500 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex flex-wrap items-start gap-x-6 gap-y-2 font-medium text-gray-700 text-sm">
            <span>
              Tayyab Awan · Columnist · Political Analyst · Academic Writer ·
              Educator
            </span>
            <a
              href="tel:+923411619176"
              className="hover:text-[#021B2C] transition"
            >
              0341 1619176
            </a>
            <a
              href="mailto:mtaiza9875@gmail.com"
              className="hover:text-[#021B2C] transition"
            >
              mtaiza9875@gmail.com
            </a>
            <a
              href="https://medium.com/@mtaiza9875"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#021B2C]"
            >
              medium.com/@mtaiza9875
            </a>
          </div>
          <p className="leading-relaxed">
            Committed to education, knowledge, research, and public service.
          </p>
        </div>
      </footer>
    </div>
  );
}