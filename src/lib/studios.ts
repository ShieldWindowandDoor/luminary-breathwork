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
    blurb: "What is in each room, and a first thing to try today.",
    status: "live",
  },
  {
    href: "/breathwork",
    title: "Breathwork",
    kicker: "Body",
    blurb: "Guided breathing, breath holds, tests and your practice history.",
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
    href: "/meditation",
    title: "Meditation",
    kicker: "Mind",
    blurb: "A simple timer with a bell, plus short lessons.",
    status: "live",
  },
  {
    href: "/yoga",
    title: "Yoga",
    kicker: "Body",
    blurb: "Time your holds, or follow a short sequence for stress, hips or evening.",
    status: "live",
  },
  {
    href: "/reaction",
    title: "Reaction",
    kicker: "Mind",
    blurb: "Tap when the light turns green and see your time.",
    status: "live",
  },
  {
    href: "/memory",
    title: "Memory",
    kicker: "Mind",
    blurb: "Seven games, from phone numbers and names to matching pairs and a memory palace.",
    status: "live",
  },
  {
    href: "/patience",
    title: "Patience",
    kicker: "Mind",
    blurb: "Seven games about waiting, going slowly and holding back.",
    status: "live",
  },
  {
    href: "/psychic",
    title: "Psychic",
    kicker: "Inner",
    blurb: "History, methods and exercises, plus a guessing drill.",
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
    blurb: "How a sitting works, what counts as evidence, and a sheet to practice with.",
    status: "live",
  },
  {
    href: "/dreams",
    title: "Dreams",
    kicker: "Inner",
    blurb: "Remember your dreams and learn to wake up inside one.",
    status: "live",
  },
  {
    href: "/puzzles",
    title: "Puzzles",
    kicker: "Mind",
    blurb: "Two sets of number, letter, shape and logic puzzles.",
    status: "live",
  },
  {
    href: "/esp",
    title: "ESP practice",
    kicker: "Mind",
    blurb: "Guess hidden cards, boxes and scenes, and compare with luck.",
    status: "live",
  },
  {
    href: "/chess",
    title: "Chess",
    kicker: "Mind",
    blurb: "Learn to play without seeing the board, or play a person.",
    status: "live",
  },
  {
    href: "/law",
    title: "Law",
    kicker: "True Law",
    blurb: "Common law, equity, trusts, procedure, contracts and property.",
    status: "alpha",
  },
  {
    href: "/law/trusts",
    title: "Trust law",
    kicker: "True Law",
    blurb: "How a trust works, how to fund one, and sample documents.",
    status: "alpha",
  },
  {
    href: "/persuasion",
    title: "Conversation",
    kicker: "Speech",
    blurb: "Practice asking, selling, listening and setting boundaries out loud.",
    status: "live",
  },
];
