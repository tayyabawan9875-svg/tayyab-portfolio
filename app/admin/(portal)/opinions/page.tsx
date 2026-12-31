import type { Metadata } from "next";
import Link from "next/link";
import { SquarePen } from "lucide-react";
import OpinionTable from "@/app/components/admin/OpinionTable";
import { buttonClass, inputClass } from "@/app/components/admin/button-class";
import { requireAdmin } from "@/lib/auth";
import { adminListOpinions, loadCategories } from "@/lib/opinions";

export const metadata: Metadata = { title: "Articles" };

const headings: Record<string, string> = {
  published: "Opinion page",
  draft: "Drafts",
  archived: "Archive page",
};

export default async function OpinionsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { supabase } = await requireAdmin();
  const raw = await searchParams;
  const one = (key: string) => (typeof raw[key] === "string" ? raw[key] : "");
  const query = one("q");
  const status = headings[one("status")] ? one("status") : "";
  const categories = await loadCategories(supabase);
  const category = categories.some((item) => item.id === one("category")) ? one("category") : "";
  const opinions = await adminListOpinions(supabase, { query, category, status });

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">{headings[status] ?? "All articles"}</h1>
        <Link href={`/admin/opinions/new${status === "archived" ? "?to=archive" : ""}`} className={buttonClass()}>
          <SquarePen aria-hidden="true" />
          {status === "archived" ? "Add to Archive" : "Create Article"}
        </Link>
      </div>
      {/* The key resets the fields when the sidebar changes the filters. */}
      <form
        key={`${query}|${category}|${status}`}
        action="/admin/opinions"
        role="search"
        className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_13rem_11rem_auto]"
      >
        <input type="search" name="q" defaultValue={query} aria-label="Search articles" placeholder="Search articles" className={inputClass} />
        <select name="category" defaultValue={category} aria-label="Category" className={inputClass}>
          <option value="">All categories</option>
          {categories.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
        <select name="status" defaultValue={status} aria-label="Status" className={inputClass}>
          <option value="">Every page</option>
          <option value="published">Opinion page</option>
          <option value="draft">Drafts</option>
          <option value="archived">Archive page</option>
        </select>
        <button type="submit" className={buttonClass("outline", "h-auto min-h-11")}>
          Apply
        </button>
      </form>
      <div className="mt-5">
        {opinions.length ? (
          <OpinionTable opinions={opinions} />
        ) : (
          <p className="rounded-lg border border-[#dbe1e6] bg-white p-10 text-center text-[#46535f]">
            {query || category ? "No articles match these filters." : "There are no articles here yet."}
          </p>
        )}
      </div>
    </>
  );
}
