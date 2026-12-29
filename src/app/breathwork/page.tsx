"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useAppContext, type Tab } from "@/lib/store";
import { TopBar } from "@/components/studio/StudioShell";
import RhythmicBreathing from "@/components/RhythmicBreathing";
import BreathHold from "@/components/BreathHold";
import Progress from "@/components/Progress";
import Library from "@/components/Library";
import Tests from "@/components/Tests";
import SafetyModal from "@/components/SafetyModal";
import Today from "@/components/Today";
import Records from "@/components/Records";
import Trophies from "@/components/Trophies";
import Challenges from "@/components/Challenges";
import Journal from "@/components/Journal";
import Programs from "@/components/Programs";
import Learn from "@/components/Learn";
import SettingsPanel from "@/components/SettingsPanel";
import ProtocolBuilder from "@/components/ProtocolBuilder";

const GROUPS: { title: string; items: { id: Tab; label: string }[] }[] = [
  {
    title: "Practice",
    items: [
      { id: "today", label: "Today" },
      { id: "rhythmic", label: "Rhythm" },
      { id: "hold", label: "Breath holds" },
      { id: "library", label: "Exercises" },
      { id: "programs", label: "Programs" },
      { id: "builder", label: "Make your own" },
      { id: "tests", label: "Tests" },
    ],
  },
  {
    title: "Your record",
    items: [
      { id: "progress", label: "Progress" },
      { id: "records", label: "Bests" },
      { id: "challenges", label: "This week" },
      { id: "trophies", label: "Trophies" },
      { id: "journal", label: "Journal" },
    ],
  },
  {
    title: "More",
    items: [
      { id: "learn", label: "Learn" },
      { id: "settings", label: "Settings" },
    ],
  },
];

const LABELS = Object.fromEntries(
  GROUPS.flatMap((g) => g.items.map((i) => [i.id, i.label])),
) as Record<Tab, string>;

export default function BreathworkPage() {
  const { activeTab, setActiveTab, setSafetyModalOpen, trophyToast, dismissTrophyToast } =
    useAppContext();
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (tab: Tab) => {
    setActiveTab(tab);
    setMenuOpen(false);
    window.scrollTo({ top: 0 });
  };

  const menu = (
    <nav aria-label="Breathwork" className="grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-1">
      {GROUPS.map((group) => (
        <div key={group.title}>
          <p className="mb-1 px-3 text-sm font-semibold text-soft">{group.title}</p>
          {group.items.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              aria-current={activeTab === item.id ? "page" : undefined}
              className={`block w-full rounded-[10px] px-3 py-2 text-left font-medium ${
                activeTab === item.id ? "bg-iris text-white" : "text-ink hover:bg-sand"
              }`}
            >
              {item.label}
            </button>
          ))}
          {group.title === "More" && (
            <button
              onClick={() => {
                setMenuOpen(false);
                setSafetyModalOpen(true);
              }}
              className="block w-full rounded-[10px] px-3 py-2 text-left font-medium text-ink hover:bg-sand"
            >
              Safety
            </button>
          )}
        </div>
      ))}
    </nav>
  );

  return (
    <div className="lum min-h-screen bg-paper text-ink">
      <TopBar />
      <header className="bg-sand">
        <div className="mx-auto max-w-6xl px-4 py-5 lg:py-7">
          <h1 className="text-3xl leading-tight md:text-5xl">Breathwork</h1>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-5 lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-8 lg:py-8">
        <div className="lg:hidden">
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            className="flex w-full items-center justify-between rounded-[10px] border border-edge bg-white px-4 py-3 font-semibold"
          >
            {LABELS[activeTab]}
            <ChevronDown className={`h-5 w-5 ${menuOpen ? "rotate-180" : ""}`} />
          </button>
          {menuOpen && (
            <div className="mt-2 rounded-2xl border border-line bg-white p-3">{menu}</div>
          )}
        </div>
        <aside className="hidden lg:block">
          <div className="sticky top-6">{menu}</div>
        </aside>

        <main className="min-w-0 pb-10">
          {activeTab === "today" && <Today />}
          {activeTab === "rhythmic" && <RhythmicBreathing />}
          {activeTab === "hold" && <BreathHold />}
          {activeTab === "builder" && <ProtocolBuilder />}
          {activeTab === "library" && <Library />}
          {activeTab === "programs" && <Programs />}
          {activeTab === "tests" && <Tests />}
          {activeTab === "progress" && <Progress />}
          {activeTab === "records" && <Records />}
          {activeTab === "trophies" && <Trophies />}
          {activeTab === "challenges" && <Challenges />}
          {activeTab === "journal" && <Journal />}
          {activeTab === "learn" && <Learn />}
          {activeTab === "settings" && <SettingsPanel />}
        </main>
      </div>

      {trophyToast && (
        <button
          onClick={dismissTrophyToast}
          className="fixed bottom-6 right-6 z-[80] rounded-2xl bg-gold px-5 py-3 font-semibold text-ink shadow-lg"
        >
          New trophy: {trophyToast}
        </button>
      )}
      <SafetyModal />
    </div>
  );
}
