"use client";

import { useEffect, useState } from "react";
import StudioShell from "@/components/studio/StudioShell";
import HowToPlay from "@/components/studio/HowToPlay";
import PathGates from "@/components/studio/PathGates";
import { grantXp } from "@/lib/xp";
import { dailyPracticeSource } from "@/lib/xp-catalog";
import { CONVERSATION_CHAPTERS } from "@/lib/conversation/chapters";
import {
  DECK_META,
  cardsInDeck,
  type SpeechDeckId,
} from "@/lib/conversation/cards";
import { addSpeechLog, loadSpeechLog, speechCount, type SpeechLog } from "@/lib/conversation/log";

export default function ConversationPage() {
  const [tab, setTab] = useState<"speak" | "chapters" | "log">("speak");

  return (
    <StudioShell title="Conversation" hero="/house/lum-hero-conversation.jpg">
      <p className="mb-4 max-w-xl text-[#b7b0a6]">
        Out loud, to an empty room or a person who agreed to hear you. Sixty
        seconds. No scoring of charm. Asking, selling, boundaries, listening,
        repair, silence, exit, praise.
      </p>
      <div className="mb-6 flex flex-wrap gap-2">
        {(
          [
            ["speak", "Speak"],
            ["chapters", "Chapters"],
            ["log", "Log"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`rounded-full px-4 py-2 text-sm ${tab === id ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"}`}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === "speak" ? (
        <Speak />
      ) : tab === "chapters" ? (
        <PathGates
          pathId="conversation"
          chapters={CONVERSATION_CHAPTERS}
          disclaimer="Speech practice, not therapy, not a close for harm, not a pickup course. If a talk is violent or illegal, leave it. The house will not help you run it."
        />
      ) : (
        <Log />
      )}
    </StudioShell>
  );
}

function Speak() {
  const [deck, setDeck] = useState<SpeechDeckId>("asking");
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(0);
  const [running, setRunning] = useState(false);

  const cards = cardsInDeck(deck);
  const card = cards[i % cards.length];

  const start = () => {
    setRunning(true);
    setLeft(60);
    const started = Date.now();
    const t = window.setInterval(() => {
      const remain = Math.max(0, 60 - Math.floor((Date.now() - started) / 1000));
      setLeft(remain);
      if (remain <= 0) {
        window.clearInterval(t);
        setRunning(false);
        addSpeechLog({
          t: new Date().toISOString(),
          deck,
          cardId: card.id,
          seconds: 60,
        });
        void grantXp(dailyPracticeSource("conversation"), 8);
      }
    }, 200);
  };

  return (
    <div>
      <HowToPlay
        steps={[
          "Pick a deck. Read the prompt and the hint.",
          "Press Speak. One minute. Do it as speech, not as notes.",
          "With a live person, they have to agree to the drill first.",
          "Then the next card. Charm is not scored.",
        ]}
      />
      <div className="mb-6 flex flex-wrap gap-2">
        {DECK_META.map((d) => (
          <button
            key={d.id}
            onClick={() => {
              setDeck(d.id);
              setI(0);
              setRunning(false);
            }}
            className={`rounded-full px-4 py-2 text-sm ${
              deck === d.id ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"
            }`}
          >
            {d.name}
          </button>
        ))}
      </div>
      <p className="mb-3 text-sm text-[#b7b0a6]">{DECK_META.find((d) => d.id === deck)?.line}</p>
      <div className="rounded-3xl border border-[#524e48] bg-[#3a3733] p-8">
        <p className="text-[10px] uppercase tracking-widest text-[#b4aee0]">
          {i % cards.length + 1} / {cards.length}
        </p>
        <p className="mt-2 text-2xl font-light leading-snug">{card.line}</p>
        <p className="mt-4 text-sm text-[#b7b0a6]">{card.hint}</p>
        <p className="mt-6 font-mono text-3xl">{running ? left : "1:00"}</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          disabled={running}
          onClick={start}
          className="rounded-full bg-[#8b85d1] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white disabled:opacity-40"
        >
          Speak
        </button>
        <button
          onClick={() => {
            setI((n) => n + 1);
            setRunning(false);
          }}
          className="rounded-full border border-[#524e48] px-5 py-2 text-sm"
        >
          Next card
        </button>
      </div>
    </div>
  );
}

function Log() {
  const [rows, setRows] = useState<SpeechLog[]>([]);

  useEffect(() => {
    setRows(loadSpeechLog());
  }, []);

  return (
    <div>
      <p className="mb-4 text-sm text-[#b7b0a6]">
        Minutes finished on this device: {rows.length}. Asking {speechCount(rows, "asking")} ·
        listening {speechCount(rows, "listening")} · boundaries {speechCount(rows, "boundaries")}.
      </p>
      <ul className="space-y-2">
        {rows.slice(0, 20).map((r, i) => (
          <li key={`${r.t}-${i}`} className="rounded-2xl border border-[#524e48] bg-[#3a3733] px-4 py-3 text-sm">
            <p className="text-[10px] uppercase tracking-widest text-[#b4aee0]">
              {r.t.slice(0, 10)} · {r.deck} · {r.seconds}s
            </p>
            <p className="mt-1 text-[#b7b0a6]">{r.cardId}</p>
          </li>
        ))}
      </ul>
      {rows.length === 0 && <p className="text-[#b7b0a6]">Finish a minute. It will show here.</p>}
    </div>
  );
}
