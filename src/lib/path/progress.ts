import type { Chapter } from "./types";

export type PathProgress = { passed: string[] };

export function loadPath(pathId: string): PathProgress {
  if (typeof window === "undefined") return { passed: [] };
  try {
    const raw = localStorage.getItem(`lum-path-${pathId}-v1`);
    if (!raw) return { passed: [] };
    const parsed = JSON.parse(raw) as PathProgress;
    return { passed: Array.isArray(parsed.passed) ? parsed.passed : [] };
  } catch {
    return { passed: [] };
  }
}

export function savePath(pathId: string, state: PathProgress) {
  localStorage.setItem(`lum-path-${pathId}-v1`, JSON.stringify(state));
}

export function isOpen(id: string, passed: string[], chapters: Chapter[]) {
  const i = chapters.findIndex((c) => c.id === id);
  if (i <= 0) return true;
  return passed.includes(chapters[i - 1].id);
}

export function scoreGate(answers: Record<string, number>, chapter: Chapter) {
  let right = 0;
  for (const q of chapter.quiz) {
    if (answers[q.id] === q.answer) right += 1;
  }
  return Math.round((right / chapter.quiz.length) * 100);
}
