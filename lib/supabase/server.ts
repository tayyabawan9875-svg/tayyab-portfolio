import "server-only";

import { createServerClient } from "@supabase/ssr";
import { createClient as createPlainClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { sessionCookies, supabaseKey, supabaseUrl } from "./config";

/** Acts as the signed-in administrator, using the session cookie. */
export async function createSessionClient() {
  const store = await cookies();
  return createServerClient(supabaseUrl, supabaseKey, {
    cookieOptions: sessionCookies,
    cookies: {
      getAll: () => store.getAll(),
      setAll: (items) => {
        try {
          for (const { name, value, options } of items) store.set(name, value, options);
        } catch {
          // Pages cannot write cookies; proxy.ts refreshes the session instead.
        }
      },
    },
  });
}

/** Acts as an anonymous visitor, whoever is signed in. */
export function createPublicClient() {
  return createPlainClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
