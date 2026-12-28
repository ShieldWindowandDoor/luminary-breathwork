"use client";

import { useState } from "react";
import StudioShell from "@/components/studio/StudioShell";
import HowToPlay from "@/components/studio/HowToPlay";
import { grantXp } from "@/lib/xp";
import { dailyPracticeSource } from "@/lib/xp-catalog";

const DECKS: Record<string, string[]> = {
  asking: [
    "Ask for twenty minutes of someone’s time this week, for a specific reason.",
    "Ask a friend to tell you the last time you were hard to deal with.",
    "Ask for a price in writing. Do not fill the silence after you ask.",
    "Ask to reschedule something you already agreed to, without a speech.",
    "Ask for the real deadline, not the polite one.",
  ],
  selling: [
    "Name the thing. Name who it is for. Stop. Do not add a second pitch.",
    "A person says “I’ll think about it.” Answer in one sentence, then wait.",
    "Describe the cost of not doing the thing, without threatening them.",
    "Offer a small next step, not the whole deal.",
    "A person says it is too expensive. Repeat the price. Do not apologize for it.",
  ],
  boundaries: [
    "Say no to a plan you do not want, and offer nothing else.",
    "Someone talks over you. Take the floor back in one line.",
    "A relative asks for money. You will not give it. Say so.",
    "End a conversation that has gone past useful. Leave the room in words.",
    "Someone wants a yes tonight. You need a night. Say that.",
  ],
  listening: [
    "Repeat back the last thing they said, in their words, then stop.",
    "Ask one question that is not a trap. Wait through the pause.",
    "They are angry. Name the anger without defending yourself yet.",
    "Close by saying what you heard, not what you will do.",
  ],
};

type Deck = keyof typeof DECKS;

export default function ConversationPage() {
  const [deck, setDeck] = useState<Deck>("asking");
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(0);
  const [running, setRunning] = useState(false);

  const line = DECKS[deck][i % DECKS[deck].length];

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
        void grantXp(dailyPracticeSource("conversation"), 8);
      }
    }, 200);
  };

  return (
    <StudioShell title="Conversation" hero="/house/lum-aether-talk.jpg">
      <p className="mb-4 max-w-xl text-[#b7b0a6]">
        Out loud, to an empty room or a person you trust. Sixty seconds. No scoring of charm.
      </p>
      <HowToPlay
        steps={[
          "Pick a deck: asking, selling, boundaries, or listening.",
          "Read the prompt. Press Speak. You have one minute.",
          "Do it as speech, not as notes. Then take the next card.",
        ]}
      />
      <div className="mb-6 flex flex-wrap gap-2">
        {(Object.keys(DECKS) as Deck[]).map((id) => (
          <button
            key={id}
            onClick={() => {
              setDeck(id);
              setI(0);
              setRunning(false);
            }}
            className={`rounded-full px-4 py-2 text-sm capitalize ${
              deck === id ? "bg-[#8b85d1] text-white" : "border border-[#524e48]"
            }`}
          >
            {id}
          </button>
        ))}
      </div>
      <div className="rounded-3xl border border-[#524e48] bg-[#3a3733] p-8">
        <p className="text-2xl font-light leading-snug">{line}</p>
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
    </StudioShell>
  );
}
