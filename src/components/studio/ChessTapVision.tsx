"use client";

import { useMemo, useState } from "react";
import { Chessboard } from "react-chessboard";
import { BOARD_THEMES, loadTheme } from "@/lib/chess/themes";

const EMPTY = "8/8/8/8/8/8/8/8 w - - 0 1";

export default function ChessTapVision({
  origin,
  want,
  prompt,
  onDone,
}: {
  origin: string;
  want: string[];
  prompt: string;
  onDone: (ok: boolean, want: string[]) => void;
}) {
  const theme = BOARD_THEMES.find((t) => t.id === loadTheme()) ?? BOARD_THEMES[0];
  const [picked, setPicked] = useState<string[]>([]);

  const styles = useMemo(() => {
    const out: Record<string, { backgroundColor?: string; boxShadow?: string }> = {
      [origin]: { boxShadow: "inset 0 0 0 3px #fbbf24" },
    };
    for (const sq of picked) {
      out[sq] = {
        ...out[sq],
        backgroundColor: "rgba(139,133,209,.45)",
      };
    }
    return out;
  }, [origin, picked]);

  const toggle = ({ square }: { square: string }) => {
    if (square === origin) return;
    setPicked((list) =>
      list.includes(square) ? list.filter((s) => s !== square) : [...list, square]
    );
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(280px,420px)_1fr]">
      <div className="w-full max-w-[420px]">
        <Chessboard
          options={{
            id: `lum-tap-${origin}`,
            position: EMPTY,
            allowDragging: false,
            onSquareClick: toggle,
            squareStyles: styles,
            darkSquareStyle: { backgroundColor: theme.dark },
            lightSquareStyle: { backgroundColor: theme.light },
            boardStyle: {
              width: "100%",
              height: "auto",
              aspectRatio: "1 / 1",
              rowGap: 0,
              columnGap: 0,
              alignContent: "stretch",
              borderRadius: 12,
              overflow: "hidden",
            },
          }}
        />
      </div>
      <div className="space-y-4">
        <p className="text-3xl font-light tracking-widest">{origin}</p>
        <p className="text-[#b7b0a6]">{prompt}</p>
        <p className="font-mono text-sm text-[#eee9e1]">{picked.join(" ") || "Tap squares."}</p>
        <button
          onClick={() => {
            const got = [...picked].sort();
            const need = [...want].sort();
            const ok = got.length === need.length && got.every((s, i) => s === need[i]);
            onDone(ok, need);
            setPicked([]);
          }}
          className="rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white"
        >
          Check
        </button>
      </div>
    </div>
  );
}
