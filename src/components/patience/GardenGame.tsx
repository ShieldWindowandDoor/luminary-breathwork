"use client";

import { useEffect, useState } from "react";
import { loadGarden, saveGarden, today, type Garden } from "@/lib/patience/garden";
import { goldBtn, StageTop } from "@/components/studio/stage";
import { quietBtn } from "./shared";

const SEEDS: { days: number; name: string; color: string }[] = [
  { days: 3, name: "Daisy", color: "#ffffff" },
  { days: 7, name: "Poppy", color: "#ff7a52" },
  { days: 14, name: "Iris", color: "#a59bff" },
  { days: 30, name: "Sunflower", color: "#f2b84b" },
];
const seed = (days: number) => SEEDS.find((s) => s.days === days) ?? SEEDS[0];

/** A plant that gets taller and leafier until it flowers. */
function PlantArt({ share, color, className }: { share: number; color: string; className: string }) {
  const top = 168 - 120 * share;
  const leaves = Math.floor(share * 5);
  return (
    <svg viewBox="0 0 160 220" className={className} aria-hidden="true">
      <path d="M44 172 H116 L107 214 H53 Z" fill="#b4481e" />
      <rect x="38" y="164" width="84" height="14" rx="4" fill="#cf5d2f" />
      {share > 0 ? (
        <>
          <path d={`M80 166 Q ${76} ${(166 + top) / 2} 80 ${top}`} stroke="#4fb07c" strokeWidth="5" fill="none" strokeLinecap="round" />
          {Array.from({ length: leaves }, (_, i) => {
            const y = 152 - i * 22;
            const side = i % 2 ? -1 : 1;
            return <path key={i} d={`M79 ${y} q ${side * 18} -20 ${side * 34} -8 q ${side * -12} 16 ${side * -34} 8`} fill="#4fb07c" />;
          })}
          {share >= 1 ? (
            <g transform={`translate(80 ${top})`}>
              {Array.from({ length: 8 }, (_, i) => (
                <ellipse key={i} cx="0" cy="-19" rx="9" ry="16" fill={color} transform={`rotate(${i * 45})`} />
              ))}
              <circle r="11" fill="#6b3a12" />
            </g>
          ) : (
            <ellipse cx="80" cy={top - 4} rx={4 + share * 5} ry={6 + share * 8} fill={share > 0.7 ? color : "#7fd0a3"} />
          )}
        </>
      ) : (
        <ellipse cx="80" cy="162" rx="8" ry="5" fill="#e8cfa6" />
      )}
    </svg>
  );
}

export default function GardenGame({ onBest }: { onBest: (n: number) => void }) {
  const [garden, setGarden] = useState<Garden>({ plant: null, grown: [] });
  const [day, setDay] = useState("");
  const [sure, setSure] = useState(false);

  useEffect(() => {
    const look = () => {
      setGarden(loadGarden());
      setDay(today());
    };
    look();
    // Someone may leave the page open overnight.
    document.addEventListener("visibilitychange", look);
    window.addEventListener("focus", look);
    return () => {
      document.removeEventListener("visibilitychange", look);
      window.removeEventListener("focus", look);
    };
  }, []);

  const update = (g: Garden) => {
    setGarden(g);
    saveGarden(g);
    setSure(false);
  };

  const { plant, grown } = garden;
  const age = plant?.watered.length ?? 0;
  const bloomed = !!plant && age >= plant.days;
  const wateredToday = !!plant && plant.watered[plant.watered.length - 1] === day;

  const water = () => {
    if (!plant || wateredToday || bloomed) return;
    const next = { ...plant, watered: [...plant.watered, today()] };
    update({ ...garden, plant: next });
    if (next.watered.length >= next.days) onBest(next.days);
  };

  return (
    <>
      <StageTop
        left={!plant ? "Pick a seed" : bloomed ? `Your ${seed(plant.days).name.toLowerCase()} is in flower` : `${seed(plant.days).name}, day ${age} of ${plant.days}`}
      />
      <div className="flex flex-1 flex-col items-center justify-center py-6">
        {plant ? (
          <>
            <PlantArt share={age / plant.days} color={seed(plant.days).color} className="h-72" />
            <p className="mt-4 text-center text-lg text-white/90" aria-live="polite">
              {bloomed
                ? `You waited ${plant.days} days for this.`
                : wateredToday
                  ? "Watered today. Come back tomorrow."
                  : age
                    ? "It’s ready for today’s water."
                    : "Planted. Give it its first water."}
            </p>
          </>
        ) : (
          <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
            {SEEDS.map((s) => (
              <button
                key={s.days}
                onClick={() => update({ ...garden, plant: { days: s.days, watered: [] } })}
                className="rounded-2xl border border-white/30 p-4 text-center hover:border-gold"
              >
                <PlantArt share={1} color={s.color} className="mx-auto h-32" />
                <span className="mt-2 block font-bold">{s.name}</span>
                <span className="block text-white/85">{s.days} days</span>
              </button>
            ))}
          </div>
        )}
      </div>
      {plant &&
        (bloomed ? (
          <button className={`${goldBtn} w-full py-4`} onClick={() => update({ plant: null, grown: [...grown, { days: plant.days, on: today() }] })}>
            Put it in the garden and plant another
          </button>
        ) : (
          <>
            <button className={`${goldBtn} w-full py-4`} disabled={wateredToday} onClick={water}>
              {wateredToday ? "Watered" : "Water it"}
            </button>
            <div className="mt-3 text-center">
              {sure ? (
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <span>You’ll lose {age} {age === 1 ? "day" : "days"} of growth.</span>
                  <button className={quietBtn} onClick={() => update({ ...garden, plant: null })}>
                    Dig it up
                  </button>
                  <button className={quietBtn} onClick={() => setSure(false)}>
                    Keep it
                  </button>
                </div>
              ) : (
                <button className="px-3 py-2 text-white/80 underline underline-offset-4 hover:text-white" onClick={() => setSure(true)}>
                  Start again with another seed
                </button>
              )}
            </div>
          </>
        ))}
      {grown.length > 0 && (
        <div className="mt-6 border-t border-white/20 pt-5">
          <p className="font-semibold text-gold">
            Your garden: {grown.length} {grown.length === 1 ? "flower" : "flowers"}, {grown.reduce((n, g) => n + g.days, 0)} days of waiting
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {grown.map((g, i) => (
              <PlantArt key={i} share={1} color={seed(g.days).color} className="h-20" />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
