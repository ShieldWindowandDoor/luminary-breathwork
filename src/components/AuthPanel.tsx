"use client";

import { useEffect, useState } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function AuthPanel() {
  const configured = isSupabaseConfigured();
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const { data } = supabase.auth.onAuthStateChange(
      (_event: string, session: Session | null) => {
        setUser(session?.user ?? null);
      }
    );
    return () => data.subscription.unsubscribe();
  }, []);

  const oauth = async (provider: "google" | "facebook" | "apple" | "github") => {
    const supabase = createClient();
    if (!supabase) return;
    setBusy(true);
    setMessage("");
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) setMessage(error.message);
    setBusy(false);
  };

  const submitEmail = async () => {
    const supabase = createClient();
    if (!supabase) return;
    setBusy(true);
    setMessage("");
    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      });
      setMessage(
        error
          ? error.message
          : "Check your email to confirm the account, then sign in."
      );
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setMessage(error ? error.message : "Signed in.");
    }
    setBusy(false);
  };

  const magic = async () => {
    const supabase = createClient();
    if (!supabase) return;
    setBusy(true);
    setMessage("");
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    setMessage(error ? error.message : "Magic link sent. Check your email.");
    setBusy(false);
  };

  const signOut = async () => {
    const supabase = createClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    setUser(null);
  };

  if (!configured) {
    return (
      <div className="p-6 rounded-3xl bg-white border border-line space-y-3">
        <h3 className="text-xl font-medium">Account</h3>
        <p>
          Signing in is switched off right now. Your scores are saved on this device.
        </p>
      </div>
    );
  }

  if (user) {
    return (
      <div className="p-6 rounded-3xl bg-white border border-line space-y-4">
        <h3 className="text-xl font-medium">Signed in</h3>
        <p>{user.email || user.id}</p>
        <p>Your scores are saved to your account.</p>
        <button
          onClick={signOut}
          className="w-full py-3 rounded-[10px] bg-sand font-bold"
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 rounded-3xl bg-white border border-line space-y-4">
      <h3 className="text-xl font-medium">Sign in</h3>
      <p>Save streaks, records, and journal across phones and computers.</p>
      <div className="grid grid-cols-2 gap-2">
        <button disabled={busy} onClick={() => oauth("google")} className="py-3 rounded-xl bg-sand font-bold">
          Google
        </button>
        <button disabled={busy} onClick={() => oauth("facebook")} className="py-3 rounded-xl bg-sand font-bold">
          Facebook
        </button>
        <button disabled={busy} onClick={() => oauth("apple")} className="py-3 rounded-xl bg-sand font-bold">
          Apple
        </button>
        <button disabled={busy} onClick={() => oauth("github")} className="py-3 rounded-xl bg-sand font-bold">
          GitHub
        </button>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => setMode("signin")}
          className={`flex-1 py-2 rounded-lg ${mode === "signin" ? "bg-iris text-white" : "bg-sand"}`}
        >
          Sign in
        </button>
        <button
          onClick={() => setMode("signup")}
          className={`flex-1 py-2 rounded-lg ${mode === "signup" ? "bg-iris text-white" : "bg-sand"}`}
        >
          Create account
        </button>
      </div>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        className="w-full border border-edge bg-white rounded-xl px-4 py-3 outline-none"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        className="w-full border border-edge bg-white rounded-xl px-4 py-3 outline-none"
      />
      <button
        disabled={busy || !email || !password}
        onClick={submitEmail}
        className="w-full py-3 rounded-[10px] bg-iris font-bold disabled:opacity-40 text-white"
      >
        {mode === "signup" ? "Create account" : "Sign in with email"}
      </button>
      <button
        disabled={busy || !email}
        onClick={magic}
        className="w-full py-3 rounded-[10px] bg-sand font-bold disabled:opacity-40"
      >
        Email me a magic link
      </button>
      {message && <p>{message}</p>}
    </div>
  );
}
