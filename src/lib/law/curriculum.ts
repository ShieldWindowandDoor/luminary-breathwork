import type { LawBranchId } from "./branches";
import { EXTRA_MODULES } from "./extra";

export type QuizQuestion = {
  id: string;
  prompt: string;
  choices: string[];
  answer: number;
  why: string;
};

export type Module = {
  id: string;
  branch: LawBranchId;
  title: string;
  minutes: number;
  lesson: string[];
  quiz: QuizQuestion[];
  passScore: number;
};

export const MODULES: Module[] = [
  {
    id: "orient",
    branch: "foundations",
    title: "Orientation",
    minutes: 8,
    passScore: 75,
    lesson: [
      "This studio is legal literacy: how to read sources, name parties, and notice what a document is doing. It is not a lawyer, not a filing service, and not permission to skip licensed counsel for real disputes.",
      "The room is called Law. True law here means public rules you can cite — constitutions, statutes, cases, and the honest duties they create — not a secret status, a magic phrase, or a homemade filing that claims to put you above a court.",
      "You move forward by passing a short gate. The point is that you can explain the idea in your own words.",
      "If someone promises that a private trust or a homemade paper will erase debts or put you beyond the court, treat that as a warning sign, not a curriculum.",
    ],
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
    branch: "foundations",
    title: "Sources of law",
    minutes: 12,
    passScore: 75,
    lesson: [
      "Law in the United States is stacked: constitutions, statutes passed by legislatures, regulations from agencies, and case law from courts. Treaties and local ordinances also matter in their lanes.",
      "When you read a rule, name its source. A blog post is not a statute. A statute is not a holding. A holding is bound to facts.",
      "True law, in this room, is whatever a competent court would have to take seriously because it is an actual source — not because it was posted in all caps.",
    ],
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
      {
        id: "s4",
        prompt: "A blog post that cites no court and no statute is:",
        choices: [
          "Binding in every county",
          "Opinion until you find a real source",
          "Higher than the constitution",
          "A trust by itself",
        ],
        answer: 1,
        why: "Name the source or treat it as talk.",
      },
    ],
  },
  {
    id: "common-what",
    branch: "common",
    title: "What common law is",
    minutes: 12,
    passScore: 75,
    lesson: [
      "Common law is the body of judge-made principle that fills gaps and interprets texts. It grew in the royal courts of England and still sits beside constitutions and statutes in the United States.",
      "It is not a secret club you join by saying a sentence. It is not a membership that lets you opt out of statutes. It is public, written, and argued from precedent.",
      "When people say “I am common law,” they usually mean a story. When a lawyer says “the common law of contracts,” they mean a body of cases you can cite.",
    ],
    quiz: [
      {
        id: "cw1",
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
        id: "cw2",
        prompt: "Common law is mainly found in:",
        choices: [
          "Private Facebook oaths",
          "Reported court decisions and the principles they use",
          "Gold-fringe flags",
          "A passphrase",
        ],
        answer: 1,
        why: "It is written in cases.",
      },
      {
        id: "cw3",
        prompt: "Saying “I am common law” in a caption usually:",
        choices: [
          "Removes the court’s jurisdiction automatically",
          "Does not, by itself, change the forum or the statutes that apply",
          "Creates a new country",
          "Is required in every complaint",
        ],
        answer: 1,
        why: "Labels are not jurisdiction.",
      },
      {
        id: "cw4",
        prompt: "The honest way to use common law in a dispute is:",
        choices: [
          "Cite the cases and principles that actually govern those facts",
          "Refuse to use your legal name",
          "Stamp the word sovereign",
          "Ignore procedure",
        ],
        answer: 0,
        why: "Cite what applies.",
      },
    ],
  },
  {
    id: "common-precedent",
    branch: "common",
    title: "Precedent and holdings",
    minutes: 12,
    passScore: 75,
    lesson: [
      "A holding is the rule the court needed to decide this case on these facts. Dicta is extra talk. Later courts are bound, if at all, by holdings of courts above them — not by every sentence in an opinion.",
      "Stare decisis means later courts usually follow earlier ones in the same system. They can distinguish facts. Sometimes they overrule.",
      "If someone quotes a line from 1791 with no court, no reporter, and no facts, you do not yet have a holding.",
    ],
    quiz: [
      {
        id: "cp1",
        prompt: "A holding is:",
        choices: [
          "Any sentence in an opinion",
          "The rule the court needed for these facts",
          "A YouTube quote",
          "The caption font",
        ],
        answer: 1,
        why: "Holdings are tied to the decision on the facts.",
      },
      {
        id: "cp2",
        prompt: "Dicta is:",
        choices: [
          "Always binding nationwide",
          "Commentary the court did not need to decide the case",
          "A type of statute",
          "A trust party",
        ],
        answer: 1,
        why: "Extra talk is not the holding.",
      },
      {
        id: "cp3",
        prompt: "A lower court in the same system usually:",
        choices: [
          "Must follow on-point holdings of courts above it",
          "May ignore the supreme court of that system for fun",
          "Follows Facebook first",
          "Is bound by foreign blogs",
        ],
        answer: 0,
        why: "Vertical precedent.",
      },
      {
        id: "cp4",
        prompt: "To use a case well you should be able to say:",
        choices: [
          "The court, the facts, and the rule it used",
          "Only the vibe",
          "Only the year",
          "Only that someone bolded it",
        ],
        answer: 0,
        why: "Court, facts, rule.",
      },
    ],
  },
  {
    id: "equity-what",
    branch: "equity",
    title: "What equity is",
    minutes: 12,
    passScore: 75,
    lesson: [
      "England ran two kinds of royal courts for a long time. Common-law courts gave money damages and a short list of writs. The Chancellor’s court of equity could order a person to do or not do a thing when money was not enough, and it developed trusts.",
      "Equity is not the same as trust law. Trust law is a major child of equity. Equity also covers injunctions, specific performance, restitution, undue influence, and unconscionable bargains.",
      "Most American states merged law and equity into one court. The judge can still give an equitable remedy. You still have to ask for the right one and show the facts equity cares about — including that legal damages are not adequate, in many injunction cases.",
    ],
    quiz: [
      {
        id: "eq1",
        prompt: "Equity and trust law are:",
        choices: [
          "The exact same thing",
          "Related: trusts are a famous equity device, but equity is a wider body of remedies and duties",
          "Opposites",
          "Both fake",
        ],
        answer: 1,
        why: "Trusts live in equity; equity is larger than trusts.",
      },
      {
        id: "eq2",
        prompt: "Historically, equity courts were known for:",
        choices: [
          "Only criminal juries",
          "Orders to do or not do a thing, and for administering trusts",
          "Printing money",
          "Admiralty flags",
        ],
        answer: 1,
        why: "Injunctions, specific performance, trusts.",
      },
      {
        id: "eq3",
        prompt: "In a merged American court, equity:",
        choices: [
          "Vanished",
          "Still describes a family of remedies and doctrines the same judge may use",
          "Requires a second building",
          "Means you skip statutes",
        ],
        answer: 1,
        why: "Merged courts still do equity.",
      },
      {
        id: "eq4",
        prompt: "A typical reason to ask for an injunction is:",
        choices: [
          "Money damages will not fix the harm in time",
          "You like the word injunction",
          "You want to avoid serving the other side",
          "You are above the court",
        ],
        answer: 0,
        why: "Adequacy of legal remedy is a classic equity question.",
      },
    ],
  },
  {
    id: "equity-remedies",
    branch: "equity",
    title: "Equitable remedies",
    minutes: 12,
    passScore: 75,
    lesson: [
      "Damages pay for a loss. Specific performance orders a party to perform a contract, often for unique land. An injunction orders someone to stop or to act. A constructive trust is a remedy the court uses to keep someone from keeping what they should not keep — it is not a trust you invent on a PDF to hide a house.",
      "Equity is said to act in personam: on the person, not by pretending the world has already changed. That is why duties, clean hands, and coming to equity with a straight story still matter.",
      "Maxims (clean hands, equity follows the law, equity regards as done what ought to be done) are teaching tools. They are not a spell. Courts use them as reasons, not as a substitute for facts.",
    ],
    quiz: [
      {
        id: "er1",
        prompt: "Specific performance is typically about:",
        choices: [
          "Ordering a party to perform, often when the subject is unique",
          "A criminal sentence",
          "Printing a new constitution",
          "A UCC-1 that erases debt",
        ],
        answer: 0,
        why: "Perform the bargain when damages are a poor fit.",
      },
      {
        id: "er2",
        prompt: "A constructive trust is:",
        choices: [
          "A DIY filing that makes you judgment-proof",
          "A remedy a court may impose so someone does not keep ill-gotten property",
          "The same as an express family trust you funded",
          "A notary stamp",
        ],
        answer: 1,
        why: "It is a court remedy, not a homemade shield.",
      },
      {
        id: "er3",
        prompt: "“Clean hands” in equity means roughly:",
        choices: [
          "You washed before court",
          "You should not ask equity for help while you are acting unfairly about the same matter",
          "You must be a member of a private society",
          "The other side cannot have a lawyer",
        ],
        answer: 1,
        why: "Equity cares about the asker’s conduct.",
      },
      {
        id: "er4",
        prompt: "Maxims of equity are best used as:",
        choices: [
          "A password that wins every case",
          "Short reasons that still need facts and a real claim",
          "A replacement for service of process",
          "Proof you are not a person",
        ],
        answer: 1,
        why: "Reasons, not spells.",
      },
    ],
  },
  {
    id: "trust-parties",
    branch: "trusts",
    title: "Trusts: parties",
    minutes: 14,
    passScore: 75,
    lesson: [
      "A trust, in ordinary law, is a relationship: a settlor transfers property to a trustee to hold for beneficiaries, under duties the law and the instrument define.",
      "That relationship is an equity device. Studying trusts without equity is like studying a leaf and calling it the tree. Studying equity without trusts still leaves injunctions, mistake, and unconscionability.",
      "If there is no identifiable property, no trustee who actually holds it, and no beneficiary, you do not have a working trust. You have a label.",
      "Trustees owe loyalty and care. Using a “trust” to hide assets from lawful creditors or to pretend you do not own what you still control is how people walk into fraud and void transfers.",
    ],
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
        prompt: "Trust law sits mainly in:",
        choices: [
          "Criminal procedure",
          "Equity",
          "Admiralty flags",
          "Parking tickets",
        ],
        answer: 1,
        why: "Trusts are an equity device.",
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
    branch: "trusts",
    title: "Trusts: funding and review",
    minutes: 12,
    passScore: 75,
    lesson: [
      "Funding means the asset is actually retitled or assigned so the trustee holds it. A house still in your name is not in the trust because a PDF says so.",
      "This studio can review text you paste: missing parties, vague property, no successor trustee, duties that contradict themselves. That review is a study aid. It does not create a trust and it does not replace a drafting lawyer.",
      "Pass this gate, then use the document desk. Bring papers you are willing to study in the open — not a plan to deceive a court or a creditor.",
    ],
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
          "Creates an EIN automatically",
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
  {
    id: "courts",
    branch: "procedure",
    title: "Courts, jurisdiction, standing",
    minutes: 14,
    passScore: 75,
    lesson: [
      "Jurisdiction is the court’s power over this kind of case and these parties. Standing is whether this plaintiff is the one the law lets complain about this injury.",
      "Procedure is not optional theater. Deadlines, service, and the form of papers are how the other side and the court get fair notice.",
      "You do not get a better result by insulting the caption or denying that you are a person. You get a better result by knowing what the court is deciding and answering that question.",
    ],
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
    branch: "procedure",
    title: "Reading documents",
    minutes: 12,
    passScore: 75,
    lesson: [
      "Ask four questions of any paper: Who is speaking? Who is bound? What act is this (notice, contract, pleading, letter)? What does it demand, and by when?",
      "A notice tells. A contract bargains. A pleading asks a court. Mixing those jobs is how people get hurt.",
      "Templates are starting points. They are not valid because they are pretty. Validity depends on law, facts, signatures, capacity, and often recording or service.",
    ],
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
    id: "contracts-elements",
    branch: "contracts",
    title: "Offer, acceptance, consideration",
    minutes: 12,
    passScore: 75,
    lesson: [
      "A contract is a bargain the law will enforce. In the classic common-law picture you need a serious offer, an acceptance that matches it, and consideration — each side giving something the law counts as a bargain, not a gift slogan.",
      "Many deals are also covered by statute (the UCC for many goods). Saying “this is common law” does not erase the UCC if the UCC applies.",
      "Breach means a party did not do what the contract required, without a legal excuse. The usual remedy is damages. Equity may order specific performance when the subject is unique, especially land.",
    ],
    quiz: [
      {
        id: "k1",
        prompt: "Consideration is, roughly:",
        choices: [
          "Being polite",
          "The bargained-for exchange the law requires in a classic contract",
          "A notary stamp",
          "A trust name",
        ],
        answer: 1,
        why: "Bargain, not manners.",
      },
      {
        id: "k2",
        prompt: "If a sale of goods is under the UCC:",
        choices: [
          "You may ignore it by saying common law",
          "The UCC still has to be read",
          "Only equity applies",
          "No contract is possible",
        ],
        answer: 1,
        why: "Statutes in their lane still apply.",
      },
      {
        id: "k3",
        prompt: "The usual remedy for breach of contract is:",
        choices: [
          "Damages",
          "A prison term for every late payment",
          "Automatic land transfer",
          "A constructive trust over the other party’s childhood home",
        ],
        answer: 0,
        why: "Money first; equity if money is a poor fit.",
      },
      {
        id: "k4",
        prompt: "An offer that was never accepted is:",
        choices: [
          "A finished contract",
          "Not yet a contract",
          "A trust",
          "A judgment",
        ],
        answer: 1,
        why: "Need the bargain to close.",
      },
    ],
  },
  {
    id: "property-hold",
    branch: "property",
    title: "Owning and holding",
    minutes: 12,
    passScore: 75,
    lesson: [
      "Property is a bundle of rights the law will protect against other people: possess, use, exclude, transfer. The bundle is not unlimited. Zoning, taxes, mortgages, and other people’s rights sit on the same land.",
      "Title is the story of who the law treats as owner, usually proven by deeds, recording, and possession — not by a new name you gave yourself on a form.",
      "A trustee can hold legal title for beneficiaries. That is trust law inside property. You still have to actually transfer the asset. Writing “I hold this in trust for myself as beneficiary under a private status” while you keep the deed in your own name is a story, not a transfer.",
    ],
    quiz: [
      {
        id: "p1",
        prompt: "Property rights are:",
        choices: [
          "Unlimited because you said so",
          "A bundle the law protects, subject to other lawful limits",
          "Only a feeling",
          "Deleted by using a middle name",
        ],
        answer: 1,
        why: "Bundle plus limits.",
      },
      {
        id: "p2",
        prompt: "To put land in a trust you generally need:",
        choices: [
          "A vibe",
          "An actual transfer into the trustee’s name or holding, in the form that jurisdiction uses",
          "A YouTube affidavit",
          "All-caps ink",
        ],
        answer: 1,
        why: "Funding is a real transfer.",
      },
      {
        id: "p3",
        prompt: "Recording a deed is mainly about:",
        choices: [
          "Giving public notice of a transfer, under that state’s recording system",
          "Making the land invisible to courts",
          "Creating gold",
          "Ending taxes by itself",
        ],
        answer: 0,
        why: "Notice in the public system.",
      },
      {
        id: "p4",
        prompt: "If the deed still names you and no transfer happened:",
        choices: [
          "A PDF trust still owns the house",
          "You still have not funded that house into a trust",
          "The county must obey the PDF",
          "Equity has already transferred it",
        ],
        answer: 1,
        why: "The paper on record still tells the story.",
      },
    ],
  },
  ...EXTRA_MODULES,
];

export function modulesFor(branch: LawBranchId) {
  return MODULES.filter((m) => m.branch === branch);
}
