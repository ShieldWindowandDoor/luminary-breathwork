export type QuizQuestion = {
  id: string;
  prompt: string;
  choices: string[];
  answer: number;
  why: string;
};

export type Module = {
  id: string;
  track: "literacy" | "trust";
  title: string;
  minutes: number;
  lesson: string[];
  quiz: QuizQuestion[];
  passScore: number;
};

export const MODULES: Module[] = [
  {
    id: "orient",
    track: "literacy",
    title: "Orientation",
    minutes: 8,
    lesson: [
      "This studio is legal literacy: how to read sources, name parties, and notice what a document is doing. It is not a lawyer, not a filing service, and not permission to skip licensed counsel for real disputes.",
      "You move forward by passing a short gate on the section you just studied. The point is that you can explain the idea in your own words, not that you collected a badge.",
      "If someone promises that a magic phrase, a private trust, or a homemade filing will erase debts or put you above the court, treat that as a warning sign — not a curriculum.",
    ],
    passScore: 75,
    quiz: [
      {
        id: "o1",
        prompt: "What is this studio for?",
        choices: [
          "Filing papers that cancel debts automatically",
          "Learning to read law and documents, with gates before the next section",
          "Replacing a licensed attorney in court",
          "Teaching a secret status that courts must obey",
        ],
        answer: 1,
        why: "Literacy and gated study. Not a substitute for counsel or a scheme.",
      },
      {
        id: "o2",
        prompt: "A product that says a homemade trust or phrase puts you beyond the court is best treated as:",
        choices: [
          "Advanced training you should copy immediately",
          "A claim to treat with skepticism",
          "Required before module two",
          "The definition of common law",
        ],
        answer: 1,
        why: "Extraordinary claims about escaping courts are a red flag.",
      },
      {
        id: "o3",
        prompt: "Passing a gate means:",
        choices: [
          "You are licensed to practice law",
          "You showed enough of this section to unlock the next one",
          "Your documents are legally valid",
          "A judge must accept your filing",
        ],
        answer: 1,
        why: "Gates measure study, not legal power.",
      },
      {
        id: "o4",
        prompt: "For a live dispute over money, land, or children, the honest next step is:",
        choices: [
          "Only this app",
          "A YouTube comment section",
          "Qualified counsel in that jurisdiction, if you need representation",
          "A trust you named after a planet",
        ],
        answer: 2,
        why: "Real matters need real, local advice.",
      },
    ],
  },
  {
    id: "sources",
    track: "literacy",
    title: "Sources of law",
    minutes: 12,
    lesson: [
      "Law in the United States is stacked: constitutions, statutes passed by legislatures, regulations from agencies, and case law from courts. Treaties and local ordinances also matter in their lanes.",
      "Common law is the body of judge-made principle that fills gaps and interprets texts. It is not a secret club you join by saying a sentence. It is public, written, and argued from precedent.",
      "When you read a rule, name its source. A blog post is not a statute. A statute is not a holding. A holding is bound to facts.",
    ],
    passScore: 75,
    quiz: [
      {
        id: "s1",
        prompt: "A statute is created by:",
        choices: [
          "A private Facebook group",
          "A legislature (or equivalent law-making body)",
          "Any notary",
          "Your signature in gold ink",
        ],
        answer: 1,
        why: "Statutes come from law-making bodies.",
      },
      {
        id: "s2",
        prompt: "Case law is useful because:",
        choices: [
          "It always overrides the constitution",
          "Courts explain how texts apply to facts, and later courts may follow that",
          "It lets you skip procedure",
          "It is secret",
        ],
        answer: 1,
        why: "Precedent is public reasoning applied to facts.",
      },
      {
        id: "s3",
        prompt: "“Common law” in ordinary legal study means:",
        choices: [
          "You are not subject to statutes if you say so",
          "Judge-made and customary principles that sit with statutes, not instead of the whole legal system",
          "A membership card",
          "Admiralty only",
        ],
        answer: 1,
        why: "Common law coexists with constitutions and statutes.",
      },
      {
        id: "s4",
        prompt: "The most reliable way to check a claimed rule is:",
        choices: [
          "Find the primary text and the court that applied it",
          "Count likes on a video",
          "Use all capital letters",
          "File first, read later",
        ],
        answer: 0,
        why: "Primary sources first.",
      },
    ],
  },
  {
    id: "courts",
    track: "literacy",
    title: "Courts, jurisdiction, standing",
    minutes: 14,
    lesson: [
      "Jurisdiction is the court’s power over this kind of case and these parties. Standing is whether this plaintiff is the one the law lets complain about this injury.",
      "Procedure is not optional theater. Deadlines, service, and the form of papers are how the other side and the court get fair notice.",
      "You do not get a better result by insulting the caption or denying that you are a person. You get a better result by knowing what the court is deciding and answering that question.",
    ],
    passScore: 75,
    quiz: [
      {
        id: "c1",
        prompt: "Standing is mainly about:",
        choices: [
          "Whether you are standing up in the hallway",
          "Whether this plaintiff has a legally recognized stake in this dispute",
          "Whether your name is in all caps",
          "Whether you paid a private membership",
        ],
        answer: 1,
        why: "Standing is about who may bring this claim.",
      },
      {
        id: "c2",
        prompt: "Jurisdiction is mainly about:",
        choices: [
          "The court’s power over the case and the parties",
          "Your mood",
          "A flag in the room",
          "Gold fringe as a secret code",
        ],
        answer: 0,
        why: "Power over case and parties — not flag lore.",
      },
      {
        id: "c3",
        prompt: "Missing a filing deadline usually:",
        choices: [
          "Can be ignored if you meant well",
          "Can lose rights, depending on the rules",
          "Upgrades your claim",
          "Converts the case to common law automatically",
        ],
        answer: 1,
        why: "Procedure has teeth.",
      },
      {
        id: "c4",
        prompt: "A caption that names a court is best read as:",
        choices: [
          "Proof the case is fake",
          "The forum that will apply its rules unless something proper changes that",
          "An invitation to invent a new court",
          "Admiralty because of a fringe",
        ],
        answer: 1,
        why: "Read the forum; do not mythologize the stationery.",
      },
    ],
  },
  {
    id: "documents",
    track: "literacy",
    title: "Reading documents",
    minutes: 12,
    lesson: [
      "Ask four questions of any paper: Who is speaking? Who is bound? What act is this (notice, contract, pleading, letter)? What does it demand, and by when?",
      "A notice tells. A contract bargains. A pleading asks a court. Mixing those jobs is how people get hurt.",
      "Templates are starting points. They are not valid because they are pretty. Validity depends on law, facts, signatures, capacity, and often recording or service.",
    ],
    passScore: 75,
    quiz: [
      {
        id: "d1",
        prompt: "First questions for a document:",
        choices: [
          "Who speaks, who is bound, what kind of act, what is demanded",
          "How many watermarks",
          "Whether it uses the word sovereign",
          "Whether it is laminated",
        ],
        answer: 0,
        why: "Parties, type, demand.",
      },
      {
        id: "d2",
        prompt: "A pleading is:",
        choices: [
          "A poem",
          "A paper that asks a court to do something in a case",
          "Always a contract",
          "A trust by itself",
        ],
        answer: 1,
        why: "Pleadings speak to a court in a case.",
      },
      {
        id: "d3",
        prompt: "A template becomes legally effective:",
        choices: [
          "When you download it",
          "Only if the real legal requirements for that instrument are met",
          "When you change the font to Times",
          "When you stamp it in red",
        ],
        answer: 1,
        why: "Substance over stationery.",
      },
      {
        id: "d4",
        prompt: "If a paper claims it “discharges” a debt by itself, you should:",
        choices: [
          "Assume the bank must obey",
          "Slow down and verify against actual discharge law and your contract",
          "Mail it ten times",
          "Add thumbprints",
        ],
        answer: 1,
        why: "Debt discharge is a legal result, not a slogan.",
      },
    ],
  },
  {
    id: "trust-parties",
    track: "trust",
    title: "Trusts: parties",
    minutes: 14,
    lesson: [
      "A trust, in ordinary law, is a relationship: a settlor transfers property to a trustee to hold for beneficiaries, under duties the law and the instrument define.",
      "If there is no identifiable property, no trustee who actually holds it, and no beneficiary, you do not have a working trust. You have a label.",
      "Trustees owe loyalty and care. Using a “trust” to hide assets from lawful creditors or to pretend you do not own what you still control is how people walk into fraud and void transfers.",
    ],
    passScore: 75,
    quiz: [
      {
        id: "t1",
        prompt: "The three classic roles in a trust are:",
        choices: [
          "King, court, flag",
          "Settlor, trustee, beneficiary",
          "Notary, sheriff, clerk",
          "You, you, and you under three names",
        ],
        answer: 1,
        why: "Settlor, trustee, beneficiary.",
      },
      {
        id: "t2",
        prompt: "A trust without property the trustee actually holds is:",
        choices: [
          "Still a complete trust",
          "Incomplete as a working trust",
          "Stronger than a funded one",
          "Automatic in every state",
        ],
        answer: 1,
        why: "Funding is not optional in a real trust.",
      },
      {
        id: "t3",
        prompt: "A trustee’s core job is:",
        choices: [
          "To ignore beneficiaries",
          "To hold and administer for the beneficiaries under the instrument and the law",
          "To hide the settlor’s spending",
          "To file UCC forms as a personality",
        ],
        answer: 1,
        why: "Fiduciary administration.",
      },
      {
        id: "t4",
        prompt: "Using a paper trust to keep using property as your own while dodging lawful claims is:",
        choices: [
          "Standard funding",
          "A serious legal risk, including fraudulent transfer issues",
          "Required in module one",
          "Common law status",
        ],
        answer: 1,
        why: "Control plus a fake wall is a classic problem.",
      },
    ],
  },
  {
    id: "trust-funding",
    track: "trust",
    title: "Trusts: funding and review",
    minutes: 12,
    lesson: [
      "Funding means the asset is actually retitled or assigned so the trustee holds it. A house still in your name is not in the trust because a PDF says so.",
      "This studio can review text you paste: missing parties, vague property, no successor trustee, duties that contradict themselves. That review is a study aid. It does not create a trust and it does not replace a drafting lawyer.",
      "Pass this gate, then use the document desk. Bring papers you are willing to study in the open — not a plan to deceive a court or a creditor.",
    ],
    passScore: 75,
    quiz: [
      {
        id: "f1",
        prompt: "Funding a trust means:",
        choices: [
          "Printing a cover page",
          "Actually transferring or assigning the property to the trustee",
          "Thinking about the house",
          "Notarizing a blank page",
        ],
        answer: 1,
        why: "The asset has to move into the trustee’s holding.",
      },
      {
        id: "f2",
        prompt: "The document desk in this app:",
        choices: [
          "Makes your papers court-proof",
          "Reviews text as a study aid and is not legal advice",
          "Files for you",
          "Creates a EIN automatically",
        ],
        answer: 1,
        why: "Review ≠ representation.",
      },
      {
        id: "f3",
        prompt: "A successor trustee is useful because:",
        choices: [
          "Someone can step in if the first trustee cannot serve",
          "It looks official",
          "It hides the settlor",
          "Courts fear the word successor",
        ],
        answer: 0,
        why: "Continuity of administration.",
      },
      {
        id: "f4",
        prompt: "You should not use this desk to:",
        choices: [
          "Study a draft and list gaps",
          "Ask what a clause seems to do",
          "Build a paper wall to cheat creditors or a court",
          "Check whether parties are named",
        ],
        answer: 2,
        why: "No help for deceptive schemes.",
      },
    ],
  },
];

export function moduleIndex(id: string) {
  return MODULES.findIndex((m) => m.id === id);
}
