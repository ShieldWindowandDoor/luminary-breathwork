import { PSYCHIC_CHAPTERS } from "@/lib/psychic/chapters";
import { MEDIUM_CHAPTERS } from "@/lib/mediumship/chapters";
import { CHRISTOS_CHAPTERS } from "@/lib/christos/chapters";
import { DREAM_CHAPTERS } from "@/lib/dreams/chapters";
import { loadPath } from "@/lib/path/progress";

export const HOUSE_PATHS = [
  { id: "psychic", href: "/psychic", title: "Psychic", total: PSYCHIC_CHAPTERS.length },
  { id: "mediumship", href: "/mediumship", title: "Mediumship", total: MEDIUM_CHAPTERS.length },
  { id: "christos", href: "/christos", title: "Christos", total: CHRISTOS_CHAPTERS.length },
  { id: "dreams", href: "/dreams", title: "Dreams", total: DREAM_CHAPTERS.length },
] as const;

export function loadHousePathRows() {
  return HOUSE_PATHS.map((p) => ({
    ...p,
    passed: loadPath(p.id).passed.length,
  }));
}
