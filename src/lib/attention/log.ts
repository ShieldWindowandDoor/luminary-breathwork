export type AttentionNote = {
  t: string;
  promptId: string;
  line: string;
};

const KEY = "lum-attention-log-v1";

export function loadAttention(): AttentionNote[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || "[]") as AttentionNote[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function addAttention(promptId: string, line: string) {
  const rows = loadAttention();
  rows.unshift({
    t: new Date().toISOString(),
    promptId,
    line: line.trim().slice(0, 400),
  });
  const next = rows.slice(0, 60);
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}
