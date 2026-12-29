"use client";

import { useEffect, useRef, useState } from "react";
import StudioShell from "@/components/studio/StudioShell";
import HowToPlay from "@/components/studio/HowToPlay";
import PathGates from "@/components/studio/PathGates";
import { MEDITATION_CHAPTERS } from "@/lib/meditation/chapters";
import Link from "next/link";
import { grantXp } from "@/lib/xp";
import { dailyPracticeSource } from "@/lib/xp-catalog";
import { houseBell } from "@/lib/bell";
import {
  addSit,
  loadLastNote,
  loadSitCount,
  loadSitLog,
  sitMinutesTotal,
  sitStreak,
  updateLatestNote,
  type SitRecord,
} from "@/lib/meditation/sits";

export default function MeditationPage() {
  const [minutes, setMinutes] = useState(10);
  const [left, setLeft] = useState(0);
  const [phase, setPhase] = useState<"idle" | "arrive" | "stay" | "note" | "done">("idle");
  const [sits, setSits] = useState(0);
  const [note, setNote] = useState("");
  const [log, setLog] = useState<SitRecord[]>([]);
  const [tab, setTab] = useState<"sit" | "chapters">("sit");
  const end = useRef(0);

  useEffect(() => {
    setSits(loadSitCount());
    setNote(loadLastNote());
    setLog(loadSitLog());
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
          const saved = addSit(minutes, "");
          setSits(saved.n);
          setLog(saved.rows);
          void grantXp(dailyPracticeSource("meditation"), 8);
        }
      }
    }, 250);
    return () => window.clearInterval(t);
  }, [phase, minutes, sits]);

  const label =
    phase === "arrive"
      ? "Settle in"
      : phase === "stay"
        ? "Follow your breath"
        : phase === "note"
          ? "Notice one thing"
          : phase === "done"
            ? "Done"
            : "Ready";

  return (
    <StudioShell title="Meditation" hero="/house/lum-hero-meditation.jpg">
      <p className="mb-4 max-w-xl text-soft">
        A simple timer with a bell at the start and end, plus short lessons. To practice with your eyes open, try{" "}
        <Link href="/attention" className="text-iris">
          Attention
        </Link>
        .
      </p>
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setTab("sit")}
          className={`rounded-[10px] px-4 py-2 text-sm ${tab === "sit" ? "bg-iris text-white" : "border border-edge bg-white"}`}
        >
          Timer
        </button>
        <button
          onClick={() => setTab("chapters")}
          className={`rounded-[10px] px-4 py-2 text-sm ${tab === "chapters" ? "bg-iris text-white" : "border border-edge bg-white"}`}
        >
          Chapters
        </button>
      </div>
      {tab === "chapters" ? (
        <PathGates
          pathId="meditation"
          chapters={MEDITATION_CHAPTERS}
        />
      ) : (
        <>
      <HowToPlay
        steps={[
          "Choose a length and sit comfortably. A bell rings at the start and end.",
          "For the first minute, settle in and take one slow breath.",
          "After that, follow your breath. When your mind wanders, come back to it.",
          "In the last thirty seconds, think of one thing you noticed. You can write it down afterward.",
        ]}
      />
      <div className="mb-6 flex flex-wrap gap-2">
        {[5, 10, 15, 20].map((n) => (
          <button
            key={n}
            disabled={phase !== "idle" && phase !== "done"}
            onClick={() => setMinutes(n)}
            className={`rounded-[10px] px-4 py-2 text-sm ${
              minutes === n ? "bg-iris text-white" : "border border-edge bg-white"
            }`}
          >
            {n} min
          </button>
        ))}
      </div>
      <div className="flex h-64 w-full flex-col items-center justify-center rounded-3xl bg-ink text-white">
        <p className="font-semibold text-gold">{label}</p>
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
            className="rounded-[10px] bg-iris px-5 py-2 text-sm font-semibold text-white"
          >
            Start
          </button>
        )}
        {phase !== "idle" && phase !== "done" && (
          <button
            onClick={() => {
              setPhase("idle");
              setLeft(0);
            }}
            className="rounded-[10px] border border-edge px-5 py-2 text-sm"
          >
            End early
          </button>
        )}
      </div>
      {phase === "done" && (
        <label className="mt-6 block max-w-xl text-sm">
          One thing you noticed
          <textarea
            value={note}
            onChange={(e) => {
              setNote(e.target.value);
              setLog(updateLatestNote(e.target.value));
            }}
            rows={3}
            className="mt-1 w-full rounded-xl border border-edge bg-paper px-3 py-2 text-ink"
            placeholder="Restless at first, warm hands, traffic outside"
          />
        </label>
      )}
      <p className="mt-4 text-ink">
        Sessions finished: {sits}. Total minutes: {sitMinutesTotal(log)}.
        Streak: {sitStreak(log)} {sitStreak(log) === 1 ? "day" : "days"}.
      </p>
      {log.length > 0 && (
        <ul className="mt-6 space-y-2">
          {log.slice(0, 8).map((r) => (
            <li key={r.t} className="rounded-2xl border border-line bg-white px-4 py-3 text-sm">
              <p className="text-[10px] text-iris">
                {r.t.slice(0, 10)} · {r.minutes} min
              </p>
              {r.note && <p className="mt-1 text-soft">{r.note}</p>}
            </li>
          ))}
        </ul>
      )}
        </>
      )}
    </StudioShell>
  );
}
