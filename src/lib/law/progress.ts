import { MODULES, modulesFor, type Module } from "./curriculum";
import type { LawBranchId } from "./branches";

const KEY = "lum-law-progress-v1";
const LEGACY = "lum-free-law-progress-v1";

export type ProgressState = {
  passed: string[];
  reviews: { at: string; title: string; summary: string }[];
};

export function loadProgress(): ProgressState {
  if (typeof window === "undefined") return { passed: [], reviews: [] };
  try {
    const raw = localStorage.getItem(KEY) || localStorage.getItem(LEGACY);
    if (!raw) return { passed: [], reviews: [] };
    const parsed = JSON.parse(raw) as ProgressState;
    const state = {
      passed: Array.isArray(parsed.passed) ? parsed.passed : [],
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
    };
    if (!localStorage.getItem(KEY)) localStorage.setItem(KEY, JSON.stringify(state));
    return state;
  } catch {
    return { passed: [], reviews: [] };
  }
}

export function saveProgress(state: ProgressState) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function isUnlocked(id: string, passed: string[], list: Module[]) {
  const i = list.findIndex((m) => m.id === id);
  if (i < 0) return false;
  if (i === 0) {
    const first = list[0];
    if (first.branch === "foundations") return true;
    return passed.includes("sources");
  }
  return passed.includes(list[i - 1].id);
}

export function branchUnlocked(branch: LawBranchId, passed: string[]) {
  if (branch === "foundations") return true;
  return passed.includes("sources");
}

export function scoreQuiz(answers: Record<string, number>, moduleId: string) {
  const mod = MODULES.find((m) => m.id === moduleId);
  if (!mod) return { pct: 0, wrong: [] as string[] };
  let right = 0;
  const wrong: string[] = [];
  for (const q of mod.quiz) {
    if (answers[q.id] === q.answer) right += 1;
    else wrong.push(q.id);
  }
  return { pct: Math.round((right / mod.quiz.length) * 100), wrong };
}

export function passedInBranch(branch: LawBranchId, passed: string[]) {
  const ids = modulesFor(branch).map((m) => m.id);
  return ids.filter((id) => passed.includes(id)).length;
}
