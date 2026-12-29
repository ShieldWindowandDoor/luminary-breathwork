export interface ProgramDay {
  day: number;
  title: string;
  minutes: number;
  exerciseId: string;
  note: string;
}

export interface ProgramDef {
  id: string;
  title: string;
  subtitle: string;
  days: number;
  color: string;
  focus: string;
  schedule: ProgramDay[];
}

export const PROGRAMS: ProgramDef[] = [
  {
    id: "calm-7",
    title: "7-Day Calm",
    subtitle: "A gentle first week",
    days: 7,
    color: "from-sky-500 to-indigo-600",
    focus: "Calm",
    schedule: [
      { day: 1, title: "The double breath", minutes: 5, exerciseId: "phys_sigh", note: "Do six double breaths, then sit still for 30 seconds." },
      { day: 2, title: "Even box", minutes: 6, exerciseId: "box_breathing", note: "Keep each side at 4 seconds." },
      { day: 3, title: "Longer exhale", minutes: 6, exerciseId: "calming_48", note: "If 8 is too long, breathe out for 6." },
      { day: 4, title: "Ocean", minutes: 6, exerciseId: "ujjayi", note: "Keep it quiet enough that only you can hear it." },
      { day: 5, title: "Hum", minutes: 5, exerciseId: "bhramari", note: "Pick one low note and stay on it." },
      { day: 6, title: "Even breaths", minutes: 8, exerciseId: "coherent_6", note: "Keep it smooth and easy." },
      { day: 7, title: "Long breath out", minutes: 8, exerciseId: "straw_exhale", note: "Finish with a minute of ordinary breathing." },
    ],
  },
  {
    id: "hold-14",
    title: "14-Day Hold Builder",
    subtitle: "Longer holds, a little at a time",
    days: 14,
    color: "from-indigo-500 to-violet-700",
    focus: "Endurance",
    schedule: Array.from({ length: 14 }, (_, i) => ({
      day: i + 1,
      title: i % 2 === 0 ? "Cadence + holds" : "Recovery cadence",
      minutes: 8 + (i % 3),
      exerciseId: i % 2 === 0 ? "tactical_reset" : "coherent_6",
      note:
        i % 2 === 0
          ? "After the cadence, do 3 comfortable holds in the Holds tab and stop while it still feels easy."
          : "Easy nasal breathing only. No max holds today.",
    })),
  },
  {
    id: "sleep-21",
    title: "21-Day Sleep",
    subtitle: "The same few minutes every night",
    days: 21,
    color: "from-purple-600 to-slate-900",
    focus: "Sleep",
    schedule: Array.from({ length: 21 }, (_, i) => {
      const ids = ["pre_sleep_wave", "sleep_478", "bhramari", "calming_48"];
      return {
        day: i + 1,
        title: `Night ${i + 1}`,
        minutes: 6 + (i % 4),
        exerciseId: ids[i % ids.length],
        note: "Do it in bed with the lights low. Stop as soon as you feel sleepy.",
      };
    }),
  },
  {
    id: "energy-5",
    title: "5-Day Charge",
    subtitle: "Five brighter mornings",
    days: 5,
    color: "from-orange-400 to-rose-600",
    focus: "Energy",
    schedule: [
      { day: 1, title: "Wake", minutes: 5, exerciseId: "morning_charge", note: "Sit by a window if you can." },
      { day: 2, title: "Power ratio", minutes: 5, exerciseId: "power_ratio", note: "Stay seated for this one." },
      { day: 3, title: "Cadence", minutes: 4, exerciseId: "cadence_run", note: "Then take it on a 5 minute walk, breathing through your nose." },
      { day: 4, title: "Tactical", minutes: 6, exerciseId: "tactical_reset", note: "Do it right before your hardest job of the day." },
      { day: 5, title: "Even box", minutes: 6, exerciseId: "box_breathing", note: "A steadier one to finish the week." },
    ],
  },
  {
    id: "focus-10",
    title: "10-Day Focus",
    subtitle: "Ten short sessions before work",
    days: 10,
    color: "from-cyan-400 to-indigo-700",
    focus: "Focus",
    schedule: Array.from({ length: 10 }, (_, i) => ({
      day: i + 1,
      title: `Session ${i + 1}`,
      minutes: 6,
      exerciseId: i % 3 === 0 ? "coherent_6" : i % 3 === 1 ? "box_breathing" : "resonance",
      note: "When you finish, start the job you have been putting off.",
    })),
  },
];

export function getProgram(id: string) {
  return PROGRAMS.find((p) => p.id === id);
}
