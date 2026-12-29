export type LibraryShelfId =
  | "psychic"
  | "mediumship"
  | "telepathy"
  | "chi"
  | "plasma"
  | "esoteric"
  | "common-law"
  | "equity";

export type LibraryBook = {
  id: string;
  shelf: LibraryShelfId;
  title: string;
  author: string;
  year: number;
  blurb: string;
  /** Internet Archive item id — US public domain scan. */
  ia: string;
  pdf: string;
  practiceHref?: string;
};

export type LibraryShelf = {
  id: LibraryShelfId;
  title: string;
  kicker: string;
  blurb: string;
  practiceHref?: string;
};

const iaPdf = (ia: string, file: string) =>
  `https://archive.org/download/${ia}/${encodeURIComponent(file)}`;

export const LIBRARY_SHELVES: LibraryShelf[] = [
  {
    id: "psychic",
    title: "Psychic",
    kicker: "Inner",
    blurb:
      "Old psychical research and theosophy. Read as history and method, then guess against chance in the house.",
    practiceHref: "/psychic",
  },
  {
    id: "mediumship",
    title: "Mediumship",
    kicker: "Inner",
    blurb:
      "Spiritist manuals and sitting reports. Evidence on a page, not a stage. Practice is the sitting sheet.",
    practiceHref: "/mediumship",
  },
  {
    id: "telepathy",
    title: "Telepathy",
    kicker: "Inner",
    blurb:
      "Thought-transference as the SPR named it. Cards and boxes in ESP are the drill. These books are the argument.",
    practiceHref: "/esp",
  },
  {
    id: "chi",
    title: "Chi",
    kicker: "Body",
    blurb:
      "Public-domain names for a life current: Dao, animal magnetism, od. Not a qigong diploma. Yoga and breath are the body of it.",
    practiceHref: "/yoga",
  },
  {
    id: "plasma",
    title: "Plasma",
    kicker: "Mind",
    blurb:
      "Aether, radiant matter, light. Nineteenth-century physics that later talk called plasma. Ancestors, not a lab recipe.",
    practiceHref: "/primer",
  },
  {
    id: "esoteric",
    title: "Esoteric",
    kicker: "Inner",
    blurb:
      "Hermetic and theosophical shelves that cleared copyright. A map of words. Christos is the house path, not a reprint.",
    practiceHref: "/christos",
  },
  {
    id: "common-law",
    title: "Common law",
    kicker: "True Law",
    blurb:
      "Blackstone and the Federalist. Cite a book, not a slogan. Not legal advice.",
    practiceHref: "/law/common",
  },
  {
    id: "equity",
    title: "Equity",
    kicker: "True Law",
    blurb:
      "Story’s equity jurisprudence. Conscience courts, wider than trusts. Not legal advice.",
    practiceHref: "/law/equity",
  },
];

export const LIBRARY_BOOKS: LibraryBook[] = [
  {
    id: "james-varieties",
    shelf: "psychic",
    title: "The Varieties of Religious Experience",
    author: "William James",
    year: 1902,
    blurb:
      "Conversion, mysticism, and healthy-mindedness as facts of life. A psychologist’s notebook, not a proof of spirits.",
    ia: "varietiesofrelig00jameuoft",
    pdf: iaPdf("varietiesofrelig00jameuoft", "varietiesofrelig00jameuoft.pdf"),
    practiceHref: "/psychic",
  },
  {
    id: "myers-personality-1",
    shelf: "psychic",
    title: "Human Personality and Its Survival of Bodily Death, Vol. 1",
    author: "F. W. H. Myers",
    year: 1903,
    blurb:
      "The SPR’s big book: subliminal mind, genius, and the case for something that lasts. Read slow. It is a doorstop.",
    ia: "humanpersonality01myeruoft",
    pdf: iaPdf(
      "humanpersonality01myeruoft",
      "humanpersonality01myeruoft.pdf"
    ),
    practiceHref: "/psychic",
  },
  {
    id: "leadbeater-clairvoyance",
    shelf: "psychic",
    title: "Clairvoyance",
    author: "C. W. Leadbeater",
    year: 1903,
    blurb:
      "Theosophy’s field guide to seeing. Treat it as a period map. The house scores a first flash against chance.",
    ia: "clairvoyance00lead",
    pdf: iaPdf("clairvoyance00lead", "clairvoyance00lead_bw.pdf"),
    practiceHref: "/psychic",
  },
  {
    id: "flammarion-forces",
    shelf: "psychic",
    title: "Mysterious Psychic Forces",
    author: "Camille Flammarion",
    year: 1907,
    blurb:
      "An astronomer in the séance file. Observations and arguments. Chance still judges the house drills.",
    ia: "mysteriouspsychi00flamuoft",
    pdf: iaPdf("mysteriouspsychi00flamuoft", "mysteriouspsychi00flamuoft.pdf"),
    practiceHref: "/psychic",
  },
  {
    id: "leadbeater-astral",
    shelf: "psychic",
    title: "The Astral Plane",
    author: "C. W. Leadbeater",
    year: 1900,
    blurb:
      "Scenery, inhabitants, phenomena — as Leadbeater wrote them. Not a travel brochure. Hygiene still lives in the psychic path.",
    ia: "theastralplane00leaduoft",
    pdf: iaPdf("theastralplane00leaduoft", "theastralplane00leaduoft.pdf"),
    practiceHref: "/psychic",
  },
  {
    id: "kardec-spirits",
    shelf: "mediumship",
    title: "The Spirits’ Book",
    author: "Allan Kardec",
    year: 1893,
    blurb:
      "The spiritist catechism in English. Questions and answers. The house still wants names and objects a sitter can deny.",
    ia: "spiritualistphil00kard",
    pdf: iaPdf("spiritualistphil00kard", "spiritualistphil00kard.pdf"),
    practiceHref: "/mediumship",
  },
  {
    id: "lodge-raymond",
    shelf: "mediumship",
    title: "Raymond, or Life and Death",
    author: "Oliver Lodge",
    year: 1916,
    blurb:
      "A physicist, a dead son, and sittings. Grief is the floor. Read it as a father’s file, not a proof you can sell.",
    ia: "raymondorlifedea00lodguoft",
    pdf: iaPdf("raymondorlifedea00lodguoft", "raymondorlifedea00lodguoft.pdf"),
    practiceHref: "/mediumship",
  },
  {
    id: "lodge-survival",
    shelf: "mediumship",
    title: "The Survival of Man",
    author: "Oliver Lodge",
    year: 1909,
    blurb:
      "Unrecognised faculty, as Lodge named it. A scientist making a case. The sitting sheet is still in the house.",
    ia: "survivalofman00lodguoft",
    pdf: iaPdf("survivalofman00lodguoft", "survivalofman00lodguoft.pdf"),
    practiceHref: "/mediumship",
  },
  {
    id: "crookes-spiritualism",
    shelf: "mediumship",
    title: "Researches in the Phenomena of Spiritualism",
    author: "William Crookes",
    year: 1874,
    blurb:
      "A chemist in the séance room. Instruments, notes, and the controversy that followed. Protocol, not a show.",
    ia: "researchesinphen00croo",
    pdf: iaPdf("researchesinphen00croo", "researchesinphen00croo_bw.pdf"),
    practiceHref: "/mediumship",
  },
  {
    id: "besant-thought-forms",
    shelf: "telepathy",
    title: "Thought-Forms",
    author: "Annie Besant and C. W. Leadbeater",
    year: 1905,
    blurb:
      "Color plates of feeling, as they drew it. A picture book of theosophy. ESP in the house is the scored version of a guess.",
    ia: "thoughtforms00leadgoog",
    pdf: iaPdf("thoughtforms00leadgoog", "thoughtforms00leadgoog.pdf"),
    practiceHref: "/esp",
  },
  {
    id: "gurney-phantasms",
    shelf: "telepathy",
    title: "Phantasms of the Living, Vol. 1",
    author: "Edmund Gurney, F. W. H. Myers, and Frank Podmore",
    year: 1886,
    blurb:
      "The SPR census of crisis apparitions and thought-transference. Cases, not a nightclub trick.",
    ia: "phantasmsoflivin001gurn",
    pdf: iaPdf("phantasmsoflivin001gurn", "phantasmsoflivin001gurn.pdf"),
    practiceHref: "/esp",
  },
  {
    id: "atkinson-mind-reading",
    shelf: "telepathy",
    title: "Practical Mind Reading",
    author: "William Walker Atkinson",
    year: 1908,
    blurb:
      "New Thought lessons on thought-transference. Period technique, not our sitting rules. Do not use it on people who did not ask.",
    ia: "practicalmindrea00atkirich",
    pdf: iaPdf(
      "practicalmindrea00atkirich",
      "practicalmindrea00atkirich_bw.pdf"
    ),
    practiceHref: "/esp",
  },
  {
    id: "laozi-carus",
    shelf: "chi",
    title: "Lao-tze’s Tao-teh-king",
    author: "Laozi, trans. Paul Carus",
    year: 1898,
    blurb:
      "Dao and de in a bilingual 1898 edition. Chi here means the old current in the text, not a medical qi prescription.",
    ia: "laotzestaotehkin00laoz",
    pdf: iaPdf("laotzestaotehkin00laoz", "laotzestaotehkin00laoz_bw.pdf"),
    practiceHref: "/yoga",
  },
  {
    id: "deleuze-magnetism",
    shelf: "chi",
    title: "Practical Instruction in Animal Magnetism",
    author: "J. P. F. Deleuze",
    year: 1879,
    blurb:
      "Passes, rapport, and the mesmeric clinic. Historical method. Not a treatment. Breath and yoga are the living rooms.",
    ia: "practicalinstruc00dele",
    pdf: iaPdf("practicalinstruc00dele", "practicalinstruc00dele.pdf"),
    practiceHref: "/breathwork",
  },
  {
    id: "lang-mesmerism",
    shelf: "chi",
    title: "Animal Magnetism, or Mesmerism",
    author: "William Lang",
    year: 1844,
    blurb:
      "Western ‘life force’ under another name. History of a craze and a clinic. Not a license to treat anyone.",
    ia: "60310070R.nlm.nih.gov",
    pdf: iaPdf("60310070R.nlm.nih.gov", "60310070R.pdf"),
    practiceHref: "/breathwork",
  },
  {
    id: "lodge-ether",
    shelf: "plasma",
    title: "The Ether of Space",
    author: "Oliver Lodge",
    year: 1909,
    blurb:
      "A physicist still arguing for aether after Einstein. The ancestor of a lot of later plasma talk. A book, not a generator.",
    ia: "etherofspace00lodguoft",
    pdf: iaPdf("etherofspace00lodguoft", "etherofspace00lodguoft.pdf"),
    practiceHref: "/primer",
  },
  {
    id: "crookes-radiant",
    shelf: "plasma",
    title: "On Radiant Matter",
    author: "William Crookes",
    year: 1879,
    blurb:
      "Cathode glow before anyone said plasma. A lecture. The house does not build a tube from this page.",
    ia: "onradiantmatterl00croorich",
    pdf: iaPdf("onradiantmatterl00croorich", "onradiantmatterl00croorich.pdf"),
  },
  {
    id: "newton-opticks",
    shelf: "plasma",
    title: "Opticks",
    author: "Isaac Newton",
    year: 1730,
    blurb:
      "Light, color, and queries at the end that later ages never stopped quoting. Fourth edition scan.",
    ia: "opticksortreatis1730newt",
    pdf: iaPdf("opticksortreatis1730newt", "opticksortreatis1730newt_bw.pdf"),
  },
  {
    id: "swedenborg-heaven",
    shelf: "esoteric",
    title: "Heaven and its Wonders and Hell",
    author: "Emanuel Swedenborg",
    year: 1900,
    blurb:
      "Heard and seen, as he wrote it. A Christian visionary’s map. Not a mediumship script.",
    ia: "heavenitswonderss00swed",
    pdf: iaPdf("heavenitswonderss00swed", "heavenitswonderss00swed_bw.pdf"),
    practiceHref: "/mediumship",
  },
  {
    id: "barrett-magus",
    shelf: "esoteric",
    title: "The Magus, or Celestial Intelligencer",
    author: "Francis Barrett",
    year: 1801,
    blurb:
      "A complete system of occult philosophy, as the title page boasts. 1801 London. Display, not homework.",
    ia: "b22006795",
    pdf: iaPdf("b22006795", "b22006795.pdf"),
  },
  {
    id: "kybalion",
    shelf: "esoteric",
    title: "The Kybalion",
    author: "Three Initiates",
    year: 1908,
    blurb:
      "Seven hermetic principles in a Chicago voice. A study book, not an ancient tablet. Correspondence is a memory trick in this house.",
    ia: "kybalionstudyofh00init",
    pdf: iaPdf("kybalionstudyofh00init", "kybalionstudyofh00init_bw.pdf"),
    practiceHref: "/christos",
  },
  {
    id: "agrippa-occult",
    shelf: "esoteric",
    title: "Three Books of Occult Philosophy or Magic",
    author: "Heinrich Cornelius Agrippa",
    year: 1898,
    blurb:
      "Renaissance magic in an 1898 English dress. Natural, celestial, ceremonial — as he divided it. Not a grimoire homework set.",
    ia: "threebooksofoccu00agri",
    pdf: iaPdf("threebooksofoccu00agri", "threebooksofoccu00agri_bw.pdf"),
  },
  {
    id: "blavatsky-isis",
    shelf: "esoteric",
    title: "Isis Unveiled, Vol. 1",
    author: "H. P. Blavatsky",
    year: 1877,
    blurb:
      "Theosophy’s first brick. Science and theology as she fought them. A library book, not a church.",
    ia: "cu31924092304587",
    pdf: iaPdf("cu31924092304587", "cu31924092304587.pdf"),
  },
  {
    id: "blavatsky-sd1",
    shelf: "esoteric",
    title: "The Secret Doctrine, Vol. 1",
    author: "H. P. Blavatsky",
    year: 1888,
    blurb:
      "Cosmogenesis. Huge. Read a stave, not the mountain. Later volumes with new editors stay off this shelf until we check the year.",
    ia: "secretdoctrinesy01blav",
    pdf: iaPdf("secretdoctrinesy01blav", "secretdoctrinesy01blav.pdf"),
  },
  {
    id: "blackstone-1",
    shelf: "common-law",
    title: "Commentaries on the Laws of England, Vol. 1",
    author: "William Blackstone",
    year: 1876,
    blurb:
      "Rights of persons, as later printers still called it. The common-law spine. Gates in the house measure study, not a license.",
    ia: "commentariesonla01blacuoft",
    pdf: iaPdf(
      "commentariesonla01blacuoft",
      "commentariesonla01blacuoft_bw.pdf"
    ),
    practiceHref: "/law/common",
  },
  {
    id: "federalist",
    shelf: "common-law",
    title: "The Federalist on the New Constitution",
    author: "Hamilton, Madison, and Jay",
    year: 1831,
    blurb:
      "Publius in a later American printing. Argument for a written frame. Still not legal advice.",
    ia: "federalistoncon00hami",
    pdf: iaPdf("federalistoncon00hami", "federalistoncon00hami.pdf"),
    practiceHref: "/law/common",
  },
  {
    id: "blackstone-2",
    shelf: "common-law",
    title: "Commentaries on the Laws of England, Vol. 2",
    author: "William Blackstone",
    year: 1876,
    blurb: "Rights of things. Property as Blackstone laid the table.",
    ia: "commentarieson02blac",
    pdf: iaPdf("commentarieson02blac", "commentarieson02blac.pdf"),
    practiceHref: "/law/common",
  },
  {
    id: "story-equity",
    shelf: "equity",
    title: "Commentaries on Equity Jurisprudence",
    author: "Joseph Story",
    year: 1861,
    blurb:
      "Equity as administered in England and America. Trusts are a child of this court, not the whole of it.",
    ia: "cu31924018823090",
    pdf: iaPdf("cu31924018823090", "cu31924018823090.pdf"),
    practiceHref: "/law/equity",
  },
];

export function shelfById(id: string) {
  return LIBRARY_SHELVES.find((s) => s.id === id);
}

export function booksOnShelf(id: LibraryShelfId) {
  return LIBRARY_BOOKS.filter((b) => b.shelf === id);
}

export function iaReadUrl(ia: string) {
  return `https://archive.org/details/${ia}`;
}
