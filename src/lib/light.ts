/** Degrees of light: the house level ladder. 100 XP each. Lives on You. */

export const XP_PER_DEGREE = 100;

export type Degree = {
  level: number;
  name: string;
  line: string;
};

export const DEGREES: Degree[] = [
  { level: 1, name: "Ember", line: "Where everyone starts" },
  { level: 2, name: "Wick", line: "100 XP" },
  { level: 3, name: "Lamp", line: "200 XP" },
  { level: 4, name: "Hearth", line: "300 XP" },
  { level: 5, name: "Window", line: "400 XP" },
  { level: 6, name: "Lantern", line: "500 XP" },
  { level: 7, name: "Beacon", line: "600 XP" },
  { level: 8, name: "Moon", line: "700 XP" },
  { level: 9, name: "Dawn", line: "800 XP" },
  { level: 10, name: "Noon", line: "900 XP" },
  { level: 11, name: "Halo", line: "1,000 XP" },
  { level: 12, name: "Crown", line: "1,100 XP" },
];

export function degreeFor(level: number): Degree {
  const n = Math.max(1, Math.floor(level));
  if (n <= DEGREES.length) return DEGREES[n - 1];
  return {
    level: n,
    name: "Crown",
    line: `Level ${n}. You have passed every named level.`,
  };
}

export function nextDegree(level: number): Degree {
  return degreeFor(level + 1);
}
