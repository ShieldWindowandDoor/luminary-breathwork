import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseKey, getSupabaseUrl, isSupabaseConfigured } from "./config";
import { authCookieOptions } from "./cookies";

export function createClient() {
  if (!isSupabaseConfigured()) return null;
  const hostname = typeof window === "undefined" ? "" : window.location.hostname;
  return createBrowserClient(getSupabaseUrl(), getSupabaseKey(), {
    cookieOptions: authCookieOptions(hostname),
  });
}
