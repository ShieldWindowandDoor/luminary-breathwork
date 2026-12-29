export type Goal =
  | "calm"
  | "sleep"
  | "energy"
  | "focus"
  | "recovery"
  | "endurance"
  | "voice";

export type Level = "Beginner" | "Intermediate" | "Advanced";

export type Phase = "inhale" | "topHold" | "exhale" | "bottomHold";

export type DedicatedId =
  | "alternate_nostril"
  | "box_breathing"
  | "sleep_478"
  | "calming_48"
  | "resonance"
  | "breath_of_fire"
  | "wim_hof"
  | "fibonacci";

export interface PatternConfig {
  inhale: number;
  topHold: number;
  exhale: number;
  bottomHold: number;
  phaseLabels?: Partial<Record<Phase, string>>;
  lockTimings?: boolean;
  defaultBreaths: number;
  defaultMinutes: number;
}

export interface ExerciseDef {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  cue: string;
  color: string;
  level: Level;
  goals: Goal[];
  dedicated?: boolean;
  pattern?: PatternConfig;
}

export const EXERCISE_CATALOG: ExerciseDef[] = [
  {
    id: "alternate_nostril",
    title: "Alternate Nostril",
    subtitle: "Nadi Shodhana",
    description: "Breathe in one side of the nose and out the other, then swap. The finger work gives a busy mind something to do, and the pace is slow enough to settle you.",
    cue: "Close the right nostril with your thumb and the left with your ring finger. Press lightly.",
    color: "from-blue-500 to-indigo-600",
    level: "Beginner",
    goals: ["calm", "focus"],
    dedicated: true,
  },
  {
    id: "box_breathing",
    title: "Box Breathing",
    subtitle: "Sama Vritti",
    description: "In, hold, out, hold, all the same length. Good before a hard conversation, an exam or anything that makes you nervous.",
    cue: "Keep all four sides equal. If the last side feels tight, make the whole box smaller.",
    color: "from-emerald-400 to-teal-500",
    level: "Beginner",
    goals: ["calm", "focus"],
    dedicated: true,
  },
  {
    id: "sleep_478",
    title: "4-7-8 Breathing",
    subtitle: "For falling asleep",
    description: "In for 4, hold for 7, out for 8. The long breath out does most of the work. Four rounds is plenty at first.",
    cue: "Let the breath out make a soft whoosh through your mouth.",
    color: "from-purple-500 to-indigo-800",
    level: "Beginner",
    goals: ["sleep", "calm"],
    dedicated: true,
  },
  {
    id: "calming_48",
    title: "4-8 Breathing",
    subtitle: "Long breath out",
    description: "In for 4, out for 8, with no holds. Your heart slows a little on every breath out, so this gives it twice as long to do that.",
    cue: "If 8 is a stretch, use 3 in and 6 out. Take smaller breaths before you take faster ones.",
    color: "from-teal-400 to-cyan-600",
    level: "Beginner",
    goals: ["calm", "recovery"],
    dedicated: true,
  },
  {
    id: "resonance",
    title: "Resonance Frequency",
    subtitle: "About 5.5 breaths a minute",
    description: "The pace where your heart rate and blood pressure rise and fall together. Used in heart rate biofeedback training.",
    cue: "Breathe low into your belly and keep it smooth, with no gap at the top or bottom.",
    color: "from-pink-500 to-rose-600",
    level: "Intermediate",
    goals: ["focus", "recovery"],
    dedicated: true,
  },
  {
    id: "breath_of_fire",
    title: "Breath of Fire",
    subtitle: "Kapalabhati",
    description: "Short, sharp breaths out through the nose, one after another. The breath in happens by itself. It warms you up and wakes you up.",
    cue: "Sit down for this one. The push comes from your belly. Stop if you feel dizzy.",
    color: "from-orange-500 to-red-600",
    level: "Advanced",
    goals: ["energy"],
    dedicated: true,
  },
  {
    id: "wim_hof",
    title: "Tummo Breathing",
    subtitle: "Rounds and holds",
    description: "Thirty or so deep breaths, then a hold with empty lungs, then one full breath held for 15 seconds. Named after a Tibetan practice for making body heat.",
    cue: "Lie down or sit against something. The deep breathing can make you faint, so stay away from water.",
    color: "from-yellow-400 to-orange-500",
    level: "Advanced",
    goals: ["energy", "endurance"],
    dedicated: true,
  },
  {
    id: "fibonacci",
    title: "Fibonacci Rhythm",
    subtitle: "Counts that grow",
    description: "Breaths that grow along the Fibonacci sequence: 2 in and 1 out, then 3 and 2, 5 and 3, 8 and 5, and back down again.",
    cue: "Skip the longest counts if they feel like a strain.",
    color: "from-amber-400 to-amber-700",
    level: "Intermediate",
    goals: ["focus", "calm"],
    dedicated: true,
  },
  {
    id: "phys_sigh",
    title: "Physiological Sigh",
    subtitle: "Two breaths in, one out",
    description: "A full breath in, a second small sip on top, then a long breath out. The quickest one here for taking the edge off.",
    cue: "Both breaths in go through the nose. Let the breath out fall through your mouth.",
    color: "from-sky-400 to-indigo-500",
    level: "Beginner",
    goals: ["calm", "recovery"],
    pattern: {
      inhale: 2,
      topHold: 1,
      exhale: 6,
      bottomHold: 0,
      phaseLabels: { inhale: "Inhale", topHold: "Sip", exhale: "Long exhale" },
      defaultBreaths: 6,
      defaultMinutes: 2,
    },
  },
  {
    id: "triangle",
    title: "Triangle Breathing",
    subtitle: "In, hold, out",
    description: "Box breathing without the empty hold. A good first step if holding with empty lungs makes you tense.",
    cue: "Keep your jaw loose while you hold.",
    color: "from-violet-400 to-fuchsia-600",
    level: "Beginner",
    goals: ["focus", "calm"],
    pattern: {
      inhale: 4,
      topHold: 4,
      exhale: 4,
      bottomHold: 0,
      defaultBreaths: 20,
      defaultMinutes: 5,
    },
  },
  {
    id: "coherent_6",
    title: "Coherent 6",
    subtitle: "6 breaths a minute",
    description: "Five seconds in and five seconds out. The simplest pattern to do every day.",
    cue: "Make the turn from in to out as smooth as you can.",
    color: "from-cyan-400 to-blue-600",
    level: "Beginner",
    goals: ["focus", "recovery"],
    pattern: {
      inhale: 5,
      topHold: 0,
      exhale: 5,
      bottomHold: 0,
      lockTimings: true,
      defaultBreaths: 36,
      defaultMinutes: 6,
    },
  },
  {
    id: "tactical_reset",
    title: "Tactical Reset",
    subtitle: "4-4-6-2",
    description: "A box with a longer breath out and a short pause at the end. Useful between two demanding things.",
    cue: "Sit up tall and let your eyes rest on one spot.",
    color: "from-slate-400 to-indigo-700",
    level: "Intermediate",
    goals: ["focus", "energy"],
    pattern: {
      inhale: 4,
      topHold: 4,
      exhale: 6,
      bottomHold: 2,
      defaultBreaths: 16,
      defaultMinutes: 5,
    },
  },
  {
    id: "straw_exhale",
    title: "Straw Exhale",
    subtitle: "Slow breath out through pursed lips",
    description: "Breathing out through a small gap slows the air down for you. An easy way to get used to a longer breath out.",
    cue: "Purse your lips as if you were cooling soup. Drop your shoulders.",
    color: "from-lime-400 to-emerald-700",
    level: "Beginner",
    goals: ["calm", "endurance", "voice"],
    pattern: {
      inhale: 4,
      topHold: 0,
      exhale: 8,
      bottomHold: 1,
      phaseLabels: { exhale: "Straw exhale", bottomHold: "Soft pause" },
      defaultBreaths: 16,
      defaultMinutes: 5,
    },
  },
  {
    id: "ujjayi",
    title: "Ocean Breath",
    subtitle: "Ujjayi",
    description: "Narrow the back of your throat a little so each breath sounds like the sea. The sound tells you straight away when you rush.",
    cue: "Whisper a long “hhh”, then close your mouth and keep the same shape.",
    color: "from-indigo-400 to-cyan-700",
    level: "Intermediate",
    goals: ["focus", "voice", "calm"],
    pattern: {
      inhale: 4,
      topHold: 1,
      exhale: 6,
      bottomHold: 0,
      phaseLabels: { inhale: "Ocean in", exhale: "Ocean out" },
      defaultBreaths: 20,
      defaultMinutes: 6,
    },
  },
  {
    id: "bhramari",
    title: "Humming Bee",
    subtitle: "Bhramari",
    description: "Breathe in quietly, then hum all the way out. The hum makes the breath out longer and fills your head with one steady sound.",
    cue: "Keep your lips closed and teeth slightly apart. Find a low note that buzzes in your nose.",
    color: "from-amber-300 to-rose-500",
    level: "Beginner",
    goals: ["calm", "sleep", "voice"],
    pattern: {
      inhale: 4,
      topHold: 0,
      exhale: 8,
      bottomHold: 0,
      phaseLabels: { exhale: "Hum" },
      defaultBreaths: 12,
      defaultMinutes: 4,
    },
  },
  {
    id: "sitali",
    title: "Cooling Breath",
    subtitle: "Sitali",
    description: "Breathe in over a curled tongue and out through your nose. The air feels cool on the way in, which is pleasant on a hot day.",
    cue: "If your tongue will not curl, breathe in through slightly parted teeth.",
    color: "from-teal-300 to-sky-600",
    level: "Beginner",
    goals: ["recovery", "calm"],
    pattern: {
      inhale: 4,
      topHold: 0,
      exhale: 6,
      bottomHold: 0,
      phaseLabels: { inhale: "Cool in", exhale: "Nose out" },
      defaultBreaths: 16,
      defaultMinutes: 4,
    },
  },
  {
    id: "power_ratio",
    title: "Power Ratio",
    subtitle: "3 in, 6 out",
    description: "A brisk breath in and a breath out twice as long. Wakes you up without making you light-headed.",
    cue: "Let the breath in be quick and light. Take your time letting it go.",
    color: "from-orange-400 to-red-500",
    level: "Intermediate",
    goals: ["energy", "focus"],
    pattern: {
      inhale: 3,
      topHold: 0,
      exhale: 6,
      bottomHold: 0,
      defaultBreaths: 24,
      defaultMinutes: 5,
    },
  },
  {
    id: "morning_charge",
    title: "Morning Charge",
    subtitle: "For waking up",
    description: "Even breaths with a short hold at the top. A steady way to start the day.",
    cue: "Do it by a window if you can.",
    color: "from-yellow-300 to-orange-500",
    level: "Beginner",
    goals: ["energy", "focus"],
    pattern: {
      inhale: 4,
      topHold: 2,
      exhale: 4,
      bottomHold: 0,
      defaultBreaths: 20,
      defaultMinutes: 5,
    },
  },
  {
    id: "pre_sleep_wave",
    title: "Pre-Sleep Wave",
    subtitle: "For winding down",
    description: "A long breath out and a small pause before the next one. Do it in bed.",
    cue: "Turn the lights down and let your jaw hang loose. If you start yawning, stop and go to sleep.",
    color: "from-indigo-700 to-slate-900",
    level: "Beginner",
    goals: ["sleep", "calm"],
    pattern: {
      inhale: 3,
      topHold: 0,
      exhale: 7,
      bottomHold: 2,
      defaultBreaths: 15,
      defaultMinutes: 8,
    },
  },
  {
    id: "voice_warm",
    title: "Voice Warm-Up",
    subtitle: "For singers and speakers",
    description: "Long, steady breaths out with a relaxed throat. Good before a talk, a gig or a long phone call.",
    cue: "Hold as if you were about to say “ahh”. If you hear a click, your throat was closed.",
    color: "from-fuchsia-400 to-purple-700",
    level: "Beginner",
    goals: ["voice", "calm"],
    pattern: {
      inhale: 4,
      topHold: 4,
      exhale: 8,
      bottomHold: 0,
      phaseLabels: { topHold: "Open hold" },
      defaultBreaths: 12,
      defaultMinutes: 5,
    },
  },
  {
    id: "cadence_run",
    title: "Cadence Breath",
    subtitle: "2 in, 2 out",
    description: "Short even breaths to match your steps on a walk or an easy run.",
    cue: "Learn it sitting still, then take it outside. Two steps in, two steps out.",
    color: "from-emerald-300 to-lime-600",
    level: "Intermediate",
    goals: ["endurance", "energy"],
    pattern: {
      inhale: 2,
      topHold: 0,
      exhale: 2,
      bottomHold: 0,
      lockTimings: true,
      defaultBreaths: 60,
      defaultMinutes: 4,
    },
  },
  {
    id: "extended_box",
    title: "Extended Box",
    subtitle: "6-6-6-6",
    description: "A slower box for when the 4-second one has become easy.",
    cue: "Drop back to 5 or 4 if you find yourself gulping the breath in.",
    color: "from-emerald-500 to-cyan-800",
    level: "Advanced",
    goals: ["endurance", "focus"],
    pattern: {
      inhale: 6,
      topHold: 6,
      exhale: 6,
      bottomHold: 6,
      defaultBreaths: 8,
      defaultMinutes: 8,
    },
  },
];

export const GOALS: { id: Goal; label: string }[] = [
  { id: "calm", label: "Calm" },
  { id: "sleep", label: "Sleep" },
  { id: "energy", label: "Energy" },
  { id: "focus", label: "Focus" },
  { id: "recovery", label: "Recovery" },
  { id: "endurance", label: "Endurance" },
  { id: "voice", label: "Voice" },
];

export function getExercise(id: string) {
  return EXERCISE_CATALOG.find((e) => e.id === id);
}
