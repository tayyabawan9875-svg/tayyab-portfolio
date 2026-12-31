import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import Byline from "@/app/components/opinion/Byline";
import OpinionCard, { OpinionImage } from "@/app/components/opinion/OpinionCard";
import {
  getAuthor,
  getCategories,
  getFeaturedOpinion,
  listOpinions,
  PAGE_SIZE,
} from "@/lib/opinions";
import { articleAuthor } from "@/lib/opinion-types";

const description =
  "Explore thoughtful perspectives, political commentary, historical analysis, and informed opinions on Pakistan and the changing world.";

export const metadata: Metadata = {
  title: "Opinion",
  description,
  alternates: { canonical: "/opinion" },
};

type Params = { q?: string; category?: string; sort?: string; page?: string };

const field =
  "h-12 w-full border border-[#c3ccd4] bg-white px-4 font-interface text-base text-[#021B2C] focus:border-[#021B2C] focus:outline-2 focus:outline-offset-1 focus:outline-[#021B2C]";

export default async function OpinionPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const raw = await searchParams;
  const one = (key: keyof Params) => (typeof raw[key] === "string" ? raw[key] : "");
  const query = one("q").slice(0, 100);
  const category = one("category");
  const sort = one("sort") === "oldest" ? "oldest" : "newest";
  const page = Math.min(Math.max(Math.trunc(Number(one("page"))) || 1, 1), 50);
  const filtering = Boolean(query || category);

  const [author, categories, featured] = await Promise.all([
    getAuthor(),
    getCategories(),
    getFeaturedOpinion(),
  ]);
  // The lead article is shown on its own unless the reader is searching.
  const lead = filtering ? null : featured;
  const { items, total } = await listOpinions({
    query,
    category,
    oldestFirst: sort === "oldest",
    limit: page * PAGE_SIZE,
    excludeId: lead?.id,
  });

  const more = new URLSearchParams();
  if (query) more.set("q", query);
  if (category) more.set("category", category);
  if (sort === "oldest") more.set("sort", sort);
  more.set("page", String(page + 1));

  return (
    <div className="bg-white font-interface">
      <header className="rounded-2xl bg-[#021B2C] px-5 pt-32 pb-14 text-white sm:pb-20">
        <div className="mx-auto max-w-[1180px]">
          <h1 className="font-editorial text-6xl leading-none font-medium tracking-tight sm:text-8xl">
            OPINION
          </h1>
          <p className="mt-5 font-editorial text-2xl text-[#e3cd97] sm:text-3xl">
            Ideas, Perspectives &amp; Independent Analysis
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">{description}</p>
        </div>
      </header>

      <div className="mx-auto max-w-[1180px] px-5 py-14 sm:py-20">
        {!featured ? (
          <p className="mx-auto max-w-xl py-16 text-center font-editorial text-2xl leading-relaxed text-pretty text-[#46535f]">
            No opinions have been published yet. New perspectives and articles will appear here soon.
          </p>
        ) : (
          <>
            {lead && (
              <article className="group mb-16 grid items-center gap-8 border-b border-[#dde3e8] pb-16 lg:grid-cols-[1.45fr_1fr] lg:gap-12">
                <Link href={`/opinion/${lead.slug}`} tabIndex={-1} aria-hidden="true">
                  <OpinionImage opinion={lead} sizes="(min-width: 1024px) 680px, 100vw" preload />
                </Link>
                <div>
                  <div className="mb-6">
                    <Byline
                      author={articleAuthor(lead, author)}
                      publishedAt={lead.publishedAt}
                      readingTime={lead.readingTime}
                    />
                  </div>
                  {lead.category && (
                    <p className="font-semibold text-[#1d4f86]">{lead.category.name}</p>
                  )}
                  <h2
                    dir="auto"
                    className="mt-2 font-editorial text-4xl leading-[1.12] font-semibold tracking-tight text-balance text-[#021B2C] sm:text-[2.75rem]"
                  >
                    <Link href={`/opinion/${lead.slug}`} className="decoration-2 underline-offset-4 hover:underline">
                      {lead.title}
                    </Link>
                  </h2>
                  {lead.excerpt && (
                    <p dir="auto" className="mt-4 line-clamp-4 font-editorial text-xl leading-relaxed text-[#46535f]">
                      {lead.excerpt}
                    </p>
                  )}
                  <Link
                    href={`/opinion/${lead.slug}`}
                    className="mt-7 inline-flex h-12 items-center bg-[#021B2C] px-6 font-semibold text-white transition-colors hover:bg-[#1d4f86]"
                  >
                    Read Article<span className="sr-only">: {lead.title}</span>
                  </Link>
                </div>
              </article>
            )}

            <section aria-labelledby="latest-heading">
              <h2
                id="latest-heading"
                className="font-editorial text-3xl font-semibold text-[#021B2C] sm:text-4xl"
              >
                {filtering ? "Search results" : "Latest opinions"}
              </h2>
              <form
                action="/opinion"
                role="search"
                className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_14rem_11rem_auto]"
              >
                <label>
                  <span className="sr-only">Search by title or content</span>
                  <input
                    type="search"
                    name="q"
                    defaultValue={query}
                    placeholder="Search by title or content"
                    className={field}
                  />
                </label>
                <label>
                  <span className="sr-only">Category</span>
                  <select name="category" defaultValue={category} className={field}>
                    <option value="">All categories</option>
                    {categories.map((item) => (
                      <option key={item.id} value={item.slug}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  <span className="sr-only">Order</span>
                  <select name="sort" defaultValue={sort} className={field}>
                    <option value="newest">Newest first</option>
                    <option value="oldest">Oldest first</option>
                  </select>
                </label>
                <button
                  type="submit"
                  className="flex h-12 items-center justify-center gap-2 bg-[#021B2C] px-6 font-semibold text-white transition-colors hover:bg-[#1d4f86]"
                >
                  <Search className="size-4.5" aria-hidden="true" />
                  Search
                </button>
              </form>
              {filtering && (
                <p className="mt-5 text-[#46535f]">
                  {total === 1 ? "1 article" : `${total} articles`} found.{" "}
                  <Link href="/opinion" className="font-semibold text-[#1d4f86] underline underline-offset-4">
                    Clear search
                  </Link>
                </p>
              )}

              {items.length > 0 ? (
                <div className="mt-10 grid gap-x-9 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((opinion) => (
                    <OpinionCard key={opinion.id} opinion={opinion} author={author} />
                  ))}
                </div>
              ) : (
                <p className="mt-10 font-editorial text-xl text-[#46535f]">
                  {filtering
                    ? "Nothing matches that search. Try another word or category."
                    : "The article above is the only one so far. More will appear here soon."}
                </p>
              )}

              {total > items.length && (
                <div className="mt-14 text-center">
                  <Link
                    href={`/opinion?${more}`}
                    scroll={false}
                    className="inline-flex h-12 items-center border border-[#021B2C] px-8 font-semibold text-[#021B2C] transition-colors hover:bg-[#021B2C] hover:text-white"
                  >
                    Load More
                  </Link>
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
}
