import type { Chapter } from "@/lib/path/types";

/** Extra gates after the eight. Lucid is still the mark. Sleep first. */
export const DREAM_MORE: Chapter[] = [
  {
    id: "signs-craft",
    title: "Signs as craft",
    minutes: 7,
    passScore: 75,
    lesson: [
      "A dream sign is a glitch you meet in your dreams: extra fingers, a page that changes, a house with extra rooms. The list here gives you ideas.",
      "Tap a sign when it shows up. The ones you meet most are the ones to look for during the day. Ignore the rest.",
      "Pick three signs and check them properly.",
    ],
    quiz: [
      {
        id: "sc1",
        prompt: "The catalog of signs is:",
        choices: ["A prophecy", "A menu of glitches you might actually meet", "A diagnosis", "A paid seal"],
        answer: 1,
        why: "It is a list of ideas.",
      },
      {
        id: "sc2",
        prompt: "A sign that stays out of your dreams:",
        choices: ["Is your destiny", "Is furniture", "Must be forced", "Is Crown"],
        answer: 1,
        why: "Hunt what shows.",
      },
      {
        id: "sc3",
        prompt: "Better:",
        choices: ["Fifty empty checks", "Three signs you mean", "Zero checks", "Only flying"],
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
      "Some people wake in the night and go back to bed repeating their sentence. It is optional. Sleep comes first.",
      "If it spoils the next day, stop doing it.",
      "Avoid setting alarms through the night. Broken sleep hurts your health and your recall.",
    ],
    quiz: [
      {
        id: "wb1",
        prompt: "Waking to return:",
        choices: ["Required for the last gate", "An optional method", "A medical protocol we prescribe", "How XP must work"],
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
        choices: ["Best practice here", "Bad for your sleep and your recall", "A badge", "Law"],
        answer: 1,
        why: "Unbroken sleep gives you longer dreams.",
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
      "Stay calm. Then choose to remain in the dream or wake up. Panic ends the dream.",
      "If you wake up and cannot move, wait and breathe slowly. Sleep paralysis usually passes within a minute or two. See a doctor if it happens often.",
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
        choices: ["Fight as a drill", "Wait and breathe slowly", "Hold breath to win", "Call it mediumship"],
        answer: 1,
        why: "It passes by itself.",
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
