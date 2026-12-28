import { PSYCHIC_CHAPTERS } from "@/lib/psychic/chapters";
import { MEDIUM_CHAPTERS } from "@/lib/mediumship/chapters";
import { CHRISTOS_CHAPTERS } from "@/lib/christos/chapters";
import { DREAM_CHAPTERS } from "@/lib/dreams/chapters";
import { PRIMER_CHAPTERS } from "@/lib/primer/chapters";
import { CONVERSATION_CHAPTERS } from "@/lib/conversation/chapters";
import { MEDITATION_CHAPTERS } from "@/lib/meditation/chapters";
import { ATTENTION_CHAPTERS } from "@/lib/attention/chapters";
import { LOCI_CHAPTERS } from "@/lib/loci/chapters";
import { loadPath } from "@/lib/path/progress";
import { MODULES } from "@/lib/law/curriculum";
import { loadProgress as loadLaw } from "@/lib/law/progress";

export const HOUSE_PATHS = [
  { id: "primer", href: "/primer", title: "House primer", total: PRIMER_CHAPTERS.length },
  { id: "psychic", href: "/psychic", title: "Psychic", total: PSYCHIC_CHAPTERS.length },
  { id: "mediumship", href: "/mediumship", title: "Mediumship", total: MEDIUM_CHAPTERS.length },
  { id: "christos", href: "/christos", title: "Christos", total: CHRISTOS_CHAPTERS.length },
  { id: "dreams", href: "/dreams", title: "Dreams", total: DREAM_CHAPTERS.length },
  { id: "conversation", href: "/persuasion", title: "Conversation", total: CONVERSATION_CHAPTERS.length },
  { id: "meditation", href: "/meditation", title: "Meditation", total: MEDITATION_CHAPTERS.length },
  { id: "attention", href: "/attention", title: "Attention", total: ATTENTION_CHAPTERS.length },
  { id: "loci", href: "/loci", title: "Memory palace", total: LOCI_CHAPTERS.length },
] as const;

export function loadHousePathRows() {
  const rows = HOUSE_PATHS.map((p) => ({
    ...p,
    passed: loadPath(p.id).passed.length,
  }));
  return [
    ...rows,
    {
      id: "law",
      href: "/law",
      title: "Law",
      total: MODULES.length,
      passed: loadLaw().passed.length,
    },
  ];
}
