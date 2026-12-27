"use client";

import { useRef, useState } from "react";
import StudioShell from "@/components/studio/StudioShell";

const KEY = "lum-reaction-v1";

export default function ReactionPage() {
  const [phase, setPhase] = useState<"idle" | "wait" | "go" | "early" | "done">(
    "idle"
  );
  const [ms, setMs] = useState<number | null>(null);
  const [best, setBest] = useState<number | null>(() => {
    if (typeof window === "undefined") return null;
    const n = Number(localStorage.getItem(KEY));
    return Number.isFinite(n) && n > 0 ? n : null;
  });
  const start = useRef(0);
  const timer = useRef<number>(0);

  const arm = () => {
    setPhase("wait");
    setMs(null);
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
    setBest((b) => {
      const next = b == null ? t : Math.min(b, t);
      localStorage.setItem(KEY, String(next));
      return next;
    });
  };

  return (
    <StudioShell title="Reaction" hero="/house/lum-aether-reaction.jpg">
      <p className="mb-6 text-[#b7b0a6]">
        Wait for green. Click or tap. Early clicks count as a false start.
      </p>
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
      <p className="mt-4 text-[#eee9e1]">Best on this device: {best ?? "—"} ms</p>
    </StudioShell>
  );
}
