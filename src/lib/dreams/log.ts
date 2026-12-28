export type DreamNight = {
  day: string;
  line: string;
  lucid: boolean;
  evening?: string;
};

const KEY = "lum-dreams-nights-v1";
const OLD = "lum-psychic-dreams-v1";

export function dayKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const da = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${da}`;
}

function today() {
  return dayKey();
}

export function loadNights(): DreamNight[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DreamNight[];
      return Array.isArray(parsed) ? parsed : [];
    }
    const legacy = JSON.parse(localStorage.getItem(OLD) || "[]") as { t?: string; line?: string }[];
    if (!Array.isArray(legacy) || !legacy.length) return [];
    const nights = legacy
      .filter((r) => r.line)
      .map((r) => ({
        day: (r.t || "").slice(0, 10) || today(),
        line: String(r.line),
        lucid: false,
      }));
    saveNights(nights);
    return nights;
  } catch {
    return [];
  }
}

export function saveNights(nights: DreamNight[]) {
  localStorage.setItem(KEY, JSON.stringify(nights.slice(0, 90)));
}

export function setEvening(phrase: string) {
  const nights = loadNights();
  const day = today();
  const i = nights.findIndex((n) => n.day === day);
  const row: DreamNight = i >= 0 ? { ...nights[i], evening: phrase } : { day, line: "", lucid: false, evening: phrase };
  if (i >= 0) nights[i] = row;
  else nights.unshift(row);
  saveNights(nights);
  return nights;
}

export function setMorning(line: string, lucid: boolean) {
  const nights = loadNights();
  const day = today();
  const i = nights.findIndex((n) => n.day === day);
  const row: DreamNight =
    i >= 0 ? { ...nights[i], line, lucid } : { day, line, lucid };
  if (i >= 0) nights[i] = row;
  else nights.unshift(row);
  saveNights(nights);
  return nights;
}

export function nightStreak(nights: DreamNight[]) {
  const days = new Set(nights.filter((n) => n.line.trim()).map((n) => n.day));
  const d = new Date();
  if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days.has(dayKey(d))) {
    n += 1;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export function lucidCount(nights: DreamNight[]) {
  return nights.filter((n) => n.lucid).length;
}
