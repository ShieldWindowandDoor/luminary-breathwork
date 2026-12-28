/** Degrees of light: the house level ladder. 100 XP each. Lives on You. */

export const XP_PER_DEGREE = 100;

export type Degree = {
  level: number;
  name: string;
  line: string;
};

export const DEGREES: Degree[] = [
  { level: 1, name: "Ember", line: "A spark. You showed up." },
  { level: 2, name: "Wick", line: "Something holds the spark." },
  { level: 3, name: "Lamp", line: "Light you can carry indoors." },
  { level: 4, name: "Hearth", line: "Warmth that other people can sit near." },
  { level: 5, name: "Window", line: "You can see out. You can be seen." },
  { level: 6, name: "Lantern", line: "A moving light. Practice on the path." },
  { level: 7, name: "Beacon", line: "Steady enough to mark a place." },
  { level: 8, name: "Moon", line: "Borrowed light, still real. Reflection." },
  { level: 9, name: "Dawn", line: "The sky changes because you kept the watch." },
  { level: 10, name: "Noon", line: "No hiding. Full work in daylight." },
  { level: 11, name: "Halo", line: "The work spills past the edge of the task." },
  { level: 12, name: "Crown", line: "Not rank over others. Light that has nowhere left to pose." },
];

export function degreeFor(level: number): Degree {
  const n = Math.max(1, Math.floor(level));
  if (n <= DEGREES.length) return DEGREES[n - 1];
  return {
    level: n,
    name: "Crown",
    line: `Past the named ladder. Degree ${n} — same light, more hours.`,
  };
}

export function nextDegree(level: number): Degree {
  return degreeFor(level + 1);
}
