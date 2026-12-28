import type { LawBranchId } from "@/lib/law/branches";

type ExtraModule = {
  id: string;
  branch: LawBranchId;
  title: string;
  minutes: number;
  lesson: string[];
  quiz: {
    id: string;
    prompt: string;
    choices: string[];
    answer: number;
    why: string;
  }[];
  passScore: number;
};

/** Extra gates. Still not a lawyer. */
export const EXTRA_MODULES: ExtraModule[] = [
  {
    id: "proc-appeal",
    branch: "procedure",
    title: "Appeal is not a do-over",
    minutes: 8,
    passScore: 75,
    lesson: [
      "An appeal asks a higher court whether the lower court made a legal error, on a record that already exists. It is not a fresh trial because you disliked the outcome.",
      "Deadlines are short and strict in most places. Missing one is often the end of that path, not a vibe.",
      "This module does not tell you how to file in your state. If the case is live, counsel.",
    ],
    quiz: [
      {
        id: "a1",
        prompt: "An appeal is mainly:",
        choices: [
          "A brand-new trial of all the facts because you lost",
          "A claim that the lower court made a legal error, on the existing record",
          "A YouTube posting that voids the judgment",
          "A trust with a new name",
        ],
        answer: 1,
        why: "Error on the record.",
      },
      {
        id: "a2",
        prompt: "Appeal deadlines are often:",
        choices: ["Optional feelings", "Short and strict", "Eternal", "Set by a silo"],
        answer: 1,
        why: "Time bars.",
      },
      {
        id: "a3",
        prompt: "This module:",
        choices: ["Files your appeal", "Does not file for you — get counsel if it is live", "Replaces the court", "Creates jurisdiction"],
        answer: 1,
        why: "Literacy.",
      },
      {
        id: "a4",
        prompt: "Disliking the outcome, without a legal error, is:",
        choices: ["Usually enough", "Not what an appeal is for", "Equity magic", "A common-law right to retry"],
        answer: 1,
        why: "Error, not mood.",
      },
    ],
  },
  {
    id: "con-writing",
    branch: "contracts",
    title: "Writing and the statute of frauds",
    minutes: 8,
    passScore: 75,
    lesson: [
      "Some deals must be in writing to be enforceable — often land, and some promises that cannot be performed within a year. The exact list is the statute of the place you are in.",
      "A writing is not automatically a wise deal. It is evidence of the deal the law will listen to.",
      "Handshake culture still exists. Do not confuse a moral expectation with what a court will enforce.",
    ],
    quiz: [
      {
        id: "w1",
        prompt: "A statute of frauds is mainly about:",
        choices: [
          "Making all speech a crime",
          "Which kinds of deals need a writing to be enforced",
          "Ending contracts",
          "A secret status",
        ],
        answer: 1,
        why: "Writing for some deals.",
      },
      {
        id: "w2",
        prompt: "Land deals often:",
        choices: ["Never need writing", "Need a writing under many statutes", "Are always void", "Are trusts by default"],
        answer: 1,
        why: "Check the place.",
      },
      {
        id: "w3",
        prompt: "A signed paper is always a wise deal:",
        choices: ["True", "False — it is evidence, not wisdom", "True in equity", "True if notarized in Comic Sans"],
        answer: 1,
        why: "Enforceable is not wise.",
      },
      {
        id: "w4",
        prompt: "A handshake:",
        choices: ["Always binds a court", "May be a moral deal without being the deal a court will enforce", "Is a deed", "Funds a trust"],
        answer: 1,
        why: "Morals and courts differ.",
      },
    ],
  },
  {
    id: "prop-possess",
    branch: "property",
    title: "Possession is not the whole title",
    minutes: 8,
    passScore: 75,
    lesson: [
      "Holding a thing and having title are related and not identical. A thief can possess. A owner can be out of possession.",
      "Adverse possession, if it exists where you are, is a long, open, hostile occupation under a statute — not a weekend camping trip and a flag.",
      "Do not take someone’s house because a video said possession is nine-tenths. That slogan is not a deed.",
    ],
    quiz: [
      {
        id: "h1",
        prompt: "Possession and title:",
        choices: ["Are always the same", "Are related and not identical", "Are both magic words", "Are equity oil"],
        answer: 1,
        why: "A thief can hold.",
      },
      {
        id: "h2",
        prompt: "A weekend on land with a flag:",
        choices: ["Is usually adverse possession", "Is not a deed or a statute by itself", "Voids the owner", "Is a trust"],
        answer: 1,
        why: "Slogans are not title.",
      },
      {
        id: "h3",
        prompt: "“Nine-tenths of the law” as a filing strategy:",
        choices: ["Sound", "A slogan, not a deed", "Required in common law", "How Crown works"],
        answer: 1,
        why: "Cite a source, not a proverb.",
      },
      {
        id: "h4",
        prompt: "If the statute of the place has adverse possession, it is typically:",
        choices: ["Instant", "Long, open, and statutory — get counsel", "A PDF", "A YouTube form"],
        answer: 1,
        why: "Living law of the place.",
      },
    ],
  },
  {
    id: "eq-clean",
    branch: "equity",
    title: "Clean hands",
    minutes: 7,
    passScore: 75,
    lesson: [
      "Equity historically asked whether the person seeking a conscience remedy had clean hands in the same affair. It is not a personality test of your whole life.",
      "It is also not a spell you cast on an opponent by calling them unclean on the internet.",
      "Merged courts still do equity. The maxims are guides, not a second constitution you print.",
    ],
    quiz: [
      {
        id: "c1",
        prompt: "Clean hands is mainly:",
        choices: [
          "A cosmic personality score",
          "A traditional equity concern about your conduct in the same affair",
          "A way to void all statutes",
          "A baptism",
        ],
        answer: 1,
        why: "Same affair.",
      },
      {
        id: "c2",
        prompt: "Calling someone unclean online:",
        choices: ["Wins the injunction", "Is not the doctrine", "Is a deed", "Funds title"],
        answer: 1,
        why: "Not a spell.",
      },
      {
        id: "c3",
        prompt: "Equity maxims are:",
        choices: ["A second constitution", "Guides in a tradition, not a homemade charter", "Always statutes", "Oil"],
        answer: 1,
        why: "Guides.",
      },
      {
        id: "c4",
        prompt: "Merged courts:",
        choices: ["Cannot do equity", "Can still give equitable remedies", "Are fake", "Need a private seal"],
        answer: 1,
        why: "Still equity.",
      },
    ],
  },
  {
    id: "com-dicta",
    branch: "common",
    title: "Holding and dicta",
    minutes: 7,
    passScore: 75,
    lesson: [
      "The holding is the rule the court needed to decide this dispute on these facts. Dicta are remarks along the way. Both can be useful. They are not the same weight.",
      "Quote the facts that tied the rule. A slogan stripped of facts is how people lie with cases.",
      "You still need the jurisdiction that actually binds the court you are in. A beautiful case from elsewhere is persuasion, not command, unless it is.",
    ],
    quiz: [
      {
        id: "d1",
        prompt: "A holding is:",
        choices: [
          "Any sentence in the opinion you like",
          "The rule needed to decide this dispute on these facts",
          "A YouTube caption",
          "A trust recital",
        ],
        answer: 1,
        why: "Rule plus facts.",
      },
      {
        id: "d2",
        prompt: "Dicta are:",
        choices: ["Always binding everywhere", "Remarks along the way, lesser weight", "Deeds", "Statutes"],
        answer: 1,
        why: "Lesser weight.",
      },
      {
        id: "d3",
        prompt: "Stripping facts from a case:",
        choices: ["Makes it stronger", "Is how people lie with cases", "Is equity", "Is common-law membership"],
        answer: 1,
        why: "Keep the facts.",
      },
      {
        id: "d4",
        prompt: "A case from another place is:",
        choices: ["Always command", "Often persuasion, unless it actually binds", "Useless always", "A filing that cancels debts"],
        answer: 1,
        why: "Jurisdiction.",
      },
    ],
  },
];
