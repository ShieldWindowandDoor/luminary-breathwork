"use client";

import { useState } from "react";
import StudioShell from "@/components/studio/StudioShell";
import ComputerGame from "@/components/studio/ComputerGame";
import ChessDrills from "@/components/studio/ChessDrills";

export default function ChessPage() {
  const [room, setRoom] = useState<"play" | "train">("play");

  return (
    <StudioShell title="Blind chess">
      <div className="mb-6 flex gap-2">
        <button
          onClick={() => setRoom("play")}
          className={`rounded-full px-4 py-2 text-sm ${room === "play" ? "bg-indigo-500" : "border border-slate-700"}`}
        >
          Play computer
        </button>
        <button
          onClick={() => setRoom("train")}
          className={`rounded-full px-4 py-2 text-sm ${room === "train" ? "bg-indigo-500" : "border border-slate-700"}`}
        >
          Vision drills
        </button>
      </div>
      {room === "play" ? <ComputerGame /> : <ChessDrills />}
    </StudioShell>
  );
}
