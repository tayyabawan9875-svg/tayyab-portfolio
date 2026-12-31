import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { articleAuthor, articlePath } from "@/lib/opinion-types";
import { getAuthor, getOpinion, getRelatedOpinions } from "@/lib/opinions";
import { siteUrl } from "@/lib/site-url";
import { ArticleTools, ReadingProgress } from "./ArticleTools";
import ArticleView from "./ArticleView";
import OpinionCard from "./OpinionCard";

// The page for one article, used by both /opinion/... and /archive/...

export async function articleMetadata(slug: string): Promise<Metadata> {
  const [opinion, profile] = await Promise.all([getOpinion(slug), getAuthor()]);
  if (!opinion) return { title: "Article not found" };
  const author = articleAuthor(opinion, profile);
  const url = articlePath(opinion);
  const title = opinion.seoTitle || opinion.title;
  const description = opinion.metaDescription || opinion.excerpt || undefined;
  const image = opinion.socialImage || opinion.featuredImage;
  const images = image ? [image] : ["/opengraph-image.png"];
  return {
    title,
    description,
    authors: [{ name: author.name }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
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

export default async function ArticlePage({ slug, archived }: { slug: string; archived: boolean }) {
  const [opinion, profile] = await Promise.all([getOpinion(slug), getAuthor()]);
  if (!opinion) notFound();
  // The article has moved to the other page: old links keep working.
  if (opinion.archived !== archived) redirect(articlePath(opinion));

  const author = articleAuthor(opinion, profile);
  const related = await getRelatedOpinions(opinion);
  const url = `${siteUrl}${articlePath(opinion)}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "OpinionNewsArticle",
    headline: opinion.title,
    description: opinion.metaDescription || opinion.excerpt || undefined,
    image: opinion.featuredImage ? [new URL(opinion.featuredImage, siteUrl).href] : undefined,
    datePublished: opinion.publishedAt,
    dateModified: opinion.updatedAt,
    articleSection: opinion.category?.name,
    mainEntityOfPage: url,
    author: {
      "@type": "Person",
      name: author.name,
      url: author.biography ? `${siteUrl}/about` : undefined,
    },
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
          href={archived ? "/archive" : "/opinion"}
          className="inline-flex h-11 items-center gap-2 border border-[#c3ccd4] px-4 text-sm font-semibold text-[#021B2C] transition-colors hover:border-[#021B2C] hover:bg-[#021B2C] hover:text-white"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to {archived ? "Archive" : "Opinion"}
        </Link>
      </p>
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
