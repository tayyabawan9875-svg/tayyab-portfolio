import Image from "next/image";
import Link from "next/link";
import { articleAuthor, articlePath, type Author, type OpinionSummary } from "@/lib/opinion-types";
import Byline from "./Byline";

export function OpinionImage({
  opinion,
  sizes,
  preload = false,
}: {
  opinion: OpinionSummary;
  sizes: string;
  preload?: boolean;
}) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-[#021B2C]">
      {opinion.featuredImage ? (
        <Image
          src={opinion.featuredImage}
          alt=""
          fill
          sizes={sizes}
          preload={preload}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      ) : (
        // No picture chosen.
        <span
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center p-7 text-center font-editorial text-2xl text-[#e3cd97]"
        >
          {opinion.category?.name ?? "Opinion"}
        </span>
      )}
    </div>
  );
}

/** Rows line up across a grid of cards: author, heading, image, text, link. */
export default function OpinionCard({
  opinion,
  author: profile,
}: {
  opinion: OpinionSummary;
  author: Author;
}) {
  const href = articlePath(opinion);
  return (
    <article className="group row-span-5 grid grid-rows-subgrid gap-y-0 border-t border-[#dde3e8] pt-6">
      <Byline
        author={articleAuthor(opinion, profile)}
        publishedAt={opinion.publishedAt}
        readingTime={opinion.readingTime}
      />
      <h3
        dir="auto"
        className="mt-4 font-editorial text-[1.625rem] leading-[1.2] font-semibold text-balance break-words text-[#021B2C]"
      >
        <Link href={href} className="decoration-1 underline-offset-4 hover:underline">
          {opinion.title}
        </Link>
      </h3>
      <Link href={href} tabIndex={-1} aria-hidden="true" className="mt-4 block">
        <OpinionImage
          opinion={opinion}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
        />
      </Link>
      <p dir="auto" className="mt-4 line-clamp-3 font-editorial text-lg leading-relaxed text-[#46535f]">
        {opinion.excerpt}
      </p>
      <p className="mt-4 flex flex-wrap items-center justify-between gap-3 self-end font-interface text-sm font-semibold">
        <Link href={href} className="border-b border-[#c7a45b] pb-0.5 text-[#021B2C] hover:border-[#021B2C]">
          Read More<span className="sr-only">: {opinion.title}</span>
        </Link>
        {opinion.category && <span className="text-[#1d4f86]">{opinion.category.name}</span>}
      </p>
    </article>
  );
}
