const KEY = "lum-patience-garden-v1";

export type Plant = { days: number; watered: string[] };
export type Garden = { plant: Plant | null; grown: { days: number; on: string }[] };

/** The date where the player is, so a new day starts at their midnight. */
export const today = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export function loadGarden(): Garden {
  try {
    const g = JSON.parse(localStorage.getItem(KEY) || "null") as Garden | null;
    if (!g || !Array.isArray(g.grown)) return { plant: null, grown: [] };
    return { plant: g.plant && Array.isArray(g.plant.watered) ? g.plant : null, grown: g.grown };
  } catch {
    return { plant: null, grown: [] };
  }
}

export function saveGarden(g: Garden) {
  try {
    localStorage.setItem(KEY, JSON.stringify(g));
  } catch {
    // Private browsing: the garden lasts until the page closes.
  }
}
