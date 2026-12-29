"use client";

import { useRef, useState } from "react";
import StudioShell from "@/components/studio/StudioShell";
import HowToPlay from "@/components/studio/HowToPlay";
import { grantXp } from "@/lib/xp";
import { dailyPracticeSource } from "@/lib/xp-catalog";

const KEY = "lum-reaction-v1";
const HIST = "lum-reaction-hist-v1";

export default function ReactionPage() {
  const [phase, setPhase] = useState<"idle" | "wait" | "go" | "early" | "done">(
    "idle"
  );
  const [ms, setMs] = useState<number | null>(null);
  const [note, setNote] = useState("");
  const [best, setBest] = useState<number | null>(() => {
    if (typeof window === "undefined") return null;
    const n = Number(localStorage.getItem(KEY));
    return Number.isFinite(n) && n >= 90 ? n : null;
  });
  const [hist, setHist] = useState<number[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      return JSON.parse(localStorage.getItem(HIST) || "[]");
    } catch {
      return [];
    }
  });
  const start = useRef(0);
  const timer = useRef<number>(0);

  const arm = () => {
    setPhase("wait");
    setMs(null);
    setNote("");
    const delay = 900 + Math.random() * 2200;
    timer.current = window.setTimeout(() => {
      start.current = performance.now();
      setPhase("go");
    }, delay);
  };

  const tap = () => {
    if (phase === "wait") {
      window.clearTimeout(timer.current);
      setPhase("early");
      return;
    }
    if (phase !== "go") return;
    const t = Math.round(performance.now() - start.current);
    setMs(t);
    setPhase("done");
    if (t < 90) {
      setNote("Under 90 ms counts as an early tap. Try again.");
      return;
    }
    void grantXp(dailyPracticeSource("reaction"), 8);
    setHist((h) => {
      const next = [...h, t].slice(-8);
      localStorage.setItem(HIST, JSON.stringify(next));
      return next;
    });
    setBest((b) => {
      const next = b == null ? t : Math.min(b, t);
      localStorage.setItem(KEY, String(next));
      return next;
    });
  };

  const avg = hist.length
    ? Math.round(hist.reduce((a, b) => a + b, 0) / hist.length)
    : null;

  return (
    <StudioShell title="Reaction" hero="/house/lum-hero-reaction.jpg">
      <p className="mb-4 text-soft">
        Tap the moment the pad turns green. Most people land between 200 and 300 ms.
      </p>
      <HowToPlay
        steps={[
          "Press Start and wait. The pad turns amber.",
          "Tap as soon as it turns green.",
          "Anything under 90 ms counts as a guess and is left out.",
        ]}
      />
      <button
        onClick={phase === "idle" || phase === "done" || phase === "early" ? arm : tap}
        className={`flex h-64 w-full items-center justify-center rounded-3xl text-3xl font-bold ${
          phase === "go"
            ? "bg-[#1f7a4d] text-white"
            : phase === "wait"
              ? "bg-gold text-ink"
              : "bg-ink text-white"
        }`}
      >
        {phase === "idle" && "Start"}
        {phase === "wait" && "Wait…"}
        {phase === "go" && "Tap!"}
        {phase === "early" && "Too soon. Tap to try again"}
        {phase === "done" && `${ms} ms. Tap to go again`}
      </button>
      {note && <p className="mt-3 text-ink">{note}</p>}
      <p className="mt-4 text-ink">Your best: {best == null ? "none yet" : `${best} ms`}</p>
      <p className="text-soft">Average of your last eight: {avg == null ? "none yet" : `${avg} ms`}</p>
    </StudioShell>
  );
}
