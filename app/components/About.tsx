import Image from "next/image";
import Link from "next/link";
import * as Icons from "lucide-react";
import { columns, topics } from "@/app/data/columns";
import { faqs, site } from "@/app/data/site";
import type { Author } from "@/lib/opinion-types";

export default function AboutPage({ author }: { author: Author }) {
  const values = [
    {
      icon: Icons.Landmark,
      title: "Learning From History",
      description:
        "Connecting historical experiences with present-day realities, because meaningful progress begins with a willingness to learn from history.",
    },
    {
      icon: Icons.Search,
      title: "Research First",
      description:
        "Thoughtful, research-oriented, and analytical writing that examines historical developments and political decisions.",
    },
    {
      icon: Icons.Lightbulb,
      title: "Critical Thinking",
      description:
        "Challenging conventional assumptions, revisiting historical developments, and asking important questions.",
    },
    {
      icon: Icons.Scale,
      title: "Accountability",
      description:
        "Politics is also about governance, accountability, representation, and the responsibilities of institutions towards citizens.",
    },
    {
      icon: Icons.MessageSquare,
      title: "Informed Discussion",
      description:
        "Encouraging thoughtful conversations about Pakistan and the world, and a deeper understanding of public affairs.",
    },
    {
      icon: Icons.Vote,
      title: "Democratic Awareness",
      description:
        "Meaningful progress begins with informed citizens, strong institutions, and democratic awareness.",
    },
  ];

  const journey = [
    {
      step: 1,
      title: "MA History",
      description: "Master of Arts in History, University of Sargodha, 2022.",
    },
    {
      step: 2,
      title: "Teacher",
      description:
        "Primary and elementary education, April 2022 to September 2025.",
    },
    {
      step: 3,
      title: "MA Political Science",
      description:
        "Master of Arts in Political Science, University of Sargodha, 2023.",
    },
    {
      step: 4,
      title: "PMS Examination",
      description: "Attempted in 2023 and again in 2024.",
    },
    {
      step: 5,
      title: "CSS Examination",
      description: "Attempted in 2025.",
    },
    {
      step: 6,
      title: "Call Center Agent",
      description:
        "Future Tech Informatics, Sargodha, January 2026 to present.",
    },
    {
      step: 7,
      title: "Independent Columnist",
      description:
        "Columnist and freelance article writer. This work is ongoing.",
    },
  ];

  const experience = [
    {
      title: "Master of Arts in Political Science",
      description: "University of Sargodha, 2023.",
    },
    {
      title: "Master of Arts in History",
      description: "University of Sargodha, 2022.",
    },
    {
      title: "Call Center Agent",
      description:
        "Future Tech Informatics, Sargodha. January 2026 – Present. Developing professional communication, customer relationship management, and problem-solving skills through inbound and outbound customer interactions.",
    },
    {
      title: "Teacher – Primary & Elementary",
      description:
        "April 2022 – September 2025. Three and a half years of teaching, including lesson planning, academic instruction, student assessment, and educational development.",
    },
    {
      title: "Independent Columnist & Freelance Article Writer",
      description:
        "Ongoing. Analytical and informative writing on Pakistan's political landscape, constitutional matters, historical developments, governance, and international affairs.",
    },
    {
      title: "Public Service Aspirant",
      description:
        "Pursuing a long-term aspiration of contributing to public administration through Pakistan's competitive examination system, including CSS and PMS.",
    },
  ];

  // Examination attempts only. None of these is a pass, selection or appointment.
  const examAttempts = [
    "PMS: 2",
    "CSS: 1",
    "PPSC one-paper: 27",
    "FPSC one-paper: 5",
    "FGEI one-paper: 2",
    "STIs: 2",
    "CTIs: 2",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-[#021B4C] via-[#021B2C] to-[#04202D] text-white rounded-2xl">
        <div
          className="absolute inset-0 z-0 opacity-20"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=2073&q=80")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <div className="relative z-10 container mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-white font-bold tracking-[4px] text-sm mb-4">
                Columnist
              </p>
              <p className="text-white text-sm mb-4">
                Political Analyst · Academic Writer · Educator
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-6">
                {author.name}
              </h1>
              <p className="text-gray-200 text-lg max-w-xl mb-6">
                Exploring the past, questioning the present, and examining the
                possibilities of the future.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/archive">
                  <button className="bg-white text-[#021B2C] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                    Read My Columns
                  </button>
                </Link>
                <a href={site.phoneLink}>
                  <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition flex items-center gap-2">
                    <Icons.Phone className="w-4 h-4" /> Call Me
                  </button>
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
                <div className="absolute inset-0 rounded-full bg-[#021B2C]/95 animate-pulse" />
                <Image
                  src={author.avatar}
                  alt={`Portrait of ${author.name}`}
                  fill
                  sizes="(min-width: 1024px) 384px, 320px"
                  className="rounded-full object-cover object-top border-4 border-white/20 shadow-2xl"
                  priority
                />
                <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-3 shadow-lg">
                  <Icons.PenLine className="w-8 h-8 text-[#021B2C]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-12 md:py-16">
        {/* Biography */}
        <section className="mb-16">
          <div className="text-center max-w-4xl mx-auto mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              About Me
            </h2>
            <p className="text-xl text-gray-700 font-medium mb-4">
              Connecting historical experiences with present-day realities.
            </p>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              {author.fullBiography.split(/\n+/).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            <div className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-200">
              <p className="text-3xl font-bold text-[#021B2C]">3.5</p>
              <p className="text-gray-600 text-sm font-medium">
                Years Of Teaching
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-200">
              <p className="text-3xl font-bold text-[#021B2C]">{columns.length}</p>
              <p className="text-gray-600 text-sm font-medium">Columns Written</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-200">
              <p className="text-3xl font-bold text-[#021B2C]">2</p>
              <p className="text-gray-600 text-sm font-medium">
                Master&apos;s Degrees
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h3 className="font-semibold text-gray-900 text-lg mb-3">
                Interests And Writing
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                His intellectual interests extend across Pakistan&apos;s
                constitutional history, democratic evolution, political
                institutions, governance, public administration, economic
                challenges, and international relations. Through his extensive
                collection of analytical columns and essays, he examines the
                historical developments, political decisions, institutional
                dynamics, and contemporary challenges that have shaped Pakistan
                and the wider world.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                His writings explore subjects ranging from the constitutional
                evolution of Pakistan and the history of political parties to
                democracy, civil-military relations, electoral politics,
                provincial autonomy, water management, economic policy, and the
                changing international order. Beyond national politics, his
                analytical interests encompass global governance, the United
                Nations, the liberal international order, US-China relations,
                international communication, and the historical foundations of
                contemporary geopolitical developments.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Alongside his writing and academic pursuits, he has professional
                experience in teaching and customer communication. He is also
                actively pursuing his long-term aspiration of contributing to
                public administration through Pakistan&apos;s competitive
                examination system, including CSS and PMS.
              </p>
              <p className="text-gray-700 leading-relaxed font-medium">
                His work reflects a continuing commitment to knowledge,
                intellectual inquiry, education, and meaningful engagement with
                the political and social questions of our time.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={site.phoneLink}
                  className="text-[#021B2C] font-medium flex items-center gap-2"
                >
                  <Icons.Phone className="w-4 h-4" />
                  {site.phone}
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="text-[#021B2C] font-medium flex items-center gap-2"
                >
                  <Icons.Mail className="w-4 h-4" />
                  {site.email}
                </a>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-4 text-center">
                Academic Background
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-[#021B2C] text-sm">
                    Master of Arts in Political Science
                  </h4>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    University of Sargodha, 2023
                  </p>
                </div>
                <div className="border-t border-gray-100 pt-3">
                  <h4 className="font-medium text-[#021B2C] text-sm">
                    Master of Arts in History
                  </h4>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    University of Sargodha, 2022
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-16 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 text-center">
            What Guides My Writing
          </h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-8">
            My objective is to contribute to informed public discourse through
            thoughtful, research-oriented, and analytical writing.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="text-center p-6 rounded-xl hover:bg-gray-50 transition"
                >
                  <div className="w-14 h-14 bg-[#021B2C]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-[#021B2C]" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{value.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Columns */}
        <section className="mb-16 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Read the columns
            </h2>
            <p className="text-gray-600 mb-6">
              {columns.length} columns across {topics.length} topics, from
              Pakistan&apos;s constitutional amendments to the changing world
              order. Each one can be read in full on this website.
            </p>
            <Link href="/archive">
              <button className="bg-[#021B2C] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#012c49] transition">
                Browse All Columns
              </button>
            </Link>
          </div>
        </section>

        {/* Experience */}
        <section id="education-experience" className="mb-16 scroll-mt-28">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Education &amp; Experience
          </h2>
          <p className="text-gray-600 mb-6">
            Academic background, teaching, writing, and professional communication:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {experience.map((item, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition"
              >
                <h4 className="font-semibold text-gray-900 text-sm mb-1">
                  {item.title}
                </h4>
                <p className="text-gray-600 text-xs">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Statement */}
        <section className="mb-16 bg-[#021B2C] text-white rounded-2xl p-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Understanding Yesterday. Questioning Today. Thinking About Tomorrow.
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            I believe that meaningful progress begins with informed citizens,
            strong institutions, critical thinking, and a willingness to learn
            from history.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={`mailto:${site.email}`}>
              <button className="bg-white text-[#021B2C] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Email Me
              </button>
            </a>
            <Link href="/contact-us">
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition flex items-center gap-2">
                <Icons.Mail className="w-4 h-4" /> Contact Me
              </button>
            </Link>
          </div>
        </section>

        {/* Journey */}
        <section className="mb-16 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
            My Journey So Far
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {journey.slice(0, 4).map((step) => (
              <div
                key={step.step}
                className="text-center p-4 rounded-xl hover:bg-gray-50 transition"
              >
                <div className="w-12 h-12 bg-[#021B2C] text-white rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                  {step.step}
                </div>
                <h4 className="font-semibold text-gray-900 text-sm mb-1">
                  {step.title}
                </h4>
                <p className="text-gray-600 text-xs">{step.description}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            {journey.slice(4).map((step) => (
              <div
                key={step.step}
                className="text-center p-4 rounded-xl hover:bg-gray-50 transition"
              >
                <div className="w-12 h-12 bg-[#021B2C] text-white rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                  {step.step}
                </div>
                <h4 className="font-semibold text-gray-900 text-sm mb-1">
                  {step.title}
                </h4>
                <p className="text-gray-600 text-xs">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Competitive examinations */}
        <section className="mb-16 bg-gray-900 text-white rounded-2xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">
            Competitive Examination Journey
          </h2>
          <p className="text-gray-300 text-center mb-6">
            The number of times each examination has been attempted. These are
            attempts only, not qualifications, selections, or appointments.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {examAttempts.map((exam) => (
              <span
                key={exam}
                className="bg-white/10 px-4 py-2 rounded-lg text-sm font-medium"
              >
                {exam}
              </span>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Your Questions Answered
          </h2>
          <p className="text-gray-600 mb-6">
            About the writer and the writing
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-xl shadow-sm border border-gray-100"
              >
                <h4 className="font-semibold text-gray-900 text-sm mb-2">
                  {faq.question}
                </h4>
                <p className="text-gray-600 text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* WhatsApp channel */}
        <section className="mb-16 bg-gradient-to-r from-[#021B4C] to-[#021B2C] text-white rounded-2xl p-8 text-center">
          <h3 className="text-xl font-bold mb-2">
            Follow The Indus Channel
          </h3>
          <p className="text-gray-300 mb-6">
            Get updates on WhatsApp.
          </p>
          <a
            href={site.whatsappChannel}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-[#021B2C] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition whitespace-nowrap"
          >
            Follow On WhatsApp
          </a>
        </section>

        {/* CTA Footer */}
        <div className="mt-12 bg-[#021B2C] rounded-2xl p-8 text-white text-center">
          <h3 className="text-xl font-bold mb-2">Let&apos;s talk</h3>
          <p className="text-gray-300 mb-6 text-sm">
            Questions, comments, and academic discussion are welcome.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={site.phoneLink}
              className="inline-flex items-center gap-2 bg-white text-[#021B2C] font-semibold px-6 py-3 rounded-xl hover:bg-gray-100 transition"
            >
              <Icons.Phone className="w-5 h-5" /> {site.phone}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 border-2 border-white text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/10 transition"
            >
              <Icons.Mail className="w-5 h-5" /> Email Me
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}