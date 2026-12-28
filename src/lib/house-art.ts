export const HOUSE_MARK = "/house/lum-aether-mark.jpg";
export const HOUSE_HERO = "/house/lum-aether-house.jpg";

export const STUDIO_ART: Record<string, string> = {
  "/breathwork": "/house/lum-aether-breath.jpg",
  "/memory": "/house/lum-aether-memory.jpg",
  "/chess": "/house/lum-aether-chess.jpg",
  "/esp": "/house/lum-aether-esp.jpg",
  "/reaction": "/house/lum-aether-reaction.jpg",
  "/law": "/house/lum-aether-law.jpg",
  "/law/trusts": "/house/lum-aether-trust.jpg",
  "/law/equity": "/house/lum-aether-trust.jpg",
  "/law/common": "/house/lum-aether-law.jpg",
  "/meditation": "/house/lum-aether-meditation.jpg",
  "/yoga": "/house/lum-aether-yoga.jpg",
  "/persuasion": "/house/lum-aether-talk.jpg",
  "/psychic": "/house/lum-aether-esp.jpg",
  "/mediumship": "/house/lum-aether-talk.jpg",
  "/christos": "/house/lum-aether-meditation.jpg",
  "/dreams": "/house/lum-aether-meditation.jpg",
  "/puzzles": "/house/lum-aether-memory.jpg",
  "/primer": HOUSE_HERO,
  "/tonight": HOUSE_HERO,
  "/attention": "/house/lum-aether-meditation.jpg",
  "/loci": "/house/lum-aether-memory.jpg",
  "/you": HOUSE_HERO,
  "/board": HOUSE_HERO,
};

export function studioArt(href: string) {
  return STUDIO_ART[href] || HOUSE_HERO;
}
