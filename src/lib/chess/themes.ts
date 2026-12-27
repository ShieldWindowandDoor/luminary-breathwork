export const BOARD_THEMES = [
  { id: "olive", label: "Olive", light: "#ead9b0", dark: "#769656" },
  { id: "walnut", label: "Walnut", light: "#f0d9b5", dark: "#b58863" },
  { id: "slate", label: "Slate", light: "#c5cdd6", dark: "#5c6b7a" },
  { id: "night", label: "Night", light: "#4b5568", dark: "#1e293b" },
  { id: "sea", label: "Sea", light: "#c5d5ce", dark: "#4a7c6f" },
] as const;

export type ThemeId = (typeof BOARD_THEMES)[number]["id"];
const KEY = "lum-chess-theme";

export function loadTheme(): ThemeId {
  if (typeof window === "undefined") return "olive";
  const v = localStorage.getItem(KEY);
  return BOARD_THEMES.some((t) => t.id === v) ? (v as ThemeId) : "olive";
}

export function saveTheme(id: ThemeId) {
  localStorage.setItem(KEY, id);
}
