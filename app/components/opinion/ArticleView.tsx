import Image from "next/image";
import { articleAuthor, type Author, type Opinion } from "@/lib/opinion-types";
import { docText } from "@/lib/rich-text";
import Byline, { AuthorAvatar } from "./Byline";
import RichText from "./RichText";

/** The whole article as readers see it. Also used for previews in the editor. */
export default function ArticleView({
  opinion,
  author: profile,
  tools,
}: {
  opinion: Omit<Opinion, "id" | "slug" | "words" | "archived" | "featured" | "createdAt" | "updatedAt" | "status">;
  author: Author;
  tools?: React.ReactNode;
}) {
  const author = articleAuthor(opinion, profile);
  // Many older columns use their own first lines as the description.
  const showExcerpt =
    opinion.excerpt &&
    !docText(opinion.content).trimStart().startsWith(opinion.excerpt.replace(/\s*(…|\.{3})$/, ""));
  const note = [opinion.imageCaption, opinion.imageCredit && `Credit: ${opinion.imageCredit}`]
    .filter(Boolean)
    .join(" · ");

  return (
    <article id="article">
      <header className="mx-auto max-w-[720px] px-5 pt-10 sm:pt-12">
        {opinion.category && (
          <p className="font-interface font-semibold text-[#1d4f86]">{opinion.category.name}</p>
        )}
        <h1
          dir="auto"
          className="mt-3 font-editorial text-[2.375rem] leading-[1.12] font-semibold tracking-tight text-balance break-words text-[#021B2C] sm:text-[3.25rem]"
        >
          {opinion.title}
        </h1>
        {showExcerpt && (
          <p dir="auto" className="mt-5 font-editorial text-xl leading-relaxed text-pretty text-[#46535f] sm:text-[1.4375rem]">
            {opinion.excerpt}
          </p>
        )}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-y border-[#dde3e8] py-5">
          <Byline
            author={author}
            publishedAt={opinion.publishedAt}
            readingTime={opinion.readingTime}
            detailed
          />
          {tools}
        </div>
      </header>

      {opinion.featuredImage && (
        <figure className="mx-auto mt-10 max-w-[1080px] sm:px-5">
          <Image
            src={opinion.featuredImage}
            alt={opinion.imageCaption}
            width={1600}
            height={1000}
            sizes="(min-width: 1080px) 1040px, 100vw"
            preload
            className="h-auto max-h-[80vh] w-full object-cover"
          />
          {note && (
            <figcaption className="px-5 pt-3 text-center font-interface text-sm text-[#5b6976]">
              {note}
            </figcaption>
          )}
        </figure>
      )}

      <div className="mx-auto mt-10 max-w-[720px] px-5 sm:mt-12">
        <RichText doc={opinion.content} />
      </div>

      {author.biography && <aside
        aria-label="About the author"
        className="mx-auto mt-16 max-w-[720px] px-5"
      >
        <div className="flex flex-col gap-5 border border-[#dde3e8] bg-white p-6 sm:flex-row sm:p-8">
          <AuthorAvatar author={author} size={88} />
          <div>
            <p className="font-editorial text-2xl font-semibold text-[#021B2C]">{author.name}</p>
            <p className="mt-1 font-interface text-sm font-medium text-[#55636f]">
              {author.designation}
            </p>
            <p className="mt-3 font-editorial text-lg leading-relaxed text-[#27323d]">
              {author.biography}
            </p>
          </div>
        </div>
      </aside>}
    </article>
  );
}
