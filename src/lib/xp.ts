import { createClient } from "@/lib/supabase/client";

export const XP_PER_LEVEL = 100;

export function levelFromXp(xp: number) {
  return 1 + Math.floor(Math.max(0, xp) / XP_PER_LEVEL);
}

export function xpIntoLevel(xp: number) {
  return Math.max(0, xp) % XP_PER_LEVEL;
}

export type XpState = { xp: number; level: number };

export async function loadXp(): Promise<XpState & { error?: string }> {
  const supabase = createClient();
  if (!supabase) return { xp: 0, level: 1, error: "Accounts are not connected yet." };
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return { xp: 0, level: 1, error: "Sign in first." };
  const { data, error } = await supabase
    .from("xp_totals")
    .select("xp, level")
    .eq("user_id", auth.user.id)
    .maybeSingle();
  if (error) return { xp: 0, level: 1, error: error.message };
  const xp = Number(data?.xp || 0);
  return { xp, level: Number(data?.level) || levelFromXp(xp) };
}

export async function grantXp(source: string, amount: number) {
  const supabase = createClient();
  if (!supabase) return { error: "Accounts are not connected yet.", xp: 0, level: 1 };
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return { error: "Sign in first.", xp: 0, level: 1 };
  const n = Math.max(0, Math.floor(amount));
  if (!n) return loadXp();

  const { data: existing } = await supabase
    .from("xp_events")
    .select("id")
    .eq("user_id", auth.user.id)
    .eq("source", source)
    .maybeSingle();
  if (existing) return loadXp();

  const { error: eventError } = await supabase.from("xp_events").insert({
    user_id: auth.user.id,
    source,
    amount: n,
  });
  if (eventError) {
    if (eventError.code === "23505") return loadXp();
    return { error: eventError.message, xp: 0, level: 1 };
  }

  const current = await loadXp();
  if (current.error && current.xp === 0) return current;
  const xp = current.xp + n;
  const level = levelFromXp(xp);
  const { error } = await supabase.from("xp_totals").upsert({
    user_id: auth.user.id,
    xp,
    level,
    updated_at: new Date().toISOString(),
  });
  return { error: error?.message, xp, level };
}
