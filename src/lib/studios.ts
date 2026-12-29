export type StudioStatus = "live" | "alpha";

export type Studio = {
  href: string;
  title: string;
  kicker: string;
  blurb: string;
  status: StudioStatus;
};

export const STUDIOS: Studio[] = [
  {
    href: "/primer",
    title: "Start here",
    kicker: "Mind",
    blurb: "One login. Rooms. How light is counted. Then go practice.",
    status: "live",
  },
  {
    href: "/breathwork",
    title: "Breathwork",
    kicker: "Body",
    blurb: "Rhythm, holds, tests, and the record of your practice.",
    status: "live",
  },
  {
    href: "/attention",
    title: "Attention",
    kicker: "Mind",
    blurb: "Look closely at one ordinary thing and write five facts about it.",
    status: "live",
  },
  {
    href: "/loci",
    title: "Memory palace",
    kicker: "Mind",
    blurb: "A place you know, used as a shelf. Walk, hide, recall.",
    status: "live",
  },
  {
    href: "/meditation",
    title: "Meditation",
    kicker: "Mind",
    blurb: "Timed sits with a simple path: arrive, stay, note.",
    status: "live",
  },
  {
    href: "/yoga",
    title: "Yoga",
    kicker: "Body",
    blurb: "Holds, Sanskrit, groupings, and sequences — stress, hips, evening.",
    status: "live",
  },
  {
    href: "/reaction",
    title: "Reaction",
    kicker: "Mind",
    blurb: "Wait for the flash. Tap. See your milliseconds.",
    status: "live",
  },
  {
    href: "/memory",
    title: "Memory",
    kicker: "Mind",
    blurb: "Numbers, names with photos, word lists, lights, and flip-the-cards.",
    status: "live",
  },
  {
    href: "/psychic",
    title: "Psychic training",
    kicker: "Inner",
    blurb: "History, methods and exercises, then a guessing drill scored against chance.",
    status: "live",
  },
  {
    href: "/christos",
    title: "Christos",
    kicker: "Inner",
    blurb: "What anointing meant, how churches use chrism, and the later spine teaching.",
    status: "live",
  },
  {
    href: "/mediumship",
    title: "Mediumship",
    kicker: "Inner",
    blurb: "Evidence sittings and ethics. Protocol, not a show.",
    status: "live",
  },
  {
    href: "/dreams",
    title: "Dreams",
    kicker: "Inner",
    blurb: "Nightly path to lucid dreaming. Signs, morning line, evening sentence.",
    status: "live",
  },
  {
    href: "/puzzles",
    title: "Puzzles",
    kicker: "Mind",
    blurb: "Two pattern sets in the family of IQ items — not a licensed exam.",
    status: "live",
  },
  {
    href: "/esp",
    title: "ESP practice",
    kicker: "Mind",
    blurb: "Zener, four boxes, and sealed impressions. Scored against chance.",
    status: "live",
  },
  {
    href: "/chess",
    title: "Chess",
    kicker: "Mind",
    blurb: "A path from coordinates to a real game with the board gone. Then play a person.",
    status: "live",
  },
  {
    href: "/law",
    title: "Law",
    kicker: "True Law",
    blurb: "Common law, equity, trusts, procedure, contracts, property. Gates, not a lawyer.",
    status: "alpha",
  },
  {
    href: "/law/trusts",
    title: "Trust law",
    kicker: "True Law",
    blurb: "A branch of equity: parties, funding, and a document desk.",
    status: "alpha",
  },
  {
    href: "/persuasion",
    title: "Conversation",
    kicker: "Speech",
    blurb: "Ask, sell, boundaries, listen, repair. Out loud. Sixty seconds. A path of speech.",
    status: "live",
  },
  {
    href: "/library",
    title: "Stacks",
    kicker: "Library",
    blurb: "Public-domain PDFs: psychic, mediumship, telepathy, chi, plasma, esoteric, and law.",
    status: "live",
  },
];
