export type PuzzleItem = {
  id: string;
  kind: string;
  prompt: string;
  choices: string[];
  answer: number;
};

export const PUZZLES: PuzzleItem[] = [
  {
    id: "n1",
    kind: "Number",
    prompt: "2, 6, 12, 20, 30, …",
    choices: ["40", "42", "44", "36"],
    answer: 1,
  },
  {
    id: "n2",
    kind: "Number",
    prompt: "1, 1, 2, 3, 5, 8, 13, …",
    choices: ["20", "21", "24", "18"],
    answer: 1,
  },
  {
    id: "n3",
    kind: "Number",
    prompt: "3, 9, 27, 81, …",
    choices: ["162", "243", "324", "108"],
    answer: 1,
  },
  {
    id: "l1",
    kind: "Letters",
    prompt: "J, F, M, A, M, J, J, …",
    choices: ["A", "S", "J", "O"],
    answer: 0,
  },
  {
    id: "l2",
    kind: "Letters",
    prompt: "O, T, T, F, F, S, S, …",
    choices: ["E", "N", "T", "H"],
    answer: 0,
  },
  {
    id: "a1",
    kind: "Analogy",
    prompt: "Night is to day as silence is to …",
    choices: ["Quiet", "Sound", "Sleep", "Dark"],
    answer: 1,
  },
  {
    id: "a2",
    kind: "Analogy",
    prompt: "Seed is to tree as spark is to …",
    choices: ["Ash", "Fire", "Smoke", "Wick"],
    answer: 1,
  },
  {
    id: "a3",
    kind: "Analogy",
    prompt: "Ocean is to drop as forest is to …",
    choices: ["Green", "Leaf", "Wood", "Park"],
    answer: 1,
  },
  {
    id: "s1",
    kind: "Spatial",
    prompt: "A cube is painted on all sides, then cut into 27 little cubes. How many little cubes have no paint?",
    choices: ["1", "6", "8", "0"],
    answer: 0,
  },
  {
    id: "s2",
    kind: "Spatial",
    prompt: "You face north. You turn 90° right, then 180°, then 90° left. Which way are you facing?",
    choices: ["North", "East", "South", "West"],
    answer: 2,
  },
  {
    id: "g1",
    kind: "Logic",
    prompt: "All lamps are lights. Some lights are dim. Therefore:",
    choices: [
      "All lamps are dim",
      "Some lamps are dim",
      "We cannot say all lamps are dim",
      "No lights are lamps",
    ],
    answer: 2,
  },
  {
    id: "g2",
    kind: "Logic",
    prompt: "If every Ember sits, and some who sit also walk, which must be true?",
    choices: [
      "Every Ember walks",
      "No Ember walks",
      "Every Ember sits",
      "No one who walks is an Ember",
    ],
    answer: 2,
  },
];
