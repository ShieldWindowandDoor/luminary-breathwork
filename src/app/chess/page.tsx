"use client";

import { useState } from "react";
import StudioShell from "@/components/studio/StudioShell";
import ComputerGame from "@/components/studio/ComputerGame";
import HumanGame from "@/components/studio/HumanGame";
import ChessDrills from "@/components/studio/ChessDrills";

export default function ChessPage() {
  const [room, setRoom] = useState<"train" | "cpu" | "human">("train");

  return (
    <StudioShell title="Chess" hero="/house/lum-hero-chess.jpg">
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setRoom("train")}
          className={`rounded-[10px] px-4 py-2 text-sm ${room === "train" ? "bg-iris text-white" : "border border-edge bg-white"}`}
        >
          Learn blindfold chess
        </button>
        <button
          onClick={() => setRoom("cpu")}
          className={`rounded-[10px] px-4 py-2 text-sm ${room === "cpu" ? "bg-iris text-white" : "border border-edge bg-white"}`}
        >
          Play computer
        </button>
        <button
          onClick={() => setRoom("human")}
          className={`rounded-[10px] px-4 py-2 text-sm ${room === "human" ? "bg-iris text-white" : "border border-edge bg-white"}`}
        >
          Play a person
        </button>
      </div>
      {room === "train" ? <ChessDrills /> : room === "cpu" ? <ComputerGame /> : <HumanGame />}
    </StudioShell>
  );
}
