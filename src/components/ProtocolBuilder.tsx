"use client";

import { useState } from "react";
import { useAppContext } from "@/lib/store";
import { SettingSlider, ScreenTitle } from "./ui/controls";
import Stage from "./ui/Stage";
import GuidedPattern from "./exercises/GuidedPattern";
import type { ExerciseDef } from "@/lib/catalog";
import { Trash2 } from "lucide-react";

const shell: ExerciseDef = {
  id: "custom",
  title: "Your pattern",
  subtitle: "Your own timing",
  description: "Your timings.",
  cue: "If any count feels rushed, shorten it.",
  color: "from-indigo-500 to-purple-700",
  level: "Intermediate",
  goals: ["focus"],
  pattern: {
    inhale: 4,
    topHold: 4,
    exhale: 4,
    bottomHold: 4,
    defaultBreaths: 16,
    defaultMinutes: 5,
  },
};

export default function ProtocolBuilder() {
  const { customProtocols, addCustomProtocol, removeCustomProtocol } = useAppContext();
  const [name, setName] = useState("My pattern");
  const [inhale, setInhale] = useState(4);
  const [topHold, setTopHold] = useState(4);
  const [exhale, setExhale] = useState(6);
  const [bottomHold, setBottomHold] = useState(0);
  const [playing, setPlaying] = useState<string | "draft" | null>(null);

  if (playing) {
    const proto =
      playing === "draft"
        ? { name, inhale, topHold, exhale, bottomHold }
        : customProtocols.find((p) => p.id === playing);
    if (proto) {
      return (
        <Stage tall>
        <GuidedPattern
          exercise={{ ...shell, title: proto.name, pattern: { ...shell.pattern!, ...proto, defaultBreaths: 20, defaultMinutes: 5 } }}
          protocolOverride={proto}
          onBack={() => setPlaying(null)}
        />
        </Stage>
      );
    }
  }

  return (
    <div>
      <ScreenTitle title="Make your own">Set the four counts, give it a name and save it.</ScreenTitle>

      <div className="grid md:grid-cols-2 gap-6 pb-20">
        <div className="p-6 rounded-3xl bg-white border border-line space-y-5">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-edge bg-white rounded-xl px-4 py-3 outline-none"
          />
          <SettingSlider label="Breathe in (seconds)" value={inhale} min={1} max={20} step={0.5} onChange={setInhale} />
          <SettingSlider label="Hold full" value={topHold} min={0} max={20} step={0.5} onChange={setTopHold} />
          <SettingSlider label="Breathe out" value={exhale} min={1} max={20} step={0.5} onChange={setExhale} />
          <SettingSlider label="Hold empty" value={bottomHold} min={0} max={20} step={0.5} onChange={setBottomHold} />
          <div className="flex gap-3 pt-2">
            <button
              onClick={() =>
                addCustomProtocol({ name, inhale, topHold, exhale, bottomHold })
              }
              className="flex-1 py-3 rounded-[10px] bg-sand font-bold"
            >
              Save
            </button>
            <button
              onClick={() => setPlaying("draft")}
              className="flex-1 py-3 rounded-[10px] bg-iris font-bold text-white"
            >
              Try it
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-bold text-soft">Saved</h3>
          {customProtocols.length === 0 && (
            <p className="text-soft text-sm">Nothing saved yet.</p>
          )}
          {customProtocols.map((p) => (
            <div
              key={p.id}
              className="p-4 rounded-2xl bg-white border border-line flex items-center justify-between gap-3"
            >
              <div>
                <p className="font-medium">{p.name}</p>
                <p className="text-sm text-soft">
                  {p.inhale}-{p.topHold}-{p.exhale}-{p.bottomHold}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setPlaying(p.id)}
                  className="px-4 py-2 rounded-[10px] bg-iris text-sm font-bold text-white"
                >
                  Run
                </button>
                <button
                  onClick={() => removeCustomProtocol(p.id)}
                  className="p-2 rounded-full bg-sand"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
