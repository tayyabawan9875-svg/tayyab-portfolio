import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";
import { connection } from "next/server";
import { cache } from "react";
import { topicForCategory, type Column } from "@/app/data/columns";
import { site } from "@/app/data/site";
import {
  articlePath,
  type Author,
  type Category,
  type Opinion,
  type OpinionSummary,
} from "./opinion-types";
import { dayInPakistan } from "./format";
import { emptyDoc, type RichNode } from "./rich-text";
import { isSupabaseConfigured } from "./supabase/config";
import { createPublicClient } from "./supabase/server";

export const PAGE_SIZE = 9;

const summaryColumns =
  "id,title,excerpt,slug,author_name,author_image,featured_image,category_id,status,archived,featured,reading_time,word_count,published_at,created_at,updated_at";
const fullColumns = `${summaryColumns},content,image_caption,image_credit,seo_title,meta_description,social_image`;

type Row = Record<string, unknown>;

/** Shown until the profile in the database can be read. */
const defaultAuthor: Author = {
  name: site.name,
  designation: site.designation,
  biography: site.authorBio,
  fullBiography: site.biography,
  avatar: site.photo,
};

function fail(what: string, error: { message: string } | null) {
  if (error) throw new Error(`Could not load ${what}: ${error.message}`);
}

function toSummary(row: Row, categories: Category[]): OpinionSummary {
  return {
    id: row.id as string,
    title: row.title as string,
    excerpt: row.excerpt as string,
    slug: row.slug as string,
    authorName: row.author_name as string,
    authorImage: row.author_image as string | null,
    featuredImage: row.featured_image as string | null,
    category: categories.find((item) => item.id === row.category_id) ?? null,
    status: row.status as OpinionSummary["status"],
    archived: row.archived as boolean,
    featured: row.featured as boolean,
    readingTime: row.reading_time as number,
    words: row.word_count as number,
    publishedAt: row.published_at as string | null,
    createdAt: row.created_at as string,
    updatedAt: row.updated_at as string,
  };
}

function toOpinion(row: Row, categories: Category[]): Opinion {
  return {
    ...toSummary(row, categories),
    content: (row.content as RichNode) ?? emptyDoc,
    imageCaption: row.image_caption as string,
    imageCredit: row.image_credit as string,
    seoTitle: row.seo_title as string,
    metaDescription: row.meta_description as string,
    socialImage: row.social_image as string | null,
  };
}

const likePattern = (text: string) => `%${text.trim().slice(0, 100).replace(/[\\%_]/g, "\\$&")}%`;

// ---- shared ---------------------------------------------------------------

export async function loadCategories(db: SupabaseClient): Promise<Category[]> {
  const { data, error } = await db.from("categories").select("id,name,slug").order("name");
  fail("categories", error);
  return data ?? [];
}

export async function loadAuthor(db: SupabaseClient): Promise<Author> {
  const { data, error } = await db
    .from("author_profile")
    .select("name,designation,biography,full_biography,avatar")
    .eq("id", 1)
    .maybeSingle();
  fail("the author profile", error);
  if (!data) return defaultAuthor;
  return {
    name: data.name,
    designation: data.designation,
    biography: data.biography,
    fullBiography: data.full_biography,
    avatar: data.avatar ?? site.photo,
  };
}

// ---- public pages: always read as an anonymous visitor ---------------------

export const getAuthor = cache(async () => {
  if (!isSupabaseConfigured) return defaultAuthor;
  await connection();
  return loadAuthor(createPublicClient());
});

export const getCategories = cache(async () => {
  if (!isSupabaseConfigured) return [];
  await connection();
  return loadCategories(createPublicClient());
});

/** Published articles. Drafts and articles scheduled for later are also hidden
 *  by the database itself, because visitors are only allowed to read live ones. */
function live(select: string, options?: { count: "exact" }) {
  return createPublicClient()
    .from("opinions")
    .select(select, options)
    .eq("status", "published");
}

export async function listOpinions({
  query = "",
  category = "",
  oldestFirst = false,
  limit = PAGE_SIZE,
  excludeId,
}: {
  query?: string;
  category?: string;
  oldestFirst?: boolean;
  limit?: number;
  excludeId?: string;
}) {
  if (!isSupabaseConfigured) return { items: [], total: 0 };
  await connection();
  const categories = await getCategories();
  let request = live(summaryColumns, { count: "exact" }).eq("archived", false);
  if (query.trim()) request = request.ilike("search_text", likePattern(query));
  if (category) {
    const match = categories.find((item) => item.slug === category);
    if (!match) return { items: [], total: 0 };
    request = request.eq("category_id", match.id);
  }
  if (excludeId) request = request.neq("id", excludeId);
  const { data, count, error } = await request
    .order("published_at", { ascending: oldestFirst })
    .limit(limit);
  fail("opinions", error);
  const rows = (data ?? []) as unknown as Row[];
  return { items: rows.map((row) => toSummary(row, categories)), total: count ?? rows.length };
}

/** The newest article marked as featured, or simply the newest one. */
export async function getFeaturedOpinion() {
  if (!isSupabaseConfigured) return null;
  await connection();
  const { data, error } = await live(summaryColumns)
    .eq("archived", false)
    .order("featured", { ascending: false })
    .order("published_at", { ascending: false })
    .limit(1);
  fail("the featured opinion", error);
  const row = (data as unknown as Row[] | null)?.[0];
  return row ? toSummary(row, await getCategories()) : null;
}

/** Includes archived articles, so their addresses keep working. */
export const getOpinion = cache(async (slug: string) => {
  if (!isSupabaseConfigured) return null;
  await connection();
  const { data, error } = await live(fullColumns).eq("slug", slug).maybeSingle();
  fail("the article", error);
  return data ? toOpinion(data as unknown as Row, await getCategories()) : null;
});

/** From the same place (Opinion or Archive), the same category first. */
export async function getRelatedOpinions(opinion: Opinion, limit = 3) {
  const base = () =>
    live(summaryColumns)
      .eq("archived", opinion.archived)
      .neq("id", opinion.id)
      .order("published_at", { ascending: false })
      .limit(limit);
  const [same, latest] = await Promise.all([
    opinion.category ? base().eq("category_id", opinion.category.id) : null,
    base(),
  ]);
  fail("related articles", same?.error ?? latest.error);
  const rows = [...(same?.data ?? []), ...(latest.data ?? [])] as unknown as Row[];
  const categories = await getCategories();
  return [...new Map(rows.map((row) => [row.id, row])).values()]
    .slice(0, limit)
    .map((row) => toSummary(row, categories));
}

/** Every live article, newest first, in the short form used by the home page,
 *  the Archive and the sitemap. */
export const getColumns = cache(async (): Promise<Column[]> => {
  if (!isSupabaseConfigured) return [];
  await connection();
  const [categories, { data, error }] = await Promise.all([
    getCategories(),
    live(summaryColumns).order("published_at", { ascending: false }),
  ]);
  fail("articles", error);
  return ((data ?? []) as unknown as Row[]).map((row) => {
    const item = toSummary(row, categories);
    return {
      id: item.id,
      slug: item.slug,
      href: articlePath(item),
      archived: item.archived,
      featured: item.featured,
      title: item.title,
      excerpt: item.excerpt,
      date: dayInPakistan(item.publishedAt!),
      category: item.category?.name ?? "Other",
      topic: topicForCategory(item.category?.slug),
      image: item.featuredImage,
      words: item.words,
      minutes: item.readingTime,
      updatedAt: item.updatedAt,
    };
  });
});

/** For pages that have plenty to show without the articles, such as Home. */
export async function getColumnsOrNone() {
  // Outside the try block: this is how Next.js learns the page is dynamic.
  await connection();
  try {
    return await getColumns();
  } catch (error) {
    console.error(error);
    return [];
  }
}

// ---- admin: reads as the signed-in administrator ---------------------------

export async function adminListOpinions(
  db: SupabaseClient,
  filters: { query?: string; category?: string; status?: string } = {},
) {
  let request = db.from("opinions").select(summaryColumns);
  if (filters.query?.trim()) request = request.ilike("search_text", likePattern(filters.query));
  if (filters.category) request = request.eq("category_id", filters.category);
  if (filters.status === "archived") request = request.eq("archived", true);
  else if (filters.status === "published" || filters.status === "draft")
    request = request.eq("archived", false).eq("status", filters.status);
  const { data, error } = await request.order("updated_at", { ascending: false });
  fail("opinions", error);
  const categories = await loadCategories(db);
  return ((data ?? []) as unknown as Row[]).map((row) => toSummary(row, categories));
}

export async function adminGetOpinion(db: SupabaseClient, id: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const { data, error } = await db.from("opinions").select(fullColumns).eq("id", id).maybeSingle();
  fail("the article", error);
  return data ? toOpinion(data as unknown as Row, await loadCategories(db)) : null;
}
