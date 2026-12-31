import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import { topicIcons } from "@/app/components/topicIcons";
import {
  columns,
  columnsIn,
  formatDate,
  topicOf,
  type Column,
} from "@/app/data/columns";
import content from "@/app/data/columns-content.json";
import { site } from "@/app/data/site";

type Block = { k: string; x?: string; rows?: string[][] };
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return columns.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const column = columns.find((item) => item.slug === slug);
  if (!column) return {};
  return {
    title: column.title,
    description: column.excerpt,
    authors: [{ name: site.name }],
    alternates: { canonical: `/archive/${slug}` },
    openGraph: {
      type: "article",
      title: column.title,
      description: column.excerpt,
      publishedTime: column.date,
      authors: [site.name],
    },
  };
}

function ColumnBlock({ block }: { block: Block }) {
  if (block.k === "table" && block.rows) {
    const [head, ...body] = block.rows;
    return (
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-base text-gray-700">
          <thead>
            <tr className="border-b-2 border-gray-300 text-gray-900">
              {head.map((cell) => (
                <th key={cell} className="py-2 pr-4 font-semibold">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {body.map((row, i) => (
              <tr key={i} className="border-b border-gray-200 align-top">
                {row.map((cell, j) => (
                  <td key={j} className="py-2 pr-4">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (block.k === "h")
    return (
      <h2 className="pt-3 text-xl font-semibold text-gray-900">{block.x}</h2>
    );
  if (block.k === "li")
    return (
      <p className="border-l-2 border-[#021B2C]/20 pl-4 text-gray-700">
        {block.x}
      </p>
    );
  return <p className="text-gray-700">{block.x}</p>;
}

function Neighbour({ column, label }: { column?: Column; label: string }) {
  if (!column) return null;
  return (
    <Link
      href={`/archive/${column.slug}`}
      className="block bg-gray-50 p-4 rounded-lg border border-gray-200 hover:border-[#021B2C] transition"
    >
      <span className="block text-xs text-gray-500">{label}</span>
      <span className="block mt-1 font-semibold text-gray-900">
        {column.title}
      </span>
    </Link>
  );
}

export default async function ColumnPage({ params }: Props) {
  const { slug } = await params;
  const column = columns.find((item) => item.slug === slug);
  if (!column) notFound();

  const topic = topicOf(column);
  const Icon = topicIcons[topic.id];
  const blocks = (content as Record<string, Block[]>)[slug];
  const siblings = columnsIn(topic.id);
  const position = siblings.indexOf(column);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "OpinionNewsArticle",
    headline: column.title,
    description: column.excerpt,
    datePublished: column.date,
    articleSection: topic.title,
    author: { "@type": "Person", name: site.name },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      {/* The page header sits behind the transparent menu, as on other pages. */}
      <div className="h-28 bg-[#021B2C] rounded-2xl" />
      <div className="py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link
            href={`/archive?topic=${topic.id}`}
            className="inline-flex items-center text-[#021B2C] hover:underline font-medium mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition" />
            Back to {topic.title}
          </Link>

          <article className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 md:p-10">
            <header className="flex items-start gap-4 mb-8">
              <div className="hidden sm:block p-3 bg-[#021B2C]/10 rounded-full">
                <Icon className="w-8 h-8 text-[#021B2C]" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                  {column.title}
                </h1>
                <p className="mt-3 text-gray-600">
                  By {site.name} ·{" "}
                  <time dateTime={column.date}>{formatDate(column.date)}</time>{" "}
                  · {column.minutes} min read
                </p>
              </div>
            </header>

            <div className="space-y-5 text-lg leading-relaxed">
              {blocks.map((block, i) => (
                <ColumnBlock key={i} block={block} />
              ))}
            </div>

            <nav
              aria-label={`More on ${topic.title}`}
              className="mt-10 border-t border-gray-200 pt-8"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                More On {topic.title}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Neighbour
                  column={siblings[position + 1]}
                  label="Earlier column"
                />
                <Neighbour
                  column={siblings[position - 1]}
                  label="Later column"
                />
              </div>
            </nav>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/archive"
                className="inline-flex items-center px-6 py-3 bg-[#021B2C] hover:bg-[#012c49] text-white font-semibold rounded-lg transition"
              >
                All Topics
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(column.title)}`}
                className="inline-flex items-center px-6 py-3 border border-gray-300 hover:bg-gray-50 text-gray-800 font-semibold rounded-lg transition"
              >
                Discuss This Column
                <Mail className="ml-2 w-4 h-4" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
