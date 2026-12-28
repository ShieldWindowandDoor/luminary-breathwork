export type SitRecord = {
  t: string;
  minutes: number;
  note: string;
};

const COUNT = "lum-meditation-sits-v1";
const NOTES = "lum-meditation-notes-v1";
const LOG = "lum-meditation-log-v1";

export function loadSitCount() {
  if (typeof window === "undefined") return 0;
  return Number(localStorage.getItem(COUNT) || 0) || 0;
}

export function saveSitCount(n: number) {
  localStorage.setItem(COUNT, String(n));
}

export function loadLastNote() {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(NOTES) || "";
}

export function saveLastNote(note: string) {
  localStorage.setItem(NOTES, note);
}

export function loadSitLog(): SitRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(localStorage.getItem(LOG) || "[]") as SitRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function addSit(minutes: number, note: string) {
  const rows = loadSitLog();
  rows.unshift({
    t: new Date().toISOString(),
    minutes,
    note: note.trim().slice(0, 200),
  });
  const next = rows.slice(0, 60);
  localStorage.setItem(LOG, JSON.stringify(next));
  const n = loadSitCount() + 1;
  saveSitCount(n);
  if (note.trim()) saveLastNote(note.trim());
  return { rows: next, n };
}

export function updateLatestNote(note: string) {
  const rows = loadSitLog();
  if (rows[0]) {
    rows[0] = { ...rows[0], note: note.trim().slice(0, 200) };
    localStorage.setItem(LOG, JSON.stringify(rows));
  }
  saveLastNote(note);
  return rows;
}

export function sitMinutesTotal(rows: SitRecord[]) {
  return rows.reduce((n, r) => n + (Number(r.minutes) || 0), 0);
}

export function sitStreak(rows: SitRecord[]) {
  const days = new Set(rows.map((r) => r.t.slice(0, 10)));
  const d = new Date();
  const key = (x: Date) => x.toISOString().slice(0, 10);
  if (!days.has(key(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days.has(key(d))) {
    n += 1;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
