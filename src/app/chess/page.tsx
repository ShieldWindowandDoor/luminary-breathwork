"use client";

import { useState } from "react";
import StudioShell from "@/components/studio/StudioShell";
import ComputerGame from "@/components/studio/ComputerGame";
import HumanGame from "@/components/studio/HumanGame";
import ChessDrills from "@/components/studio/ChessDrills";

export default function ChessPage() {
  const [room, setRoom] = useState<"human" | "cpu" | "train">("human");

  return (
    <StudioShell title="Chess" hero="/house/lum-aether-chess.jpg">
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setRoom("human")}
          className={`rounded-full px-4 py-2 text-sm ${room === "human" ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"}`}
        >
          Play a person
        </button>
        <button
          onClick={() => setRoom("cpu")}
          className={`rounded-full px-4 py-2 text-sm ${room === "cpu" ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"}`}
        >
          Play computer
        </button>
        <button
          onClick={() => setRoom("train")}
          className={`rounded-full px-4 py-2 text-sm ${room === "train" ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"}`}
        >
          Vision drills
        </button>
      </div>
      {room === "human" ? <HumanGame /> : room === "cpu" ? <ComputerGame /> : <ChessDrills />}
    </StudioShell>
  );
}
