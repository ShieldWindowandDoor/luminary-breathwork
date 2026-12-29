"use client";

import { useEffect, useRef, useState } from "react";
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
    <StudioShell title="Mediumship" hero="/house/lum-hero-conversation.jpg">
      <p className="mb-4 max-w-2xl text-ink">
        Learn how a sitting works, then practice with an eight-minute sheet.
      </p>
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setTab("chapters")}
          className={`rounded-[10px] px-4 py-2 text-sm ${tab === "chapters" ? "bg-iris text-white" : "border border-edge bg-white"}`}
        >
          Chapters
        </button>
        <button
          onClick={() => setTab("sitting")}
          className={`rounded-[10px] px-4 py-2 text-sm ${tab === "sitting" ? "bg-iris text-white" : "border border-edge bg-white"}`}
        >
          Sitting
        </button>
      </div>
      {tab === "chapters" ? (
        <PathGates
          pathId="mediumship"
          chapters={MEDIUM_CHAPTERS}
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
    "mt-1 w-full rounded-xl border border-edge bg-paper px-3 py-2 text-ink";

  return (
    <div>
      <HowToPlay
        steps={[
          "Start the eight-minute timer and sit quietly.",
          "Write down whatever comes to mind: a name, a relationship, an object, a sound or smell.",
          "Add one specific detail the other person could confirm. Leave a box blank if nothing comes.",
          "When the time is up, read it to them and ask what fits.",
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
          className="mb-6 rounded-[10px] bg-iris px-5 py-2 text-sm font-semibold text-white"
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
          One specific detail
          <textarea
            value={specific}
            onChange={(e) => setSpecific(e.target.value)}
            rows={3}
            className={field}
            placeholder="Something they could confirm, like a street name or a job"
          />
        </label>
      </div>
      <p className="mt-4 text-soft">Sittings finished: {sits}</p>
    </div>
  );
}
