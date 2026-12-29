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
  { id: "primer", href: "/primer", title: "Start here", chapters: PRIMER_CHAPTERS },
  { id: "psychic", href: "/psychic", title: "Psychic", chapters: PSYCHIC_CHAPTERS },
  { id: "mediumship", href: "/mediumship", title: "Mediumship", chapters: MEDIUM_CHAPTERS },
  { id: "christos", href: "/christos", title: "Christos", chapters: CHRISTOS_CHAPTERS },
  { id: "dreams", href: "/dreams", title: "Dreams", chapters: DREAM_CHAPTERS },
  { id: "conversation", href: "/persuasion", title: "Conversation", chapters: CONVERSATION_CHAPTERS },
  { id: "meditation", href: "/meditation", title: "Meditation", chapters: MEDITATION_CHAPTERS },
  { id: "attention", href: "/attention", title: "Attention", chapters: ATTENTION_CHAPTERS },
  { id: "loci", href: "/loci", title: "Memory palace", chapters: LOCI_CHAPTERS },
] as const;

export function loadHousePathRows() {
  const rows = HOUSE_PATHS.map(({ chapters, ...p }) => {
    const done = new Set(loadPath(p.id).passed);
    return {
      ...p,
      total: chapters.length,
      passed: chapters.filter((c) => done.has(c.id)).length,
    };
  });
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
