"use client";

import { useAppContext } from "@/lib/store";
import { RARITY_STYLES, TROPHIES } from "@/lib/trophies";
import { Trophy } from "lucide-react";

const CATS = ["practice", "holds", "tests", "streaks", "explorer", "mastery"] as const;

export default function Trophies() {
  const { unlockedTrophies } = useAppContext();
  const unlocked = TROPHIES.filter((t) => unlockedTrophies[t.id]).length;

  return (
    <div>
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="text-3xl font-medium">Trophies</h2>
          <p className="text-body mt-2">
            {unlocked} / {TROPHIES.length} unlocked
          </p>
        </div>
        <Trophy className="w-8 h-8 text-rust" />
      </div>

      {CATS.map((cat) => (
        <section key={cat} className="mb-8">
          <h3 className="text-sm font-bold text-soft mb-3 capitalize">{cat}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TROPHIES.filter((t) => t.category === cat).map((t) => {
              const date = unlockedTrophies[t.id];
              return (
                <div
                  key={t.id}
                  className={`p-4 rounded-2xl border ${date ? "bg-white border-line" : "bg-paper border-line text-soft"}`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl bg-gradient-to-br ${RARITY_STYLES[t.rarity]} flex items-center justify-center`}
                    >
                      <Trophy className="w-5 h-5 text-ink" />
                    </div>
                    <div>
                      <p className="font-medium">{t.title}</p>
                      <p className="text-sm text-soft">{t.description}</p>
                      <p className="text-sm text-soft mt-1">
                        {t.rarity}
                        {date ? ` · ${new Date(date).toLocaleDateString()}` : " · locked"}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
