"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import StudioShell from "@/components/studio/StudioShell";
import PathGates from "@/components/studio/PathGates";
import HowToPlay from "@/components/studio/HowToPlay";
import { MEDIUM_CHAPTERS } from "@/lib/mediumship/chapters";
import { grantXp } from "@/lib/xp";
import { dailyPracticeSource } from "@/lib/xp-catalog";

const KEY = "lum-medium-sits-v1";

export default function MediumshipPage() {
  const [tab, setTab] = useState<"chapters" | "sitting">("chapters");

  return (
    <StudioShell title="Mediumship training" hero="/house/lum-aether-talk.jpg">
      <p className="mb-4 max-w-2xl text-[#b7b0a6]">
        Evidence sitting, not a show. You do not have to believe in spirits.
        You do have to keep a protocol. Grief is in the room. Degrees of light
        live on{" "}
        <Link href="/you" className="text-[#b4aee0]">
          You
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
          onClick={() => setTab("sitting")}
          className={`rounded-full px-4 py-2 text-sm ${tab === "sitting" ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"}`}
        >
          Sitting
        </button>
      </div>
      {tab === "chapters" ? (
        <PathGates
          pathId="mediumship"
          chapters={MEDIUM_CHAPTERS}
          disclaimer="Not therapy, not a church, not proof of an afterlife. Do not guess a death. Do not sit a stranger in crisis. Gates measure study."
        />
      ) : (
        <Sitting />
      )}
    </StudioShell>
  );
}

function Sitting() {
  const [left, setLeft] = useState(0);
  const [on, setOn] = useState(false);
  const [name, setName] = useState("");
  const [rel, setRel] = useState("");
  const [object, setObject] = useState("");
  const [sense, setSense] = useState("");
  const [specific, setSpecific] = useState("");
  const [sits, setSits] = useState(0);
  const end = useRef(0);

  useEffect(() => {
    setSits(Number(localStorage.getItem(KEY) || 0) || 0);
  }, []);

  useEffect(() => {
    if (!on) return;
    const t = window.setInterval(() => {
      const remain = Math.max(0, Math.ceil((end.current - Date.now()) / 1000));
      setLeft(remain);
      if (remain <= 0) {
        window.clearInterval(t);
        setOn(false);
        const n = sits + 1;
        setSits(n);
        localStorage.setItem(KEY, String(n));
        void grantXp(dailyPracticeSource("mediumship"), 8);
      }
    }, 250);
    return () => window.clearInterval(t);
  }, [on, sits]);

  const field =
    "mt-1 w-full rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2 text-[#eee9e1]";

  return (
    <div>
      <HowToPlay
        steps={[
          "Eight minutes. Empty boxes are honest.",
          "Fill: name, relationship, object, sensory, one risky specific.",
          "Do not fish in the boxes. Questions belong in a later talk, marked as questions.",
          "When the bell of the timer ends, stop. Ordinary aftercare — water, walk.",
        ]}
      />
      <p className="mb-4 font-mono text-3xl">
        {on ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}` : "8:00"}
      </p>
      {!on && (
        <button
          onClick={() => {
            setOn(true);
            end.current = Date.now() + 8 * 60 * 1000;
            setLeft(8 * 60);
          }}
          className="mb-6 rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white"
        >
          Begin sitting
        </button>
      )}
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm">
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} className={field} />
        </label>
        <label className="text-sm">
          Relationship
          <input value={rel} onChange={(e) => setRel(e.target.value)} className={field} />
        </label>
        <label className="text-sm">
          Object
          <input value={object} onChange={(e) => setObject(e.target.value)} className={field} />
        </label>
        <label className="text-sm">
          Sensory (color, sound, smell)
          <input value={sense} onChange={(e) => setSense(e.target.value)} className={field} />
        </label>
        <label className="text-sm md:col-span-2">
          One risky specific
          <textarea
            value={specific}
            onChange={(e) => setSpecific(e.target.value)}
            rows={3}
            className={field}
            placeholder="A checkable fact. Leave blank if you do not have one."
          />
        </label>
      </div>
      <p className="mt-4 text-[#b7b0a6]">Sittings closed on this device: {sits}</p>
    </div>
  );
}
