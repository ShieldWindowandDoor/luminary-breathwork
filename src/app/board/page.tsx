"use client";

import { useEffect, useMemo, useState } from "react";
import StudioShell from "@/components/studio/StudioShell";
import { gameLabel, loadBoard, type PostedScore } from "@/lib/house";
import { formatHold } from "@/lib/yoga/holds";

export default function BoardPage() {
  const [rows, setRows] = useState<PostedScore[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    loadBoard().then((r) => {
      setRows(r.rows);
      setError(r.error || "");
    });
  }, []);

  const games = useMemo(() => {
    const ids = [...new Set(rows.map((r) => r.game))];
    return ids.map((game) => {
      const list = rows.filter((r) => r.game === game);
      const lower = list[0]?.lower_is_better;
      list.sort((a, b) => (lower ? a.score - b.score : b.score - a.score));
      return { game, lower, list: list.slice(0, 12) };
    });
  }, [rows]);

  return (
    <StudioShell title="House board" hero="/house/lum-aether-house.jpg">
      <p className="mb-6 max-w-xl text-[#b7b0a6]">
        Honor scores. Anyone can fake a browser timer, so this is a roster of
        what people posted — not a prize list. Reaction times under 90 ms are
        thrown out.
      </p>
      {error && <p className="mb-4 text-sm text-[#eee9e1]">{error}</p>}
      {games.length === 0 && !error && (
        <p className="text-[#b7b0a6]">Nothing posted yet. Sign in on You, then post.</p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {games.map((g) => (
          <div key={g.game} className="rounded-2xl border border-[#524e48] bg-[#3a3733] p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b4aee0]">
              {gameLabel(g.game)} {g.lower ? "· lower better" : ""}
            </p>
            <ol className="mt-3 space-y-2">
              {g.list.map((row, i) => (
                <li key={row.user_id} className="flex justify-between text-sm">
                  <span>
                    {i + 1}. {row.display_name}
                  </span>
                  <span>
                    {row.game === "yoga-hold" ? formatHold(row.score) : `${row.score} ${row.unit}`}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </StudioShell>
  );
}