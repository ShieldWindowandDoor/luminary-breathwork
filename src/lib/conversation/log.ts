import type { SpeechDeckId } from "@/lib/conversation/cards";

export type SpeechLog = {
  t: string;
  deck: SpeechDeckId;
  cardId: string;
  seconds: number;
};

const KEY = "lum-speech-log-v1";

export function loadSpeechLog(): SpeechLog[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || "[]") as SpeechLog[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSpeechLog(rows: SpeechLog[]) {
  localStorage.setItem(KEY, JSON.stringify(rows.slice(0, 80)));
}

export function addSpeechLog(row: SpeechLog) {
  const rows = loadSpeechLog();
  rows.unshift(row);
  saveSpeechLog(rows);
  return rows;
}

export function speechCount(rows: SpeechLog[], deck?: SpeechDeckId) {
  return deck ? rows.filter((r) => r.deck === deck).length : rows.length;
}
