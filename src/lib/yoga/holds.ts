export const YOGA_POSES = [
  { id: "mountain", name: "Mountain", sanskrit: "Tadasana", cue: "Feet under hips. Crown lifted. Soft jaw." },
  { id: "fold", name: "Forward fold", sanskrit: "Uttanasana", cue: "Hinge at the hips. Knees soft. Head hangs." },
  { id: "dog", name: "Down dog", sanskrit: "Adho Mukha Svanasana", cue: "Hands root. Hips high. Pedal the heels if you need to." },
  { id: "warrior", name: "Warrior II", sanskrit: "Virabhadrasana II", cue: "Front knee over ankle. Gaze over the front hand." },
  { id: "tree", name: "Tree", sanskrit: "Vrksasana", cue: "Stand on one foot. Place the other foot on your calf or thigh, clear of the knee." },
  { id: "chair", name: "Chair", sanskrit: "Utkatasana", cue: "Sit into empty air. Weight in the heels. Chest open." },
  { id: "plank", name: "Plank", sanskrit: "Phalakasana", cue: "Body one line. Knees down is still plank." },
  { id: "boat", name: "Boat", sanskrit: "Navasana", cue: "Balance on the sit bones. Spine long. Knees bent is fine." },
  { id: "bridge", name: "Bridge", sanskrit: "Setu Bandhasana", cue: "Feet under knees. Lift the hips. Soft throat." },
  { id: "happy-baby", name: "Happy baby", sanskrit: "Ananda Balasana", cue: "On the back. Grab the outer feet or big toes. Knees toward the armpits. Tailbone heavy." },
  { id: "child", name: "Child", sanskrit: "Balasana", cue: "Hips toward heels. Arms forward or by the sides. Forehead rests." },
  { id: "legs-up", name: "Legs up the wall", sanskrit: "Viparita Karani", cue: "Hips near a wall. Legs rest up. Soft belly." },
  { id: "bound-angle", name: "Bound angle", sanskrit: "Baddha Konasana", cue: "Soles together. Knees open. Sit tall or fold forward." },
  { id: "pigeon", name: "Pigeon", sanskrit: "Eka Pada Rajakapotasana", cue: "Front shin across. Back leg long. Pad the hip if it floats." },
  { id: "triangle", name: "Triangle", sanskrit: "Trikonasana", cue: "Front leg straight. Hand to shin, block, or floor. Open the chest." },
  { id: "wide-fold", name: "Wide-legged fold", sanskrit: "Prasarita Padottanasana", cue: "Feet wide. Hinge. Crown heavy. Soft knees." },
  { id: "twist", name: "Reclined twist", sanskrit: "Jathara Parivartanasana", cue: "On the back. Knees to one side. Both shoulders stay heavy." },
  { id: "sphinx", name: "Sphinx", sanskrit: "Salamba Bhujangasana", cue: "Forearms on the floor. Chest forward. Soft glutes." },
] as const;

export type YogaPoseId = (typeof YOGA_POSES)[number]["id"];

export type YogaGroup = {
  id: string;
  kind: "purpose" | "muscle";
  name: string;
  line: string;
  poses: YogaPoseId[];
};

export const YOGA_GROUPS: YogaGroup[] = [
  {
    id: "stress",
    kind: "purpose",
    name: "Stress relief",
    line: "Shapes that ask the nervous system to land.",
    poses: ["child", "legs-up", "happy-baby", "bound-angle", "fold", "twist", "mountain"],
  },
  {
    id: "restore",
    kind: "purpose",
    name: "Restore",
    line: "Floor work. Soft effort.",
    poses: ["child", "legs-up", "happy-baby", "twist", "bound-angle", "sphinx"],
  },
  {
    id: "strength",
    kind: "purpose",
    name: "Strength",
    line: "Holds that ask muscle to stay.",
    poses: ["plank", "chair", "warrior", "boat", "dog"],
  },
  {
    id: "balance",
    kind: "purpose",
    name: "Balance",
    line: "One place to stand. One place to look.",
    poses: ["tree", "warrior", "mountain", "chair"],
  },
  {
    id: "hamstrings",
    kind: "muscle",
    name: "Hamstrings",
    line: "Back of the legs.",
    poses: ["fold", "dog", "happy-baby", "triangle", "wide-fold", "legs-up"],
  },
  {
    id: "hips",
    kind: "muscle",
    name: "Hips",
    line: "Open or sit into the hip.",
    poses: ["pigeon", "bound-angle", "happy-baby", "warrior", "child", "chair"],
  },
  {
    id: "core",
    kind: "muscle",
    name: "Core",
    line: "Front body that holds you up.",
    poses: ["boat", "plank", "chair"],
  },
  {
    id: "legs",
    kind: "muscle",
    name: "Legs and quads",
    line: "Standing work.",
    poses: ["chair", "warrior", "mountain", "tree"],
  },
  {
    id: "shoulders",
    kind: "muscle",
    name: "Shoulders and arms",
    line: "Weight in the hands.",
    poses: ["dog", "plank", "sphinx"],
  },
  {
    id: "spine",
    kind: "muscle",
    name: "Back and spine",
    line: "Bend, lift, or twist the back body.",
    poses: ["bridge", "dog", "twist", "sphinx", "child"],
  },
];

export function posesInGroup(groupId: string | "all") {
  if (groupId === "all") return [...YOGA_POSES];
  const g = YOGA_GROUPS.find((x) => x.id === groupId);
  if (!g) return [...YOGA_POSES];
  return YOGA_POSES.filter((p) => g.poses.includes(p.id));
}

export type YogaHolds = Record<string, number>;

const KEY = "lum-yoga-holds-v1";
const BADGE_KEY = "lum-yoga-badges-v1";

export function poseLabel(pose: { name: string; sanskrit: string }) {
  return `${pose.name} · ${pose.sanskrit}`;
}

export function formatHold(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  if (h) return `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  return `${m}:${String(r).padStart(2, "0")}`;
}

export function loadYogaHolds(): YogaHolds {
  if (typeof window === "undefined") return {};
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || "{}") as YogaHolds;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function saveYogaHolds(holds: YogaHolds) {
  localStorage.setItem(KEY, JSON.stringify(holds));
}

export function longestHold(holds: YogaHolds) {
  return Math.max(0, ...Object.values(holds).map((n) => Number(n) || 0));
}

export function recordHold(poseId: string, seconds: number) {
  const holds = loadYogaHolds();
  const prev = Number(holds[poseId] || 0);
  const next = Math.floor(seconds);
  const isBest = next > prev;
  if (isBest) {
    holds[poseId] = next;
    saveYogaHolds(holds);
  }
  return { holds, prev, next, isBest };
}

export const HOLD_MARKS = [
  30,
  60,
  90,
  120,
  180,
  300,
  20 * 60,
  30 * 60,
  40 * 60,
  50 * 60,
  60 * 60,
] as const;

export type YogaBadge = {
  id: string;
  name: string;
  line: string;
  xp: number;
  earned: (holds: YogaHolds) => boolean;
};

export const YOGA_BADGES: YogaBadge[] = [
  {
    id: "first",
    name: "Still spark",
    line: "Record any hold of five seconds.",
    xp: 15,
    earned: (h) => Object.values(h).some((n) => n >= 5),
  },
  {
    id: "half",
    name: "Half minute",
    line: "Hold any shape for 30 seconds.",
    xp: 20,
    earned: (h) => longestHold(h) >= 30,
  },
  {
    id: "minute",
    name: "A minute",
    line: "Hold any shape for 60 seconds.",
    xp: 25,
    earned: (h) => longestHold(h) >= 60,
  },
  {
    id: "two",
    name: "Two minutes",
    line: "Hold any shape for two minutes.",
    xp: 30,
    earned: (h) => longestHold(h) >= 120,
  },
  {
    id: "five",
    name: "Five minutes",
    line: "Hold any shape for five minutes.",
    xp: 40,
    earned: (h) => longestHold(h) >= 300,
  },
  {
    id: "twenty",
    name: "Twenty minutes",
    line: "Hold any shape for twenty minutes.",
    xp: 45,
    earned: (h) => longestHold(h) >= 20 * 60,
  },
  {
    id: "half-hour",
    name: "Thirty minutes",
    line: "Hold any shape for thirty minutes.",
    xp: 50,
    earned: (h) => longestHold(h) >= 30 * 60,
  },
  {
    id: "forty",
    name: "Forty minutes",
    line: "Hold any shape for forty minutes.",
    xp: 55,
    earned: (h) => longestHold(h) >= 40 * 60,
  },
  {
    id: "fifty",
    name: "Fifty minutes",
    line: "Hold any shape for fifty minutes.",
    xp: 60,
    earned: (h) => longestHold(h) >= 50 * 60,
  },
  {
    id: "hour",
    name: "One hour",
    line: "Hold any shape for sixty minutes.",
    xp: 80,
    earned: (h) => longestHold(h) >= 60 * 60,
  },
  {
    id: "plank-minute",
    name: "Plank minute",
    line: "Plank for 60 seconds.",
    xp: 25,
    earned: (h) => (h.plank || 0) >= 60,
  },
  {
    id: "tree-minute",
    name: "Tree minute",
    line: "Tree for 60 seconds.",
    xp: 25,
    earned: (h) => (h.tree || 0) >= 60,
  },
  {
    id: "three-minutes",
    name: "Three shapes, a minute",
    line: "Three different poses held a minute or more.",
    xp: 35,
    earned: (h) => Object.values(h).filter((n) => n >= 60).length >= 3,
  },
  {
    id: "catalog",
    name: "The catalog",
    line: "A recorded max on every pose in this room.",
    xp: 40,
    earned: (h) => YOGA_POSES.every((p) => (h[p.id] || 0) >= 5),
  },
];

export function loadYogaBadges(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(localStorage.getItem(BADGE_KEY) || "[]") as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveYogaBadges(ids: string[]) {
  localStorage.setItem(BADGE_KEY, JSON.stringify(ids));
}

export function newBadges(holds: YogaHolds, already: string[]) {
  const have = new Set(already);
  return YOGA_BADGES.filter((b) => b.earned(holds) && !have.has(b.id));
}
