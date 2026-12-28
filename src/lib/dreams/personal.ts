import { DREAM_SIGNS } from "@/lib/dreams/signs";

export type PersonalSign = {
  id: string;
  name: string;
  hits: number;
  last?: string;
};

const KEY = "lum-dreams-signs-v1";
const CUSTOM = "lum-dreams-signs-custom-v1";

export function loadSignHits(): Record<string, PersonalSign> {
  if (typeof window === "undefined") return {};
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || "{}") as Record<string, PersonalSign>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function saveSignHits(map: Record<string, PersonalSign>) {
  localStorage.setItem(KEY, JSON.stringify(map));
}

export function bumpSign(id: string, name: string) {
  const map = loadSignHits();
  const prev = map[id] || { id, name, hits: 0 };
  map[id] = {
    ...prev,
    name,
    hits: prev.hits + 1,
    last: new Date().toISOString().slice(0, 10),
  };
  saveSignHits(map);
  return map;
}

export function loadCustomSigns(): { id: string; name: string; line: string }[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(localStorage.getItem(CUSTOM) || "[]") as {
      id: string;
      name: string;
      line: string;
    }[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function addCustomSign(name: string, line: string) {
  const rows = loadCustomSigns();
  const id = `c-${Date.now()}`;
  rows.unshift({ id, name: name.trim().slice(0, 40), line: line.trim().slice(0, 120) });
  localStorage.setItem(CUSTOM, JSON.stringify(rows.slice(0, 40)));
  return rows;
}

export function topSigns(n = 5) {
  const map = loadSignHits();
  return Object.values(map)
    .sort((a, b) => b.hits - a.hits)
    .slice(0, n);
}

export function catalogName(id: string) {
  return DREAM_SIGNS.find((s) => s.id === id)?.name || id;
}
