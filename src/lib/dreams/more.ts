import type { Chapter } from "@/lib/path/types";

/** Extra gates after the eight. Lucid is still the mark. Sleep first. */
export const DREAM_MORE: Chapter[] = [
  {
    id: "signs-craft",
    title: "Signs as craft",
    minutes: 7,
    passScore: 75,
    lesson: [
      "A sign is a glitch you actually meet: extra fingers, a page that changes, a house with extra rooms. The catalog in this room is a menu, not a prophecy list.",
      "Tap a sign when it showed. Your loudest signs are the ones to hunt by day. A sign you never meet is furniture.",
      "Do not collect fifty signs and check none. Three you mean beat a poster of the occult.",
    ],
    quiz: [
      {
        id: "sc1",
        prompt: "The catalog of signs is:",
        choices: ["A prophecy", "A menu of glitches you might actually meet", "A diagnosis", "A paid seal"],
        answer: 1,
        why: "Menu, not oracle.",
      },
      {
        id: "sc2",
        prompt: "A sign you never meet:",
        choices: ["Is your destiny", "Is furniture", "Must be forced", "Is Crown"],
        answer: 1,
        why: "Hunt what shows.",
      },
      {
        id: "sc3",
        prompt: "Better:",
        choices: ["Fifty empty checks", "Three signs you mean", "No checks", "Only flying"],
        answer: 1,
        why: "Mean it.",
      },
      {
        id: "sc4",
        prompt: "Tapping “it showed” is for:",
        choices: ["SEO", "Nights that actually had that glitch", "The honor board", "A lawyer"],
        answer: 1,
        why: "Honor the log.",
      },
    ],
  },
  {
    id: "wake-back",
    title: "Waking and returning",
    minutes: 7,
    passScore: 75,
    lesson: [
      "Some people wake in the night and go back to bed with the evening sentence still in the mouth. That is a method, not a requirement. Sleep is the first job.",
      "If returning to bed wrecks the next day, stop. Lucidity that costs your life is not the house’s goal.",
      "Do not set alarms every ninety minutes as a personality. That is how people break.",
    ],
    quiz: [
      {
        id: "wb1",
        prompt: "Waking to return:",
        choices: ["Required for the last gate", "A method, not a requirement", "A medical protocol we prescribe", "How XP must work"],
        answer: 1,
        why: "Optional.",
      },
      {
        id: "wb2",
        prompt: "If returning wrecks the day:",
        choices: ["Push harder", "Stop", "Add oil", "Post it"],
        answer: 1,
        why: "Sleep first.",
      },
      {
        id: "wb3",
        prompt: "Alarms every ninety minutes:",
        choices: ["Best practice here", "How people break — not this room’s prescription", "A badge", "Law"],
        answer: 1,
        why: "We do not prescribe that.",
      },
      {
        id: "wb4",
        prompt: "The first job remains:",
        choices: ["Flying", "Sleep", "A viral clip", "A sitting"],
        answer: 1,
        why: "Sleep.",
      },
    ],
  },
  {
    id: "false-awake",
    title: "False waking",
    minutes: 6,
    passScore: 75,
    lesson: [
      "Sometimes you “wake,” check the room, and you are still asleep. That is a loud sign. Do the check anyway: hands, text, a switch.",
      "Do not panic. Stay or wake. Panic pops the scene and the night.",
      "This is still not a clinic for sleep paralysis. If you wake stuck, wait. Do not fight the body as a drill.",
    ],
    quiz: [
      {
        id: "fa1",
        prompt: "A false waking is:",
        choices: ["Proof of a gift", "A loud sign — still check", "A diagnosis we make", "A reason to skip sleep"],
        answer: 1,
        why: "Check anyway.",
      },
      {
        id: "fa2",
        prompt: "Panic in the scene:",
        choices: ["Deepens lucidity always", "Often pops it", "Is required", "Is praise"],
        answer: 1,
        why: "Slow down.",
      },
      {
        id: "fa3",
        prompt: "Stuck on waking:",
        choices: ["Fight as a drill", "Wait; this is not a power contest", "Hold breath to win", "Call it mediumship"],
        answer: 1,
        why: "Not a drill.",
      },
      {
        id: "fa4",
        prompt: "Hands, text, switch:",
        choices: ["Childish", "The same checks, even after a “wake”", "Only for chapter four", "A sell"],
        answer: 1,
        why: "Still the checks.",
      },
    ],
  },
];
