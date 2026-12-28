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
      setNote("Under 90 ms is thrown out. That is a misfire, not a record.");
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
    <StudioShell title="Reaction" hero="/house/lum-aether-reaction.jpg">
      <p className="mb-4 text-[#b7b0a6]">
        Wait for green. Click or tap. Early clicks count as a false start.
      </p>
      <HowToPlay
        steps={[
          "Press the pad. It turns amber. Do not tap yet.",
          "When it turns green, tap as soon as you can.",
          "Times under 90 ms are thrown out. Honor, not anti-cheat.",
          "Best and last eight valid times stay on this device until you post from You.",
        ]}
      />
      <button
        onClick={phase === "idle" || phase === "done" || phase === "early" ? arm : tap}
        className={`flex h-64 w-full items-center justify-center rounded-3xl text-2xl font-light ${
          phase === "go"
            ? "bg-[#3d9a6a] text-white"
            : phase === "wait"
              ? "bg-[#8a6230] text-white"
              : "border border-[#524e48] bg-[#3a3733]"
        }`}
      >
        {phase === "idle" && "Start"}
        {phase === "wait" && "Wait…"}
        {phase === "go" && "Now"}
        {phase === "early" && "Too soon — again"}
        {phase === "done" && `${ms} ms — again`}
      </button>
      {note && <p className="mt-3 text-[#eee9e1]">{note}</p>}
      <p className="mt-4 text-[#eee9e1]">Best on this device: {best ?? "—"} ms</p>
      <p className="text-[#b7b0a6]">Last eight average: {avg ?? "—"} ms</p>
    </StudioShell>
  );
}
