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
    title: "Blind chess",
    kicker: "Mind",
    blurb: "Squares, pieces, and reconstruction with the board hidden.",
    status: "alpha",
  },
  {
    href: "/free-law",
    title: "Free Law",
    kicker: "Will",
    blurb: "Literacy path. Pass the gate to open the next section. Not legal advice.",
    status: "alpha",
  },
  {
    href: "/trust",
    title: "Trust builders",
    kicker: "Will",
    blurb: "Parties, funding, and a document desk that reviews what you paste.",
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
