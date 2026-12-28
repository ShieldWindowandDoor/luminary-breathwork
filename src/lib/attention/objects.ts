export type AttentionPrompt = {
  id: string;
  kind: "look" | "sound" | "body";
  title: string;
  line: string;
};

export const ATTENTION_PROMPTS: AttentionPrompt[] = [
  {
    id: "cup",
    kind: "look",
    title: "Cup or glass",
    line: "Color, chip, how the light sits on the rim. Weight in the hand.",
  },
  {
    id: "key",
    kind: "look",
    title: "Key",
    line: "Teeth, wear, temperature. The sound if you set it down.",
  },
  {
    id: "window",
    kind: "look",
    title: "Window",
    line: "Dirt, sky, one edge of the frame. Do not invent the street’s story.",
  },
  {
    id: "plant",
    kind: "look",
    title: "Plant",
    line: "One leaf. Veins, dust, a brown tip if it has one.",
  },
  {
    id: "cloth",
    kind: "look",
    title: "Cloth",
    line: "Weave, a loose thread, the color in this light not in memory.",
  },
  {
    id: "book",
    kind: "look",
    title: "Closed book",
    line: "Spine, wear, the smell if you open it once. Do not start reading.",
  },
  {
    id: "lamp",
    kind: "look",
    title: "Lamp",
    line: "On or off. Shade, cord, the pool of light on the table.",
  },
  {
    id: "hand",
    kind: "look",
    title: "Your hand",
    line: "Lines, temperature, a scar. This is also a dream check later.",
  },
  {
    id: "coin",
    kind: "look",
    title: "Coin or button",
    line: "Edges, date if any, the face that is actually up.",
  },
  {
    id: "water",
    kind: "look",
    title: "Water in a glass",
    line: "Meniscus, bubbles, the distortion of the table through it.",
  },
  {
    id: "far",
    kind: "sound",
    title: "Farthest sound",
    line: "Name it. Do not follow the story of who made it.",
  },
  {
    id: "near",
    kind: "sound",
    title: "Nearest sound",
    line: "Fridge, breath, cloth. Stay with the nearest for the minute.",
  },
  {
    id: "layer",
    kind: "sound",
    title: "Three layers",
    line: "Near, mid, far. Write three words. Stop.",
  },
  {
    id: "own",
    kind: "sound",
    title: "Your own sound",
    line: "Swallow, breath, a shift of weight. Not a performance.",
  },
  {
    id: "seat",
    kind: "body",
    title: "Seat",
    line: "Where the chair meets you. Both sit bones if you have them.",
  },
  {
    id: "hands-temp",
    kind: "body",
    title: "Hands",
    line: "Warm, cool, damp, dry. One sentence.",
  },
  {
    id: "mouth",
    kind: "body",
    title: "Mouth",
    line: "Tongue, teeth, air. Do not turn it into a medical note.",
  },
  {
    id: "feet",
    kind: "body",
    title: "Feet",
    line: "Floor, sock, shoe, or air. Pressure, not a diagnosis.",
  },
];

export function promptsByKind(kind: AttentionPrompt["kind"] | "all") {
  if (kind === "all") return ATTENTION_PROMPTS;
  return ATTENTION_PROMPTS.filter((p) => p.kind === kind);
}
