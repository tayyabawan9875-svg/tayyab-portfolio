"use server";

import type { SupabaseClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/auth";
import { slugify } from "@/lib/format";
import type { OpinionInput } from "@/lib/opinion-types";
import { cleanDoc, countWords, docImages, docText, isWebUrl, readingMinutes } from "@/lib/rich-text";
import { isSupabaseConfigured, MEDIA_BUCKET, supabaseUrl } from "@/lib/supabase/config";
import { createPublicClient, createSessionClient } from "@/lib/supabase/server";

/** Every action checks for an administrator first, and the database checks
 *  again. Hiding a button is never the protection. */
type Failure = { ok: false; error: string };
export type Result<T = object> = ({ ok: true } & T) | Failure;

const signedOut: Failure = {
  ok: false,
  error: "Your session has ended. Sign in again in another tab, then retry.",
};
const fail = (error: string): Failure => ({ ok: false, error });

function dbError(error: { code?: string; message: string }): Failure {
  console.error("Database error:", error.code, error.message);
  if (error.code === "23505") return fail("That name or web address is already in use.");
  if (error.code === "23503") return fail("This is still used by an article, so it can't be deleted.");
  if (error.code === "42501") return fail("Your account is not allowed to do this.");
  return fail("The change could not be saved. Please try again.");
}

/** Every page that shows articles or the author. */
function refresh() {
  for (const path of ["/", "/opinion", "/archive", "/about"]) revalidatePath(path);
  revalidatePath("/(site)/opinion/[slug]", "page");
  revalidatePath("/(site)/archive/[slug]", "page");
  revalidatePath("/admin", "layout");
}
const isId = (id: unknown): id is string => typeof id === "string" && /^[0-9a-f-]{36}$/i.test(id);
const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

// ---- images ----------------------------------------------------------------

const mediaPrefix = `${supabaseUrl}/storage/v1/object/public/${MEDIA_BUCKET}/`;
const imageTypes: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};
/** Uploaded images, and the illustrations kept in public/img/articles. */
const imageOrNull = (value: unknown) =>
  (isWebUrl(value) && value.startsWith(mediaPrefix)) ||
  (typeof value === "string" && /^\/img\/articles\/[a-z0-9-]+\.webp$/.test(value))
    ? value
    : null;

/** Gives the browser one-time permission to upload one image. The bucket
 *  itself enforces the file type and the 5 MB limit. */
export async function createImageUpload(
  type: string,
  size: number,
): Promise<Result<{ path: string; token: string; url: string }>> {
  const admin = await getAdmin();
  if (!admin) return signedOut;
  const extension = imageTypes[type];
  if (!extension) return fail("Please choose a JPG, PNG, WebP or GIF image.");
  if (!(size > 0 && size <= 5 * 1024 * 1024)) return fail("The image must be smaller than 5 MB.");
  const now = new Date();
  const path = `${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}/${crypto.randomUUID()}.${extension}`;
  const { data, error } = await admin.supabase.storage.from(MEDIA_BUCKET).createSignedUploadUrl(path);
  if (error) {
    console.error("Upload permission error:", error.message);
    return fail("The upload could not start. Check that the 'media' storage bucket exists.");
  }
  return { ok: true, path, token: data.token, url: mediaPrefix + path };
}

/** Deletes stored images that no article and no profile uses any more. */
async function deleteUnusedImages(db: SupabaseClient, urls: (string | null | undefined)[]) {
  const unused: string[] = [];
  for (const url of new Set(urls)) {
    if (!url?.startsWith(mediaPrefix)) continue;
    const [articles, profile] = await Promise.all([
      db.from("opinions").select("id").contains("images", [url]).limit(1),
      db.from("author_profile").select("id").eq("avatar", url).limit(1),
    ]);
    if (articles.error || profile.error || articles.data.length || profile.data.length) continue;
    unused.push(url.slice(mediaPrefix.length));
  }
  if (!unused.length) return;
  const { error } = await db.storage.from(MEDIA_BUCKET).remove(unused);
  if (error) console.error("Could not delete unused images:", error.message);
}

// ---- session ---------------------------------------------------------------

export async function signIn(_: string | null, form: FormData): Promise<string | null> {
  if (!isSupabaseConfigured) return "The admin portal is not connected to a database yet.";
  const email = text(form.get("email"), 200);
  const password = String(form.get("password") ?? "");
  if (!email || !password) return "Enter your email and password.";

  const supabase = await createSessionClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    if (error.status === 429) return "Too many attempts. Please wait a few minutes and try again.";
    if (error.status === 400) return "The email or password is not correct.";
    console.error("Sign-in error:", error.message);
    return "Sign-in is not available just now. Please try again.";
  }
  const { data: admin, error: adminError } = await supabase
    .from("admins")
    .select("user_id")
    .eq("user_id", data.user.id)
    .maybeSingle();
  if (!admin) {
    await supabase.auth.signOut();
    if (adminError) return "Sign-in is not available just now. Please try again.";
    // Only someone with the right password gets this far, so it gives nothing away.
    return "Your password is correct, but this account does not have admin access yet.";
  }
  redirect("/admin");
}

export async function signOut() {
  if (isSupabaseConfigured) {
    const supabase = await createSessionClient();
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}

export async function changePassword(current: string, next: string): Promise<Result> {
  const admin = await getAdmin();
  if (!admin) return signedOut;
  if (typeof next !== "string" || next.length < 12)
    return fail("The new password needs at least 12 characters.");
  const check = await createPublicClient().auth.signInWithPassword({
    email: admin.user.email ?? "",
    password: String(current),
  });
  if (check.error) return fail("The current password is not correct.");
  const { error } = await admin.supabase.auth.updateUser({ password: next });
  if (error) return fail(error.message);
  return { ok: true };
}

// ---- opinions --------------------------------------------------------------

export type SaveIntent = "draft" | "publish" | "update";

export async function saveOpinion(
  input: OpinionInput,
  intent: SaveIntent,
  scheduledFor?: string,
): Promise<Result<{ id: string; slug: string; status: "draft" | "published"; publishedAt: string | null }>> {
  const admin = await getAdmin();
  if (!admin) return signedOut;
  const db = admin.supabase;

  if (input.id !== undefined && !isId(input.id)) return fail("This article could not be found.");
  const title = typeof input.title === "string" ? input.title.trim() : "";
  if (!title) return fail("Add a title before saving.");
  if (title.length > 180) return fail("The title can have at most 180 characters.");

  const content = cleanDoc(input.content);
  const plain = docText(content).replace(/\s+/g, " ").trim();
  const excerpt = text(input.excerpt, 400);
  const authorName = text(input.authorName, 80);
  if (!authorName) return fail("Enter the author's name.");
  const authorImage = imageOrNull(input.authorImage);
  const featuredImage = imageOrNull(input.featuredImage);
  const socialImage = imageOrNull(input.socialImage);
  const categoryId = isId(input.categoryId) ? input.categoryId : null;

  const { data: before, error: readError } = input.id
    ? await db.from("opinions").select("id,status,images").eq("id", input.id).maybeSingle()
    : { data: null, error: null };
  if (readError) return dbError(readError);
  if (input.id && !before) return fail("This article no longer exists.");

  const publishing = intent === "publish" || (intent === "update" && before?.status === "published");
  if (publishing) {
    if (!plain) return fail("Write the article before publishing it.");
    if (!categoryId) return fail("Choose a category before publishing.");
  }

  let publishedAt: string | undefined;
  if (intent === "publish" && scheduledFor) {
    const date = new Date(scheduledFor);
    if (!(date.getTime() > Date.now())) return fail("Choose a date and time in the future.");
    publishedAt = date.toISOString();
  }

  const row = {
    title,
    excerpt,
    author_name: authorName,
    author_image: authorImage,
    category_id: categoryId,
    content,
    search_text: `${title} ${excerpt} ${plain}`.slice(0, 200_000),
    featured_image: featuredImage,
    image_caption: text(input.imageCaption, 300),
    image_credit: text(input.imageCredit, 150),
    archived: input.archived === true,
    featured: input.featured === true,
    seo_title: text(input.seoTitle, 120),
    meta_description: text(input.metaDescription, 320),
    social_image: socialImage,
    images: [...new Set([authorImage, featuredImage, socialImage, ...docImages(content)].filter((url) => !!url))],
    reading_time: readingMinutes(plain),
    word_count: countWords(plain),
    ...(intent === "publish" && {
      status: "published",
      published_at: publishedAt ?? new Date().toISOString(),
    }),
    ...(intent === "draft" && !input.id && { status: "draft" }),
  };

  // If the address is taken, try again with a short ending.
  const wanted = slugify(input.slug || title) || `opinion-${crypto.randomUUID().slice(0, 8)}`;
  for (const slug of [wanted, `${wanted}-${crypto.randomUUID().slice(0, 4)}`]) {
    const request = input.id
      ? db.from("opinions").update({ ...row, slug }).eq("id", input.id)
      : db.from("opinions").insert({ ...row, slug });
    const { data, error } = await request.select("id,slug,status,published_at").single();
    if (error?.code === "23505") continue;
    if (error) return dbError(error);
    await deleteUnusedImages(db, before?.images ?? []);
    refresh();
    return {
      ok: true,
      id: data.id,
      slug: data.slug,
      status: data.status,
      publishedAt: data.published_at,
    };
  }
  return fail("That web address is already in use. Please choose another.");
}

export type OpinionChange = "publish" | "republish" | "unpublish" | "archive" | "restore";

export async function changeOpinion(id: string, change: OpinionChange): Promise<Result> {
  const admin = await getAdmin();
  if (!admin) return signedOut;
  if (!isId(id)) return fail("This article could not be found.");
  const db = admin.supabase;

  if (change === "publish" || change === "republish") {
    const { data, error } = await db
      .from("opinions")
      .select("content,category_id")
      .eq("id", id)
      .maybeSingle();
    if (error) return dbError(error);
    if (!data) return fail("This article no longer exists.");
    if (!docText(cleanDoc(data.content)).trim() || !data.category_id)
      return fail("Open the article and add its text and category before publishing.");
  }

  // The only change that replaces an existing publication date.
  if (change === "republish") {
    const { data, error } = await db.rpc("republish_opinion", { opinion_id: id });
    if (error) return dbError(error);
    if (!data) return fail("This article no longer exists.");
    refresh();
    return { ok: true };
  }

  // Archive and restore touch only the archived flag, so a draft stays a draft.
  const values = {
    publish: { status: "published", published_at: new Date().toISOString() },
    unpublish: { status: "draft" },
    archive: { archived: true },
    restore: { archived: false },
  }[change];
  if (!values) return fail("Unknown action.");

  const { data, error } = await db.from("opinions").update(values).eq("id", id).select("id");
  if (error) return dbError(error);
  if (!data.length) return fail("This article no longer exists.");
  refresh();
  return { ok: true };
}

export async function deleteOpinion(id: string, confirmation: string): Promise<Result> {
  const admin = await getAdmin();
  if (!admin) return signedOut;
  if (!isId(id)) return fail("This article could not be found.");
  if (confirmation !== "DELETE") return fail("Type DELETE to confirm.");
  const { data, error } = await admin.supabase
    .from("opinions")
    .delete()
    .eq("id", id)
    .select("images");
  if (error) return dbError(error);
  if (!data.length) return fail("This article no longer exists.");
  await deleteUnusedImages(admin.supabase, data[0].images);
  refresh();
  return { ok: true };
}

// ---- categories ------------------------------------------------------------

export async function saveCategory(
  name: string,
  id?: string,
): Promise<Result<{ category: { id: string; name: string; slug: string } }>> {
  const admin = await getAdmin();
  if (!admin) return signedOut;
  const clean = text(name, 60);
  const slug = slugify(clean) || `category-${crypto.randomUUID().slice(0, 6)}`;
  if (!clean) return fail("Enter a category name.");
  if (id !== undefined && !isId(id)) return fail("This category could not be found.");
  const table = admin.supabase.from("categories");
  const { data, error } = await (
    id ? table.update({ name: clean }).eq("id", id) : table.insert({ name: clean, slug })
  )
    .select("id,name,slug")
    .single();
  if (error) return dbError(error);
  refresh();
  return { ok: true, category: data };
}

export async function deleteCategory(id: string): Promise<Result> {
  const admin = await getAdmin();
  if (!admin) return signedOut;
  if (!isId(id)) return fail("This category could not be found.");
  const { error } = await admin.supabase.from("categories").delete().eq("id", id);
  if (error) return dbError(error);
  refresh();
  return { ok: true };
}

// ---- author profile --------------------------------------------------------

export async function saveAuthor(input: {
  name: string;
  designation: string;
  biography: string;
  fullBiography: string;
  avatar: string | null;
}): Promise<Result> {
  const admin = await getAdmin();
  if (!admin) return signedOut;
  const db = admin.supabase;
  const name = text(input.name, 80);
  if (!name) return fail("Enter the author's name.");
  const { data: before } = await db.from("author_profile").select("name,avatar").eq("id", 1).maybeSingle();
  const { data, error } = await db
    .from("author_profile")
    .update({
      name,
      designation: text(input.designation, 160),
      biography: text(input.biography, 600),
      full_biography: text(input.fullBiography, 6000),
      avatar: imageOrNull(input.avatar),
    })
    .eq("id", 1)
    .select("id");
  if (error) return dbError(error);
  if (!data.length) return fail("The author profile is missing. Run the database setup again.");
  // Keep the author's own articles matched to the profile after a new name.
  if (before && before.name !== name) {
    const { error: renameError } = await db
      .from("opinions")
      .update({ author_name: name })
      .eq("author_name", before.name);
    if (renameError) return dbError(renameError);
  }
  await deleteUnusedImages(db, [before?.avatar]);
  refresh();
  return { ok: true };
}
