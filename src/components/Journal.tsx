"use client";

import { useState } from "react";
import { useAppContext } from "@/lib/store";
import { Chip, ScreenTitle } from "./ui/controls";

const TAGS = ["calm", "wired", "tired", "sore", "clear", "anxious"];

export default function Journal() {
  const { journal, addJournalEntry } = useAppContext();
  const [mood, setMood] = useState(3);
  const [energy, setEnergy] = useState(3);
  const [note, setNote] = useState("");
  const [tags, setTags] = useState<string[]>([]);

  const toggle = (t: string) =>
    setTags((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  return (
    <div>
      <ScreenTitle title="Journal">Jot down how you felt after a session. Looking back shows you which exercises suit you.</ScreenTitle>

      <div className="p-6 rounded-3xl bg-white border border-line mb-8 space-y-5">
        <label className="block text-sm text-body">
          Mood {mood}/5
          <input
            type="range"
            min={1}
            max={5}
            value={mood}
            onChange={(e) => setMood(Number(e.target.value))}
            className="w-full mt-2 accent-iris"
          />
        </label>
        <label className="block text-sm text-body">
          Energy {energy}/5
          <input
            type="range"
            min={1}
            max={5}
            value={energy}
            onChange={(e) => setEnergy(Number(e.target.value))}
            className="w-full mt-2 accent-iris"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {TAGS.map((t) => (
            <Chip key={t} active={tags.includes(t)} onClick={() => toggle(t)}>
              {t}
            </Chip>
          ))}
        </div>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="How did it go?"
          className="w-full h-28 border border-edge bg-white rounded-2xl p-4 text-sm outline-none"
        />
        <button
          onClick={() => {
            if (!note.trim() && tags.length === 0) return;
            addJournalEntry({ mood, energy, note, tags });
            setNote("");
            setTags([]);
          }}
          className="w-full py-3 rounded-[10px] bg-iris font-bold text-white"
        >
          Save entry
        </button>
      </div>

      <div className="space-y-3 pb-16">
        {journal.map((j) => (
          <div key={j.id} className="p-5 rounded-2xl bg-white border border-line">
            <p className="text-sm text-soft">
              {new Date(j.date).toLocaleString()} · mood {j.mood} · energy {j.energy}
            </p>
            <p className="mt-2 text-sm">{j.note}</p>
            <div className="flex gap-1 mt-2">
              {j.tags.map((t) => (
                <span key={t} className="text-sm text-iris">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
