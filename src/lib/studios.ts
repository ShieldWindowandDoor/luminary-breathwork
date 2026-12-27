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
    href: "/breathwork",
    title: "Breathwork",
    kicker: "Body",
    blurb: "Rhythm, holds, tests, and the record of your practice.",
    status: "live",
  },
  {
    href: "/meditation",
    title: "Meditation",
    kicker: "Mind",
    blurb: "Timed sits with a simple path: arrive, stay, note.",
    status: "alpha",
  },
  {
    href: "/yoga",
    title: "Yoga",
    kicker: "Body",
    blurb: "Hold sequences for asana. Inner work lives in the lessons.",
    status: "alpha",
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
    href: "/esp",
    title: "ESP practice",
    kicker: "Mind",
    blurb: "Zener, four boxes, and sealed impressions. Scored against chance.",
    status: "alpha",
  },
  {
    href: "/chess",
    title: "Chess",
    kicker: "Mind",
    blurb: "Play a person who is signed in, or the computer. Blind drills still live here.",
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
    blurb: "Rehearse asking, selling, and boundaries with a partner you chose.",
    status: "alpha",
  },
];
