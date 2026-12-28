/** Short sealed targets for an impressions drill. Text only — no image weight. */
export const SCENES = [
  "A red lighthouse on a wet cliff at dusk",
  "A yellow bicycle leaning on a bakery window",
  "Two black dogs asleep on a stone floor",
  "A brass key on a folded linen napkin",
  "An empty rowboat in green water",
  "A child in a blue coat under a streetlamp",
  "A cracked teacup with gold repair lines",
  "Sunflowers against a white farm wall",
  "A spiral staircase in a dim library",
  "Orange koi under a wooden bridge",
  "A snowed-in cabin with one lit window",
  "A violin case open on a train seat",
  "A green door with a rusted number seven",
  "White sheets on a line above dry grass",
  "A copper kettle steaming on a black stove",
  "Three candles in a drafty window",
  "A moth on a pale lampshade",
  "Wet cobbles under a blue awning",
  "A single red glove on a park bench",
  "Stacks of old maps on a oak desk",
  "A goat on a stone wall at noon",
  "Rain on a greenhouse roof",
  "A silver spoon in a bowl of cherries",
  "Bare feet on a warm wooden floor",
  "A clock with no hands on a brick wall",
  "Lavender in a cracked clay pot",
  "A black umbrella inside a yellow room",
  "Smoke from a chimney against snow",
];

export const ZENER = [
  { id: "circle", mark: "○" },
  { id: "cross", mark: "+" },
  { id: "waves", mark: "≈" },
  { id: "square", mark: "□" },
  { id: "star", mark: "★" },
] as const;

export type ZenerId = (typeof ZENER)[number]["id"];
