export const HOUSE_MARK = "/house/lum-mark-lantern.jpg";
export const HOUSE_HERO = "/house/lum-hero-house.jpg";

export const STUDIO_ART: Record<string, string> = {
  "/breathwork": "/house/lum-hero-breathwork.jpg",
  "/memory": "/house/lum-hero-memory.jpg",
  "/chess": "/house/lum-hero-chess.jpg",
  "/esp": "/house/lum-hero-esp.jpg",
  "/reaction": "/house/lum-hero-reaction.jpg",
  "/law": "/house/lum-hero-law.jpg",
  "/law/trusts": "/house/lum-hero-trust.jpg",
  "/law/equity": "/house/lum-hero-trust.jpg",
  "/law/common": "/house/lum-hero-law.jpg",
  "/meditation": "/house/lum-hero-meditation.jpg",
  "/yoga": "/house/lum-hero-yoga.jpg",
  "/persuasion": "/house/lum-hero-conversation.jpg",
  "/psychic": "/house/lum-hero-esp.jpg",
  "/mediumship": "/house/lum-hero-conversation.jpg",
  "/christos": "/house/lum-hero-meditation.jpg",
  "/dreams": "/house/lum-hero-meditation.jpg",
  "/puzzles": "/house/lum-hero-memory.jpg",
  "/primer": HOUSE_HERO,
  "/tonight": HOUSE_HERO,
  "/attention": "/house/lum-hero-meditation.jpg",
  "/loci": "/house/lum-hero-memory.jpg",
  "/library": HOUSE_HERO,
  "/you": HOUSE_HERO,
  "/board": HOUSE_HERO,
};

export function studioArt(href: string) {
  return STUDIO_ART[href] || HOUSE_HERO;
}

export function studioArtFile(href: string) {
  return (studioArt(href).split("/").pop() || "lum-hero-house.jpg");
}
