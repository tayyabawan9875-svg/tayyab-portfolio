import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";
import { connection } from "next/server";
import { cache } from "react";
import { site } from "@/app/data/site";
import type { Author, Category, Opinion, OpinionSummary } from "./opinion-types";
import { emptyDoc, type RichNode } from "./rich-text";
import { isSupabaseConfigured } from "./supabase/config";
import { createPublicClient } from "./supabase/server";

export const PAGE_SIZE = 9;

const summaryColumns =
  "id,title,excerpt,slug,author_name,author_image,featured_image,category_id,status,archived,featured,reading_time,published_at,created_at,updated_at";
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

export async function getRelatedOpinions(opinion: Opinion, limit = 3) {
  const same = opinion.category
    ? (await listOpinions({ category: opinion.category.slug, excludeId: opinion.id, limit })).items
    : [];
  if (same.length >= limit) return same;
  const { items } = await listOpinions({ excludeId: opinion.id, limit: limit * 2 });
  const extra = items.filter((item) => !same.some((other) => other.id === item.id));
  return [...same, ...extra].slice(0, limit);
}

export async function listArchivedOpinions() {
  if (!isSupabaseConfigured) return [];
  await connection();
  const { data, error } = await live(summaryColumns)
    .eq("archived", true)
    .order("published_at", { ascending: false });
  fail("archived opinions", error);
  const categories = await getCategories();
  return ((data ?? []) as unknown as Row[]).map((row) => toSummary(row, categories));
}

export async function listOpinionAddresses() {
  if (!isSupabaseConfigured) return [];
  await connection();
  const { data, error } = await live("slug,updated_at");
  fail("article addresses", error);
  return (data ?? []) as unknown as { slug: string; updated_at: string }[];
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
