"use client";

import { useEffect, useRef, useState } from "react";
import StudioShell from "@/components/studio/StudioShell";
import PathGates from "@/components/studio/PathGates";
import HowToPlay from "@/components/studio/HowToPlay";
import { CHRISTOS_CHAPTERS } from "@/lib/christos/chapters";
import { grantXp } from "@/lib/xp";
import { dailyPracticeSource } from "@/lib/xp-catalog";
import { houseBell } from "@/lib/bell";

const KEY = "lum-christos-watches-v1";

export default function ChristosPage() {
  const [tab, setTab] = useState<"chapters" | "watch">("chapters");

  return (
    <StudioShell title="Christos" hero="/house/lum-hero-meditation.jpg">
      <p className="mb-4 max-w-2xl text-ink">
        What “anointed” meant in Greek and Hebrew, how churches use chrism, and where the later spine teaching came from. Then a twelve-minute meditation.
      </p>
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setTab("chapters")}
          className={`rounded-[10px] px-4 py-2 text-sm ${tab === "chapters" ? "bg-iris text-white" : "border border-edge bg-white"}`}
        >
          Chapters
        </button>
        <button
          onClick={() => setTab("watch")}
          className={`rounded-[10px] px-4 py-2 text-sm ${tab === "watch" ? "bg-iris text-white" : "border border-edge bg-white"}`}
        >
          Meditation
        </button>
      </div>
      {tab === "chapters" ? (
        <PathGates
          pathId="christos"
          chapters={CHRISTOS_CHAPTERS}
        />
      ) : (
        <Watch />
      )}
    </StudioShell>
  );
}

function Watch() {
  const [left, setLeft] = useState(0);
  const [on, setOn] = useState(false);
  const [note, setNote] = useState("");
  const [n, setN] = useState(0);
  const end = useRef(0);

  useEffect(() => {
    setN(Number(localStorage.getItem(KEY) || 0) || 0);
  }, []);

  useEffect(() => {
    if (!on) return;
    const t = window.setInterval(() => {
      const remain = Math.max(0, Math.ceil((end.current - Date.now()) / 1000));
      setLeft(remain);
      if (remain <= 0) {
        window.clearInterval(t);
        setOn(false);
        const next = n + 1;
        setN(next);
        localStorage.setItem(KEY, String(next));
        houseBell();
        void grantXp(dailyPracticeSource("christos"), 8);
      }
    }, 250);
    return () => window.clearInterval(t);
  }, [on, n]);

  return (
    <div>
      <HowToPlay
        steps={[
          "Sit comfortably and start the twelve-minute timer.",
          "Repeat one short phrase to yourself, such as: I am keeping watch.",
          "When the bell rings, write a line about what you noticed.",
          "If you feel panicky, stop, stand up and walk around.",
        ]}
      />
      <p className="mb-4 font-mono text-3xl">
        {on ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}` : "12:00"}
      </p>
      {!on && (
        <button
          onClick={() => {
            setOn(true);
            end.current = Date.now() + 12 * 60 * 1000;
            setLeft(12 * 60);
          }}
          className="mb-6 rounded-[10px] bg-iris px-5 py-2 text-sm font-semibold text-white"
        >
          Start
        </button>
      )}
      <label className="block text-sm">
        What you noticed
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={3}
          className="mt-1 w-full rounded-xl border border-edge bg-paper px-3 py-2 text-ink"
          placeholder="Warmth, restlessness, a picture, boredom"
        />
      </label>
      <p className="mt-4 text-soft">Sessions finished: {n}</p>
    </div>
  );
}
