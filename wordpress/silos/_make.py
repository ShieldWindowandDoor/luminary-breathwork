#!/usr/bin/env python3
"""Generate WP silo pages: SEO hub + Open in the house."""
from pathlib import Path

APP = "https://app.luminaries.love"
IMG = "https://raw.githubusercontent.com/ShieldWindowandDoor/luminary-breathwork/main/public/house"
PAGES = [
    {
        "file": "memory.html",
        "kicker": "Mind",
        "title": "Memory training",
        "hero": "lum-hero-memory.jpg",
        "blurb": "Numbers, names with photos, word lists, and a growing grid. Read here. Practice in the house so your scores and XP stay on one account.",
        "path": "/memory",
        "cta": "Open Memory in the house",
        "points": [
            "Digit span, forward and backward",
            "Names matched to faces (no mixed-up genders)",
            "Word lists and lights / flip grids",
        ],
    },
    {
        "file": "chess.html",
        "kicker": "Mind",
        "title": "Chess",
        "hero": "lum-hero-chess.jpg",
        "blurb": "Most blind-chess apps leave the pieces on the board. You get faster at clicking, not at seeing. This silo is the map. The path lives in the house: coordinates, piece rays, a spoken game, then a real game with the board gone.",
        "path": "/chess",
        "cta": "Open the blind path",
        "points": [
            "A path, not a pile of flashcards",
            "Tap empty boards, hear squares, rebuild from moves",
            "Then play the computer (or a person) with the pieces hidden",
        ],
    },
    {
        "file": "esp.html",
        "kicker": "Mind",
        "title": "ESP practice",
        "hero": "lum-hero-esp.jpg",
        "blurb": "Zener cards, four boxes, sealed impressions. Scored against chance. Articles and notes can grow here; the drill is in the house.",
        "path": "/esp",
        "cta": "Open ESP in the house",
        "points": [
            "Guess vs chance, not proof of powers",
            "Short rounds you can repeat",
            "Stats post to your house account",
        ],
    },
    {
        "file": "reaction.html",
        "kicker": "Mind",
        "title": "Reaction time",
        "hero": "lum-hero-reaction.jpg",
        "blurb": "Wait for the flash. Tap. See milliseconds. Guides and science notes belong on this site; the pad is in the house.",
        "path": "/reaction",
        "cta": "Open Reaction in the house",
        "points": [
            "Simple wait-and-tap loop",
            "Honor-system times (under 90 ms are thrown out)",
            "XP when you post from You",
        ],
    },
    {
        "file": "law.html",
        "kicker": "True Law",
        "title": "Law",
        "hero": "lum-hero-law.jpg",
        "blurb": "Public rules you can cite. Common law, equity, trust law, procedure, contracts, and property. Equity is not another word for trusts — trusts are equity’s most famous child. Not legal advice.",
        "path": "/law",
        "cta": "Open Law in the house",
        "points": [
            "Foundations, then pick a branch",
            "Gates measure study, not legal power",
            "Document desk after the trust funding gate",
        ],
    },
    {
        "file": "free-law.html",
        "kicker": "True Law",
        "title": "Law",
        "hero": "lum-hero-law.jpg",
        "blurb": "This slug used to be called Free Law. The room is Law now. Same literacy path. Not legal advice.",
        "path": "/law",
        "cta": "Open Law in the house",
        "points": [
            "Renamed to Law",
            "Branches: common law, equity, trusts, procedure, contracts, property",
            "Old links still land here until the house redirect is live",
        ],
    },
    {
        "file": "trust-builders.html",
        "kicker": "True Law",
        "title": "Trust law",
        "hero": "lum-hero-trust.jpg",
        "blurb": "Trusts sit under equity, not as a separate universe. Parties, funding, and a document desk. Not legal advice.",
        "path": "/law/trusts",
        "cta": "Open Trust law in the house",
        "points": [
            "Settlor, trustee, beneficiary",
            "Funding is a real transfer",
            "Equity is the parent; trusts are the child",
        ],
    },
    {
        "file": "common-law.html",
        "kicker": "True Law",
        "title": "Common law",
        "hero": "lum-hero-law.jpg",
        "blurb": "Judge-made principle, precedent, holdings tied to facts. Public and written. Not a membership that opts you out of statutes.",
        "path": "/law/common",
        "cta": "Open common law in the house",
        "points": [
            "Sits with constitutions and statutes",
            "Holdings, not slogans",
            "Cite the court and the facts",
        ],
    },
    {
        "file": "equity.html",
        "kicker": "True Law",
        "title": "Equity",
        "hero": "lum-hero-trust.jpg",
        "blurb": "Conscience courts: injunctions, specific performance, and the home of the trust. Wider than trust law.",
        "path": "/law/equity",
        "cta": "Open equity in the house",
        "points": [
            "Not a synonym for trusts",
            "Remedies when money is not enough",
            "Merged courts still do equity",
        ],
    },
    {
        "file": "breathwork.html",
        "kicker": "Body",
        "title": "Breathwork",
        "hero": "lum-hero-breathwork.jpg",
        "blurb": "Rhythm, holds, tests, and the record of your practice. This page ranks and explains. The studio itself is in the house.",
        "path": "/breathwork",
        "cta": "Open breathwork in the house",
        "points": [
            "Rhythm and hold work",
            "Tests and a practice log",
            "Same login as Memory, chess, and You",
        ],
    },
    {
        "file": "meditation.html",
        "kicker": "Mind",
        "title": "Meditation",
        "hero": "lum-hero-meditation.jpg",
        "blurb": "Arrive, stay, note. A timer with a bell — not a course, not a voice in your ear. The sit is in the house.",
        "path": "/meditation",
        "cta": "Open a sit",
        "points": [
            "Five, ten, fifteen, or twenty minutes",
            "Arrive, stay, note — and a gated path",
            "A sit log on the device",
        ],
    },
    {
        "file": "yoga.html",
        "kicker": "Body",
        "title": "Yoga",
        "hero": "lum-hero-yoga.jpg",
        "blurb": "A short sequence, then a max-hold clock per pose. Personal bests, badges, XP. Stop if anything hurts. Not a studio class.",
        "path": "/yoga",
        "cta": "Open yoga holds",
        "points": [
            "Count-up timer for your longest hold",
            "English and Sanskrit — including Ananda Balasana",
            "Sequences: stress, hips, morning, evening, spine",
        ],
    },
    {
        "file": "conversation.html",
        "kicker": "Speech",
        "title": "Conversation",
        "hero": "lum-hero-conversation.jpg",
        "blurb": "Sixty seconds out loud. Asking, selling, boundaries, listening, repair. A path of speech. Not a personality test.",
        "path": "/persuasion",
        "cta": "Open conversation",
        "points": [
            "Eight decks, including listening and repair",
            "Gated chapters on ask, sell, boundary, consent",
            "No score for charm",
        ],
    },
    {
        "file": "psychic.html",
        "kicker": "Inner",
        "title": "Psychic training",
        "hero": "lum-hero-esp.jpg",
        "blurb": "Learn where psychic practice comes from, how the methods work, and how to test yourself fairly against chance.",
        "path": "/psychic",
        "cta": "Open psychic training",
        "points": [
            "Seven chapters with home exercises",
            "A guessing drill for colors, shapes and digits",
            "A four-week practice plan",
        ],
    },
    {
        "file": "mediumship.html",
        "kicker": "Inner",
        "title": "Mediumship training",
        "hero": "lum-hero-conversation.jpg",
        "blurb": "Evidence sittings. You do not have to believe in spirits. You do have to keep a protocol. Grief is in the room. Not a show.",
        "path": "/mediumship",
        "cta": "Open mediumship",
        "points": [
            "Chapters on evidence, grief, controls, aftercare",
            "Eight-minute sitting sheet: name, object, one specific",
            "Empty boxes are honest",
        ],
    },
    {
        "file": "christos.html",
        "kicker": "Inner",
        "title": "Christos",
        "hero": "lum-hero-meditation.jpg",
        "blurb": "What “anointed” meant in Greek and Hebrew, how churches use chrism, and the later spine story — then a twelve-minute watch.",
        "path": "/christos",
        "cta": "Open Christos",
        "points": [
            "The word, the temple and the churches, Gospel of Philip",
            "Indian channel map vs modern overlay",
            "A watch you can log",
        ],
    },
    {
        "file": "dreams.html",
        "kicker": "Inner",
        "title": "Dreams",
        "hero": "lum-hero-meditation.jpg",
        "blurb": "A nightly staircase. Gates in order. The last mark is lucid dreaming — noticing, while asleep, that you are dreaming. Sleep first. Not a clinic.",
        "path": "/dreams",
        "cta": "Open the dream path",
        "points": [
            "Gates in order, recall before lucidity",
            "Every night: evening sentence, morning line",
            "Signs you actually meet, and checks you mean",
        ],
    },
    {
        "file": "puzzles.html",
        "kicker": "Mind",
        "title": "Puzzles",
        "hero": "lum-hero-memory.jpg",
        "blurb": "Two pattern sets in the family of IQ items. Not a licensed exam, not a diagnosis. Finishing a set writes XP toward your degree of light.",
        "path": "/puzzles",
        "cta": "Open the puzzle sets",
        "points": [
            "Set A and Set B",
            "Number, letter, analogy, space, logic",
            "The ladder itself is on You",
        ],
    },
    {
        "file": "primer.html",
        "kicker": "Mind",
        "title": "House primer",
        "hero": "lum-hero-house.jpg",
        "blurb": "How the house works, in order. One login. Rooms for body, mind, inner work, law, and speech. Then go practice.",
        "path": "/primer",
        "cta": "Open the primer",
        "points": [
            "Eight gates: house, You, gates, body, mind, inner, speech and law, tonight",
            "A map, not the walk",
            "Degrees of light still live on You",
        ],
    },
    {
        "file": "attention.html",
        "kicker": "Mind",
        "title": "Attention",
        "hero": "lum-hero-meditation.jpg",
        "blurb": "Look at one ordinary thing for a minute. Write five facts a stranger could check. Not a vision school. Not surveillance.",
        "path": "/attention",
        "cta": "Open Attention",
        "points": [
            "Look, sound, or body as object",
            "Gated chapters, then a log",
            "Meditation is the seat; this is the object",
        ],
    },
    {
        "file": "loci.html",
        "kicker": "Mind",
        "title": "Memory palace",
        "hero": "lum-hero-memory.jpg",
        "blurb": "A place you know, used as a shelf. Walk ten stops, hide the images, recall. Not a cosmic map.",
        "path": "/loci",
        "cta": "Open the palace",
        "points": [
            "Your path, not a stolen video palace",
            "One sticky image per stop",
            "Memory next door still has span and names",
        ],
    },
    {
        "file": "tonight.html",
        "kicker": "Mind",
        "title": "Tonight",
        "hero": "lum-hero-house.jpg",
        "blurb": "The short list. Evening sentence, morning line, a sit, one object, one spoken minute. Do not tour the hub.",
        "path": "/tonight",
        "cta": "Open Tonight",
        "points": [
            "A checklist, not a new religion",
            "Links into Dreams, Meditation, Attention, Conversation",
            "The primer is the map if you are lost",
        ],
    },
]


ARTICLES = {
    "chess.html": """
    <h2>Why the other trainers fail</h2>
    <p>Search “blindfold chess trainer” and you get the same pile. A 2005 page. A chess.com puzzle with the pieces still sitting there. An app that asks “is e4 light or dark?” a thousand times and then has nowhere to go.</p>
    <p>They fail for four reasons.</p>
    <p><strong style="color:#eee9e1;">The board never leaves.</strong> If the pieces are on the screen, you are training your eyes and your mouse. Visualization is the skill of holding a position when nothing is drawn. A drill that shows the knight on d4 is not a visualization drill. It is a clicking drill with extra words.</p>
    <p><strong style="color:#eee9e1;">They stop at flashcards.</strong> Color of a square. Knight from g1. Maybe bishop diagonals. That is the first week of a real path, treated as the whole product. Nobody asks you to hear eight moves and then say what is on c3. Nobody makes you play a full game with the board gone.</p>
    <p><strong style="color:#eee9e1;">They have no ears.</strong> Over the board, blindfold chess is speech. Your opponent says “knight f3.” You update the picture. You answer. Trainers that never speak a move, and never force you to speak one back, are training a different sport.</p>
    <p><strong style="color:#eee9e1;">They are an island.</strong> Memory is a different subscription. Play is a different site. Scores die when you close the tab. Here Memory, chess, breath, and law share one login. The honor board is the house, not a chess-only leaderboard.</p>
    <h2>The path in the house</h2>
    <ol>
      <li>Name the color of a square with nothing on screen.</li>
      <li>Hear a square spoken, then tap it on an empty board — files and ranks as places, not letters.</li>
      <li>Who starts on each back-rank square.</li>
      <li>Tap every square a knight, bishop, rook, queen, or king attacks from a given origin. The origin is marked. The rest of the board is empty. You paint the rays.</li>
      <li>Hold a flash of four squares after they vanish.</li>
      <li>Hear a real line of moves. Name what is left on a square. That is reconstruction, which is the jump the flashcard apps never make.</li>
      <li>Play the computer with the pieces hidden. Speak or type SAN. Then play a person the same way when you are ready.</li>
    </ol>
    <p>That last step is the product. The rest exists so the last step is not a panic.</p>
    <h2>How to practice</h2>
    <p>Sixty-second rounds on the early steps. Do not grind color forever. When color is cheap, move to hearing squares. When knight rays are cheap, add bishop and rook the same day. Reconstruction is slower — one line, listen twice, then answer. Blind play against the computer at Beginner until you stop dropping pieces in the first ten moves.</p>
    <p>This page is the silo for search and for the argument. The drills themselves are in the house, on the same account as everything else.</p>
""",
    "memory.html": """
    <h2>What this room trains</h2>
    <p>Memory work here is not a trivia app. Digit span (forward and backward) is working memory. Name–face rounds use photos that match the name’s gender, because a mismatch is a bug, not a difficulty setting. Word lists and light grids are the same family: hold, then report.</p>
    <h2>How to use it</h2>
    <p>Short daily rounds beat weekend marathons. Post scores from You when you want them on the house board. XP is honor, not a prize race. The How to play copy in the room is the real instructions — if a control is dead, that is a bug, not a riddle.</p>
    <p>Chess vision in the other studio is a cousin of this work. Same login. Same ledger. Different pictures.</p>
""",
    "esp.html": """
    <h2>What this is (and is not)</h2>
    <p>Zener cards, four boxes, sealed impressions. You guess. We count. The interesting number is you versus chance over many rounds, not one lucky night. This is practice and a log, not a claim that you have powers, and not a lab that will publish a paper from your phone.</p>
    <h2>How to sit with it</h2>
    <p>Do a short deck. Do not stare until you invent a story. Record the hit rate. Come back. If the house board is on, post from You. Articles on method and history can grow on this slug; the drill stays in the house so the count is one count.</p>
""",
    "reaction.html": """
    <h2>The loop</h2>
    <p>Wait. The pad flashes. You tap. We show milliseconds. Times under 90 ms are thrown out — that is not superhuman, that is a misfire or a cheat of the start. This is an honor pad, not an esports anti-cheat stack.</p>
    <h2>Why it lives in the house</h2>
    <p>Guides and notes can rank on this page. The pad itself is in the house so a reaction score sits next to breath holds and chess XP on the same person, not in three cookies.</p>
""",
    "law.html": """
    <h2>True Law, not a slogan</h2>
    <p>This silo is public rules you can cite: constitutions, statutes, reported cases, and the old split between law and equity. It is literacy. It is not a membership, not a flag, and not advice for your facts. If you have a live dispute, that is a lawyer’s job.</p>
    <p>Common law is judge-made principle tied to facts and holdings. Equity is the conscience side — injunctions, specific performance, and the home of the trust. Trusts are equity’s most famous child, not a separate universe and not a synonym for equity. Procedure is how a claim actually moves. Contracts and property are the everyday private law most people mean when they say “the law.”</p>
    <h2>How the house uses it</h2>
    <p>Gates measure whether you read the lesson, not whether you hold office. The document desk opens after the trust-funding gate because a trust that is never funded is a speech. Start on foundations, then pick a branch.</p>
""",
    "free-law.html": """
    <p>This URL is the old name. The room is Law now — same literacy path, same “not legal advice.” Use <a href="/law/">/law/</a> as the hub, then common law, equity, and trusts.</p>
""",
    "trust-builders.html": """
    <h2>Trusts under equity</h2>
    <p>A trust is a relationship equity enforces: a settlor transfers property, a trustee holds it for a beneficiary. Parties have names. Funding is a real transfer of a real thing — a deed, an account retitled, a certificate assigned. Writing “I have a trust” on a page does not move the house.</p>
    <p>This is not a kit for hiding from courts or taxes. It is the shape of the device, in public language, with a desk in the house after you pass the funding gate. Not legal advice.</p>
""",
    "common-law.html": """
    <h2>Holdings, not slogans</h2>
    <p>Common law is the body of principle courts write when they decide cases. A holding is tied to facts. Dicta is the rest. Citing “the common law” as if it were a club that opts you out of statutes is a category error. Statutes sit with cases. Constitutions sit above both in the jurisdictions that have them.</p>
    <p>Read a case for the facts, the issue, the rule, and the result. Then you have something you can point at. The house drills that habit. Not legal advice.</p>
""",
    "equity.html": """
    <h2>Wider than trusts</h2>
    <p>Equity grew as the chancellor’s conscience next to the rigid common-law writs. Merged courts still do equity: they can order a person to do or not do a thing when damages are a poor fit. Trusts live here. So do laches, clean hands, specific performance, and the injunction.</p>
    <p>Calling equity “trusts” flattens the parent into the child. This page is the parent. Trust law is next door. Not legal advice.</p>
""",
    "meditation.html": """
    <h2>Arrive, stay, note</h2>
    <p>Most apps talk through the whole sit. That trains listening to a host, not sitting. This room is a timer with three labels. The first minute is arrive. The middle is stay. Thirty seconds at the end are for naming one true thing about the sit. Then a bell.</p>
    <p>It is not a lineage, not medical advice, and not a replacement for a teacher if you want one. It is a door you can walk through tonight, on the same login as breath and chess.</p>
""",
    "yoga.html": """
    <h2>Holds, not a class</h2>
    <p>Sequences you can finish: house short, stress land, hips, morning stand, evening down, stay, hamstrings, spine. Each shape has a cue and a clock. Skip anything that is not for your body today.</p>
    <p>Max holds is a second clock: it counts up until you come down. English names sit next to Sanskrit — Mountain · Tadasana, Happy baby · Ananda Balasana. Filter by purpose or by muscle. XP at the long marks. Stop if anything hurts. This is not yoga therapy and not an asana exam.</p>
""",
    "conversation.html": """
    <h2>Out loud</h2>
    <p>Reading a script in your head is not practice. Sixty seconds of speech is. Asking, selling, boundaries, listening, repair, silence, exit, and praise. The room does not grade warmth. It only gives you the next card, then a log of minutes you finished.</p>
    <p>A gated path sits next to the decks: how to ask, how to wait, how not to sell harm, how to end a talk. Consent if a live person is in the drill. Ambush coaching is not this room.</p>
""",
    "psychic.html": """
    <h2>What the course covers</h2>
    <p>It starts with the history: the mesmerists of the 1780s, the Society for Psychical Research, and J. B. Rhine's card tests at Duke. Then it teaches the methods people actually use, including the clairs, quieting the mind, Zener cards and remote viewing, each with an exercise you can do at home.</p>
    <p>You also learn how to read a score. A run of twenty-five Zener cards averages five hits by luck, and nine or more happens about once in twenty runs. One chapter covers cold reading, pendulums and memory, so you can tell a real surprise from an ordinary one. The last chapter is a four-week practice plan.</p>
    <h2>Is it proven?</h2>
    <p>No. Some laboratory results have been above chance, others have not held up, and most scientists remain unconvinced. The course gives you both sides and lets you test yourself.</p>
""",
    "mediumship.html": """
    <h2>Evidence, not a show</h2>
    <p>Spiritualist sitting means checkable statements — names, objects, private facts — that a sitter can confirm or deny. “A father figure with love” is performance. This page is the argument. The sitting sheet is in the house.</p>
    <p>You do not have to believe in spirits. You do have to close the sitting, keep a log, and refuse to guess a death. Grief is the floor. The house board is honor, not a prize for fake hits.</p>
""",
    "christos.html": """
    <h2>The word, then the rite, then the map</h2>
    <p>Christos is Greek for anointed. Mashiach is the Hebrew title the Septuagint rendered that way. Churches still put consecrated oil on skin. A later English pamphlet literature laid yoga channels onto that vocabulary until “oil” meant a rise in the spine. The house course keeps those three things separate, then offers a sit.</p>
""",
    "dreams.html": """
    <h2>Every night</h2>
    <p>Lucid dreaming here means you notice, while asleep, that you are dreaming. The house treats that as a skill of memory and attention: recall first, then reality checks, then a single evening sentence, then — if you want it — a gentle return to bed. Flying is not the first job. Staying is.</p>
    <p>Signs are glitches you actually meet: hands, text, a wrong house. Tap them when they show. Gates open in order. Nightmares that will not land belong with a living professional, not this slug. Degrees of light live on You.</p>
""",
    "puzzles.html": """
    <h2>A pattern test, named honestly</h2>
    <p>Number series, letter series, analogies, space, logic. That is the family of items used in IQ tests. We do not print an IQ number. We print hits out of a set. Set A is twelve. Set B is twenty-four. Chance is about a quarter.</p>
    <p>Finishing a set writes XP once. The degree of light — Ember through Crown — is the profile ladder on You, not a certificate from this puzzle.</p>
""",
    "primer.html": """
    <h2>A map, then a walk</h2>
    <p>The house is many rooms with one login and one ledger of light. The public site is for reading. The app is for play. A degree is 100 XP. Names run Ember through Crown on You. Light is not a rank over other people.</p>
    <p>If a room promises powers, a diagnosis, or a license, it is lying. Read the primer, then sit, or hold, or write a morning line. Collecting rooms without practice is a tour.</p>
""",
    "attention.html": """
    <h2>Look first</h2>
    <p>Psychic training logs a hunch before you look. Meditation is the seat. Attention is the object: a cup, a sound, the pressure of the chair. Sixty seconds. Five facts a stranger could check. No story, no medical scan, no stranger on a train.</p>
    <p>Tie it to a kettle or a door, the same hook as a dream check, with eyes open. If the minute makes you raw, stop.</p>
""",
    "loci.html": """
    <h2>A shelf you can walk</h2>
    <p>A memory palace is a place you know. Front door, hall, kitchen, a chair. Five to twelve stops. One sticky image per stop — large, silly, in contact with the furniture. Walk it the same day and the next morning.</p>
    <p>Do not steal a video mansion. Do not encode other people’s shame. Do not store passwords you cannot afford to leak. Memory next door still has digit span and names.</p>
""",
    "tonight.html": """
    <h2>Do not tour the hub</h2>
    <p>Tonight is a short list. Evening sentence. Morning line. A sit. One object. One spoken minute. Evening yoga if the body wants a down sequence. The primer if you are lost.</p>
    <p>A streak of one honest night beats a screenshot of every studio. Degrees of light still live on You.</p>
""",
    "breathwork.html": """
    <h2>Rhythm, hold, test, log</h2>
    <p>The studio is pattern work (box, coherent, sleep waves), holds, and tests like BOLT and a simple CO₂ protocol. None of this is a medical device. If you are pregnant, dizzy, or told not to change how you breathe, that is a doctor, not this page.</p>
    <p>Read here. Practice in the house so minutes and streaks sit on the same account as Memory and chess. The How to play / How to sit copy in the studio is the instruction set — follow that, not a random forum protocol.</p>
""",
}


def page(p):
    items = "".join(f"<li>{x}</li>" for x in p["points"])
    extra = ""
    if p["file"] == "law.html":
        extra = """
    <h2>Branches</h2>
    <ul>
      <li><a href="/common-law/">Common law</a></li>
      <li><a href="/equity/">Equity</a> (parent of trusts, not a synonym)</li>
      <li><a href="/trust-builders/">Trust law</a></li>
    </ul>
"""
    article = ARTICLES.get(p["file"], "")
    href = APP + p["path"] + "?from=/" + p["file"].replace(".html", "")
    hero = f"{IMG}/{p['hero']}"
    return f"""<!-- wp:html -->
<style>
#right-sidebar, #left-sidebar, #secondary, .widget-area {{ display: none !important; width: 0 !important; }}
body.right-sidebar #primary, body.left-sidebar #primary, #primary.content-area, .content-area {{
  width: 100% !important; max-width: 100% !important; float: none !important;
}}
.lum-silo, .lum-silo * {{ box-sizing: border-box; }}
.lum-silo {{
  font-family: Georgia, "Times New Roman", serif;
  color: #161410; background: #f6f1e8;
  width: 100vw; max-width: 100vw; margin-left: calc(50% - 50vw); margin-right: calc(50% - 50vw);
}}
.lum-silo a {{ text-decoration: underline; text-underline-offset: 3px; }}
.lum-silo a[href] {{ color: #3d36a8; }}
.lum-silo-hero {{
  min-height: min(52vh, 480px);
  display: flex; align-items: flex-end;
  background-color: #161410;
  background-image: linear-gradient(180deg, rgba(22,20,16,.2) 0%, rgba(22,20,16,.82) 100%), url("{hero}");
  background-size: cover;
  background-position: center;
}}
.lum-silo-wrap {{ width: min(720px, calc(100% - 40px)); margin: 0 auto; padding: 48px 0 80px; }}
.lum-silo-hero .lum-silo-wrap {{ padding: 80px 0 44px; }}
.lum-silo h1 {{ font-weight: 600; letter-spacing: -.03em; font-size: clamp(36px,5.5vw,52px); margin: 8px 0 14px; color: #fff; font-family: ui-sans-serif, system-ui, sans-serif; }}
.lum-silo h2 {{ font-weight: 650; font-size: 22px; margin: 36px 0 12px; color: #161410; font-family: ui-sans-serif, system-ui, sans-serif; }}
.lum-silo h3 {{ font-weight: 650; font-size: 18px; margin: 24px 0 8px; color: #161410; font-family: ui-sans-serif, system-ui, sans-serif; }}
.lum-silo p, .lum-silo li {{ color: #2a261f; line-height: 1.7; font-size: 18px; }}
.lum-silo ul, .lum-silo ol {{ padding-left: 1.2em; }}
.lum-silo-hero p {{ color: #f6f1e8 !important; font-family: ui-sans-serif, system-ui, sans-serif; }}
.lum-go {{
  display: inline-flex; background: #3d36a8; color: #fff !important; font-weight: 700;
  letter-spacing: .04em; text-transform: uppercase; font-size: 13px; border-radius: 8px; padding: 14px 22px; margin-top: 8px;
  text-decoration: none !important; font-family: ui-sans-serif, system-ui, sans-serif;
}}
</style>
<div class="lum-silo">
  <div class="lum-silo-hero">
    <div class="lum-silo-wrap">
      <p style="letter-spacing:.18em;text-transform:uppercase;font-size:12px;font-weight:700;color:#fff;margin:0;font-family:ui-sans-serif,system-ui,sans-serif;">{p["kicker"]}</p>
      <h1>{p["title"]}</h1>
      <p style="color:#f6f1e8;max-width:36em;font-size:19px;">{p["blurb"]}</p>
      <p><a class="lum-go" href="{href}">{p["cta"]}</a></p>
    </div>
  </div>
  <div class="lum-silo-wrap" style="padding-top:8px;">
    <h2>In this room</h2>
    <ul>{items}</ul>
    {extra}
    {article}
    <p style="margin-top:28px;"><a class="lum-go" href="{href}">{p["cta"]}</a></p>
  </div>
</div>
<!-- /wp:html -->
"""


out = Path(__file__).resolve().parent
for p in PAGES:
    (out / p["file"]).write_text(page(p))
    print("wrote", p["file"])
