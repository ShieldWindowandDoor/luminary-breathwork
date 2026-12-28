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
    <StudioShell title="Memory palace" hero="/house/lum-aether-memory.jpg">
      <p className="mb-4 max-w-2xl text-[#b7b0a6]">
        A place you know, used as a shelf. Span and names live in{" "}
        <Link href="/memory" className="text-[#b4aee0]">
          Memory
        </Link>
        . This is the walk. Not a cosmic map. Not a stolen palace from a video.
      </p>
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setTab("walk")}
          className={`rounded-full px-4 py-2 text-sm ${tab === "walk" ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"}`}
        >
          Walk
        </button>
        <button
          onClick={() => setTab("chapters")}
          className={`rounded-full px-4 py-2 text-sm ${tab === "chapters" ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"}`}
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
          disclaimer="Memory craft. Not a mystic cosmology. Not a file of other people’s shame. If a stop makes you sick, change the path."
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
          "Name the place and the ten stops in order.",
          "Put one sticky image on each stop. Large, silly, in contact.",
          "Hide images. Walk. Type what you remember. Repair the blanks.",
        ]}
      />
      <label className="block text-sm">
        Place
        <input
          value={palace.place}
          onChange={(e) => update({ ...palace, place: e.target.value })}
          className="mt-1 w-full rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2"
        />
      </label>
      <ol className="mt-6 space-y-3">
        {palace.stops.map((s, i) => (
          <li key={s.i} className="rounded-2xl border border-[#524e48] bg-[#3a3733] p-4">
            <div className="grid gap-2 sm:grid-cols-2">
              <input
                value={s.name}
                onChange={(e) => {
                  const stops = palace.stops.map((x) =>
                    x.i === s.i ? { ...x, name: e.target.value } : x,
                  );
                  update({ ...palace, stops });
                }}
                className="rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2 text-sm"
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
                  className="rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2 text-sm"
                />
              ) : (
                <input
                  value={palace.images[i] || ""}
                  onChange={(e) => {
                    const images = [...palace.images];
                    images[i] = e.target.value;
                    update({ ...palace, images });
                  }}
                  placeholder="Sticky image"
                  className="rounded-xl border border-[#524e48] bg-[#2c2a27] px-3 py-2 text-sm"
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
          className="rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white"
        >
          {hide ? "Show images" : "Hide and recall"}
        </button>
      </div>
    </div>
  );
}
