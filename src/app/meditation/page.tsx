"use client";

import { useEffect, useRef, useState } from "react";
import StudioShell from "@/components/studio/StudioShell";
import HowToPlay from "@/components/studio/HowToPlay";
import Link from "next/link";
import { grantXp } from "@/lib/xp";
import { dailyPracticeSource } from "@/lib/xp-catalog";
import { houseBell } from "@/lib/bell";

const KEY = "lum-meditation-sits-v1";
const NOTES = "lum-meditation-notes-v1";

export default function MeditationPage() {
  const [minutes, setMinutes] = useState(10);
  const [left, setLeft] = useState(0);
  const [phase, setPhase] = useState<"idle" | "arrive" | "stay" | "note" | "done">("idle");
  const [sits, setSits] = useState(0);
  const [note, setNote] = useState("");
  const end = useRef(0);

  useEffect(() => {
    setSits(Number(localStorage.getItem(KEY) || 0) || 0);
  }, []);

  useEffect(() => {
    if (phase === "idle" || phase === "done") return;
    const t = window.setInterval(() => {
      const remain = Math.max(0, Math.ceil((end.current - Date.now()) / 1000));
      setLeft(remain);
      if (remain <= 0) {
        window.clearInterval(t);
        if (phase === "arrive") {
          setPhase("stay");
          end.current = Date.now() + Math.max(1, minutes * 60 - 90) * 1000;
        } else if (phase === "stay") {
          setPhase("note");
          end.current = Date.now() + 30 * 1000;
        } else {
          houseBell();
          setPhase("done");
          const n = sits + 1;
          setSits(n);
          localStorage.setItem(KEY, String(n));
          void grantXp(dailyPracticeSource("meditation"), 8);
        }
      }
    }, 250);
    return () => window.clearInterval(t);
  }, [phase, minutes, sits]);

  const label =
    phase === "arrive"
      ? "Arrive"
      : phase === "stay"
        ? "Stay"
        : phase === "note"
          ? "Note"
          : phase === "done"
            ? "Done"
            : "Sit";

  return (
    <StudioShell title="Meditation" hero="/house/lum-aether-meditation.jpg">
      <p className="mb-4 max-w-xl text-[#b7b0a6]">
        Three beats: arrive, stay, note. No course, no voiceover. A bell at the
        end. A longer watch with a sentence lives in{" "}
        <Link href="/christos" className="text-[#b4aee0]">
          Christos
        </Link>
        .
      </p>
      <HowToPlay
        steps={[
          "Pick a length. Sit so you can see the timer without hunting for it.",
          "Arrive is the first minute. Feel the seat. One longer breath.",
          "Stay is the rest of the sit. When the mind leaves, come back to breath or sound.",
          "Note is thirty seconds. Name one thing that was true of the sit. Then you are done.",
        ]}
      />
      <div className="mb-6 flex flex-wrap gap-2">
        {[5, 10, 15, 20].map((n) => (
          <button
            key={n}
            disabled={phase !== "idle" && phase !== "done"}
            onClick={() => setMinutes(n)}
            className={`rounded-full px-4 py-2 text-sm ${
              minutes === n ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"
            }`}
          >
            {n} min
          </button>
        ))}
      </div>
      <div className="flex h-64 w-full flex-col items-center justify-center rounded-3xl border border-[#524e48] bg-[#3a3733]">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b4aee0]">{label}</p>
        <p className="mt-3 font-mono text-5xl tracking-widest">
          {phase === "idle" || phase === "done"
            ? `${minutes}:00`
            : `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`}
        </p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {(phase === "idle" || phase === "done") && (
          <button
            onClick={() => {
              houseBell();
              setPhase("arrive");
              end.current = Date.now() + 60 * 1000;
              setLeft(60);
            }}
            className="rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white"
          >
            Begin sit
          </button>
        )}
        {phase !== "idle" && phase !== "done" && (
          <button
            onClick={() => {
              setPhase("idle");
              setLeft(0);
            }}
            className="rounded-full border border-[#524e48] px-5 py-2 text-sm"
          >
            End early
          </button>
        )}
      </div>
      {phase === "done" && (
        <label className="mt-6 block max-w-xl text-sm">
          One true thing about the sit
          <textarea
            value={note}
            onChange={(e) => {
              setNote(e.target.value);
              localStorage.setItem(NOTES, e.target.value);
            }}
            rows={3}
            className="mt-1 w-full rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2 text-[#eee9e1]"
            placeholder="Restless. Warm hands. The traffic. Or blank."
          />
        </label>
      )}
      <p className="mt-4 text-[#eee9e1]">Sits finished on this device: {sits}</p>
    </StudioShell>
  );
}
