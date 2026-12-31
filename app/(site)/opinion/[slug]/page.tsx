import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ArticleTools, ReadingProgress } from "@/app/components/opinion/ArticleTools";
import ArticleView from "@/app/components/opinion/ArticleView";
import OpinionCard from "@/app/components/opinion/OpinionCard";
import { getAuthor, getOpinion, getRelatedOpinions } from "@/lib/opinions";
import { articleAuthor } from "@/lib/opinion-types";
import { siteUrl } from "@/lib/site-url";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [opinion, profile] = await Promise.all([getOpinion(slug), getAuthor()]);
  if (!opinion) return { title: "Article not found" };
  const author = articleAuthor(opinion, profile);
  const title = opinion.seoTitle || opinion.title;
  const description = opinion.metaDescription || opinion.excerpt || undefined;
  const image = opinion.socialImage || opinion.featuredImage;
  const images = image ? [image] : ["/opengraph-image.png"];
  return {
    title,
    description,
    authors: [{ name: author.name }],
    alternates: { canonical: `/opinion/${slug}` },
    openGraph: {
      type: "article",
      url: `/opinion/${slug}`,
      title,
      description,
      images,
      publishedTime: opinion.publishedAt ?? undefined,
      modifiedTime: opinion.updatedAt,
      authors: [author.name],
      section: opinion.category?.name,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function OpinionArticlePage({ params }: Props) {
  const { slug } = await params;
  const [opinion, profile] = await Promise.all([getOpinion(slug), getAuthor()]);
  if (!opinion) notFound();
  const author = articleAuthor(opinion, profile);
  const related = await getRelatedOpinions(opinion);
  const url = `${siteUrl}/opinion/${opinion.slug}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "OpinionNewsArticle",
    headline: opinion.title,
    description: opinion.metaDescription || opinion.excerpt || undefined,
    image: opinion.featuredImage ? [opinion.featuredImage] : undefined,
    datePublished: opinion.publishedAt,
    dateModified: opinion.updatedAt,
    articleSection: opinion.category?.name,
    mainEntityOfPage: url,
    author: { "@type": "Person", name: author.name, url: author.biography ? `${siteUrl}/about` : undefined },
  };

  return (
    <div className="bg-white pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <ReadingProgress />
      <div data-no-print className="h-24 rounded-2xl bg-[#021B2C]" />
      <p data-no-print className="mx-auto max-w-[720px] px-5 pt-8 font-interface">
        <Link
          href="/opinion"
          className="inline-flex h-11 items-center gap-2 border border-[#c3ccd4] px-4 text-sm font-semibold text-[#021B2C] transition-colors hover:border-[#021B2C] hover:bg-[#021B2C] hover:text-white"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Opinion
        </Link>
      </p>
      {opinion.archived && (
        <p className="mx-auto max-w-[720px] px-5 pt-8 font-interface text-[#55636f]">
          This article is in the{" "}
          <Link href="/archive" className="font-semibold text-[#1d4f86] underline underline-offset-4">
            Archive
          </Link>
          .
        </p>
      )}
      <ArticleView
        opinion={opinion}
        author={profile}
        tools={<ArticleTools url={url} title={opinion.title} />}
      />
      {related.length > 0 && (
        <section
          data-no-print
          aria-labelledby="related-heading"
          className="mx-auto mt-20 max-w-[1180px] px-5"
        >
          <h2
            id="related-heading"
            className="border-t border-[#dde3e8] pt-12 font-editorial text-3xl font-semibold text-[#021B2C]"
          >
            Related articles
          </h2>
          <div className="mt-8 grid gap-x-9 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <OpinionCard key={item.id} opinion={item} author={profile} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
