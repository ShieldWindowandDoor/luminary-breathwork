"use client";

import { useEffect, useState } from "react";
import StudioShell from "@/components/studio/StudioShell";
import PathGates from "@/components/studio/PathGates";
import HowToPlay from "@/components/studio/HowToPlay";
import Link from "next/link";
import { LOCI_CHAPTERS } from "@/lib/loci/chapters";
import { loadPalace, savePalace, type Palace } from "@/lib/loci/palace";
import { grantXp } from "@/lib/xp";
import { dailyPracticeSource } from "@/lib/xp-catalog";

export default function LociPage() {
  const [tab, setTab] = useState<"walk" | "chapters">("walk");

  return (
    <StudioShell title="Memory palace" hero="/house/lum-hero-memory.jpg">
      <p className="mb-4 max-w-2xl text-soft">
        Store a list along a route through a place you know. For number and name drills, go to{" "}
        <Link href="/memory" className="text-iris">
          Memory
        </Link>
        .
      </p>
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setTab("walk")}
          className={`rounded-[10px] px-4 py-2 text-sm ${tab === "walk" ? "bg-iris text-white" : "border border-edge bg-white"}`}
        >
          Walk
        </button>
        <button
          onClick={() => setTab("chapters")}
          className={`rounded-[10px] px-4 py-2 text-sm ${tab === "chapters" ? "bg-iris text-white" : "border border-edge bg-white"}`}
        >
          Chapters
        </button>
      </div>
      {tab === "walk" ? (
        <Walk />
      ) : (
        <PathGates
          pathId="loci"
          chapters={LOCI_CHAPTERS}
        />
      )}
    </StudioShell>
  );
}

function Walk() {
  const [palace, setPalace] = useState<Palace | null>(null);
  const [hide, setHide] = useState(false);
  const [recall, setRecall] = useState<string[]>([]);

  useEffect(() => {
    const p = loadPalace();
    setPalace(p);
    setRecall(p.images.map(() => ""));
  }, []);

  if (!palace) return null;

  const update = (next: Palace) => {
    setPalace(next);
    savePalace(next);
  };

  return (
    <div>
      <HowToPlay
        steps={[
          "Name a place you know well and list ten stops, in the order you would walk past them.",
          "Put one thing you want to remember at each stop. Big, silly pictures stick best.",
          "Press Hide and recall, walk the route in your head, and type what was at each stop.",
        ]}
      />
      <label className="block text-sm">
        Place
        <input
          value={palace.place}
          onChange={(e) => update({ ...palace, place: e.target.value })}
          className="mt-1 w-full rounded-xl border border-edge bg-paper px-3 py-2"
        />
      </label>
      <ol className="mt-6 space-y-3">
        {palace.stops.map((s, i) => (
          <li key={s.i} className="rounded-2xl border border-line bg-white p-4">
            <div className="grid gap-2 sm:grid-cols-2">
              <input
                value={s.name}
                onChange={(e) => {
                  const stops = palace.stops.map((x) =>
                    x.i === s.i ? { ...x, name: e.target.value } : x,
                  );
                  update({ ...palace, stops });
                }}
                className="rounded-xl border border-edge bg-paper px-3 py-2 text-sm"
              />
              {hide ? (
                <input
                  value={recall[i] || ""}
                  onChange={(e) => {
                    const next = [...recall];
                    next[i] = e.target.value;
                    setRecall(next);
                  }}
                  placeholder="What was here?"
                  className="rounded-xl border border-edge bg-paper px-3 py-2 text-sm"
                />
              ) : (
                <input
                  value={palace.images[i] || ""}
                  onChange={(e) => {
                    const images = [...palace.images];
                    images[i] = e.target.value;
                    update({ ...palace, images });
                  }}
                  placeholder="What you put here"
                  className="rounded-xl border border-edge bg-paper px-3 py-2 text-sm"
                />
              )}
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-6 flex flex-wrap gap-2">
        <button
          onClick={() => {
            setHide((h) => !h);
            if (!hide) void grantXp(dailyPracticeSource("loci"), 8);
          }}
          className="rounded-[10px] bg-iris px-5 py-2 text-sm font-semibold text-white"
        >
          {hide ? "Show images" : "Hide and recall"}
        </button>
      </div>
    </div>
  );
}
