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

/** Extra lessons. */
export const EXTRA_MODULES: ExtraModule[] = [
  {
    id: "proc-appeal",
    branch: "procedure",
    title: "What an appeal is for",
    minutes: 8,
    passScore: 75,
    lesson: [
      "An appeal asks a higher court whether the lower court made a legal error, using the record that already exists.",
      "Deadlines are short and strict in most places. Missing one usually ends the appeal.",
      "Filing rules differ by state. If you have a live case, talk to a lawyer about the deadline first.",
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
        choices: ["Files your appeal", "Explains how appeals work", "Replaces the court", "Creates jurisdiction"],
        answer: 1,
        why: "Literacy.",
      },
      {
        id: "a4",
        prompt: "Disliking the outcome, without a legal error, is:",
        choices: ["Usually enough", "Too little; an appeal needs an error", "Equity magic", "A common-law right to retry"],
        answer: 1,
        why: "Appeals correct legal errors.",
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
      "A written contract is evidence of the deal. You still have to judge whether it is a good one.",
      "People still make handshake deals. Check which promises a court would enforce where you live.",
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
        choices: ["True", "False: it only proves the deal", "True in equity", "True if notarized in Comic Sans"],
        answer: 1,
        why: "A bad deal can still be enforceable.",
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
    title: "Possession and title",
    minutes: 8,
    passScore: 75,
    lesson: [
      "Holding a thing and having title are related but separate. A thief can possess something. An owner can be out of possession.",
      "Adverse possession, where it exists, requires long, open and hostile occupation under a statute. It usually takes years.",
      "“Possession is nine-tenths of the law” is a saying. Courts look at deeds, statutes and records.",
    ],
    quiz: [
      {
        id: "h1",
        prompt: "Possession and title:",
        choices: ["Are always the same", "Are related but separate", "Are both magic words", "Are equity oil"],
        answer: 1,
        why: "A thief can hold.",
      },
      {
        id: "h2",
        prompt: "A weekend on land with a flag:",
        choices: ["Is usually adverse possession", "Falls far short of a deed or a statute", "Voids the owner", "Is a trust"],
        answer: 1,
        why: "Title comes from deeds and statutes.",
      },
      {
        id: "h3",
        prompt: "“Nine-tenths of the law” as a filing strategy:",
        choices: ["Sound", "A saying a court will ignore", "Required in common law", "How Crown works"],
        answer: 1,
        why: "Cite a statute, a case or a deed.",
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
      "Equity asks whether the person seeking a remedy acted fairly in the same matter. The rest of their life is left out of it.",
      "The other side has to prove unclean hands with facts about this dispute.",
      "Merged courts still do equity. The maxims guide judges, and the facts decide the case.",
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
        choices: ["Wins the injunction", "Proves nothing in court", "Is a deed", "Funds title"],
        answer: 1,
        why: "A court needs facts about this dispute.",
      },
      {
        id: "c3",
        prompt: "Equity maxims are:",
        choices: ["A second constitution", "Traditional guides for judges", "Always statutes", "Oil"],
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
      "The holding is the rule the court needed to decide this dispute on these facts. Dicta are remarks along the way. Both can be useful, and the holding carries more weight.",
      "Quote the facts that tied the rule. A slogan stripped of facts is how people lie with cases.",
      "Check which decisions bind the court you are in. A good case from somewhere else can still persuade.",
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
