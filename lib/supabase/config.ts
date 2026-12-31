export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";

/** The publishable (or legacy anon) key. It is safe in the browser: the
 *  database's row level security decides what it can reach. The secret /
 *  service role key is not used anywhere in this project. */
export const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export const MEDIA_BUCKET = "media";

/** Session cookies are unreadable to page scripts. */
export const sessionCookies = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production" && !supabaseUrl.startsWith("http://"),
  path: "/",
} as const;
