"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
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
    <StudioShell title="Christos" hero="/house/lum-aether-meditation.jpg">
      <p className="mb-4 max-w-2xl text-[#b7b0a6]">
        Chrism oil, Christos, the anointed. A knowledge path: two languages
        (the church’s oil and the pamphlet’s spine), a map, hygiene, a watch.
        Not a parish. Not a clinic. Not a bottle. Degrees of light live on{" "}
        <Link href="/you" className="text-[#b4aee0]">
          You
        </Link>
        . The body of restore is in{" "}
        <Link href="/yoga" className="text-[#b4aee0]">
          yoga
        </Link>
        .
      </p>
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setTab("chapters")}
          className={`rounded-full px-4 py-2 text-sm ${tab === "chapters" ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"}`}
        >
          Chapters
        </button>
        <button
          onClick={() => setTab("watch")}
          className={`rounded-full px-4 py-2 text-sm ${tab === "watch" ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"}`}
        >
          The watch
        </button>
      </div>
      {tab === "chapters" ? (
        <PathGates
          pathId="christos"
          chapters={CHRISTOS_CHAPTERS}
          disclaimer="Not medicine, not a church, not a recipe for oil, not a claim that fluid in the spine is the Christ. Gates measure study. If you want a rite, go to a parish. If you want a doctor, go to a doctor."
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
          "Twelve minutes. Sit. Name the room you are in.",
          "The sentence is: I am not making oil. I am keeping watch.",
          "Write one line when the clock ends. Empty is honest.",
          "Stop if you panic. Eat. Walk. Neighbor rooms exist.",
        ]}
      />
      <p className="mb-2 italic text-[#b7b0a6]">I am not making oil. I am keeping watch.</p>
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
          className="mb-6 rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white"
        >
          Begin watch
        </button>
      )}
      <label className="block text-sm">
        One line
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={3}
          className="mt-1 w-full rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2 text-[#eee9e1]"
          placeholder="Heat, restlessness, a picture, boredom. Or blank."
        />
      </label>
      <p className="mt-4 text-[#b7b0a6]">Watches closed on this device: {n}</p>
    </div>
  );
}
