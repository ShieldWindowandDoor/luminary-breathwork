import { createServerClient } from "@supabase/ssr";
import { cookies, headers } from "next/headers";
import { getSupabaseKey, getSupabaseUrl, isSupabaseConfigured } from "./config";
import { authCookieOptions } from "./cookies";

export async function createClient() {
  if (!isSupabaseConfigured()) return null;
  const cookieStore = await cookies();
  const headerList = await headers();
  const cookieBase = authCookieOptions(headerList.get("host") || "");
  return createServerClient(getSupabaseUrl(), getSupabaseKey(), {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, { ...options, ...cookieBase })
          );
        } catch {
          /* set from Server Component is ignored; middleware refreshes session */
        }
      },
    },
  });
}
