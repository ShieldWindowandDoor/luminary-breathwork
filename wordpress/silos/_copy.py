"""Copy for the WordPress room pages. Say what a thing is. One disclaimer lives in the site footer."""

PAGES = [
    {
        "file": "chess.html", "kicker": "Mind", "title": "Chess", "hero": "lum-hero-chess.jpg",
        "blurb": "Learn to play chess without looking at the board. You start with single squares, work up to following a whole game by ear, then play one with the pieces hidden.",
        "path": "/chess", "cta": "Open chess training",
        "points": ["Seven steps, from single squares to a full game", "Practice on an empty board and by listening to moves", "Play the computer or a friend with the pieces hidden"],
    },
    {
        "file": "esp.html", "kicker": "Mind", "title": "ESP practice", "hero": "lum-hero-esp.jpg",
        "blurb": "Test yourself with Zener cards, a four-box guessing game and hidden images. The app keeps count and compares your hits with chance.",
        "path": "/esp", "cta": "Open ESP practice",
        "points": ["Zener cards: circle, cross, waves, square, star", "Four boxes: pick the one holding the target", "Hidden images: write your impressions, then see the picture"],
    },
    {
        "file": "reaction.html", "kicker": "Mind", "title": "Reaction time", "hero": "lum-hero-reaction.jpg",
        "blurb": "Wait for the flash, tap as fast as you can and see your time in milliseconds.",
        "path": "/reaction", "cta": "Test your reaction time",
        "points": ["Results in milliseconds", "Your best time is saved", "Post your score to the leaderboard"],
    },
    {
        "file": "law.html", "kicker": "True Law", "title": "Law", "hero": "lum-hero-law.jpg",
        "blurb": "Learn how law works: where it comes from, how courts use it, and how to read a case, a contract or a trust for yourself.",
        "path": "/law", "cta": "Open the law course",
        "points": ["Foundations first, then choose a branch", "Common law, equity, trusts, procedure, contracts and property", "Short lessons, each with a few questions"],
    },
    {
        "file": "free-law.html", "kicker": "True Law", "title": "Law", "hero": "lum-hero-law.jpg",
        "blurb": "Free Law has a new name and a bigger home. Everything is now in the Law room.",
        "path": "/law", "cta": "Open the law course",
        "points": ["Common law, equity and trusts", "Procedure, contracts and property", "Short lessons, each with a few questions"],
    },
    {
        "file": "trust-builders.html", "kicker": "True Law", "title": "Trust law", "hero": "lum-hero-trust.jpg",
        "blurb": "How a trust works, who is involved, and what it takes to move property into one.",
        "path": "/law/trusts", "cta": "Open the trust course",
        "points": ["The settlor, the trustee and the beneficiary", "How property gets into a trust", "A desk for studying trust documents"],
    },
    {
        "file": "common-law.html", "kicker": "True Law", "title": "Common law", "hero": "lum-hero-law.jpg",
        "blurb": "Law built up by judges, one case at a time. Learn how precedent works and how to read a decision.",
        "path": "/law/common", "cta": "Open the common law course",
        "points": ["Where common law came from", "How one case controls the next", "How to find the rule in a decision"],
    },
    {
        "file": "equity.html", "kicker": "True Law", "title": "Equity", "hero": "lum-hero-trust.jpg",
        "blurb": "The branch of law built on fairness. Equity gave us injunctions, specific performance and the trust.",
        "path": "/law/equity", "cta": "Open the equity course",
        "points": ["Why England had two court systems", "Court orders that go beyond money", "The maxims judges still quote"],
    },
    {
        "file": "breathwork.html", "kicker": "Body", "title": "Breathwork", "hero": "lum-hero-breathwork.jpg",
        "blurb": "Guided breathing patterns to calm down, focus or fall asleep, plus breath holds and tests that show your progress.",
        "path": "/breathwork", "cta": "Open breathwork",
        "points": ["Box breathing, coherent breathing and sleep patterns", "Breath holds with a timer", "Tests and a log of every session"],
    },
    {
        "file": "meditation.html", "kicker": "Mind", "title": "Meditation", "hero": "lum-hero-meditation.jpg",
        "blurb": "A quiet timer with a bell, short lessons on how to sit, and a log of your practice.",
        "path": "/meditation", "cta": "Start a sit",
        "points": ["Sits of five, ten, fifteen or twenty minutes", "Lessons you can finish in a few minutes", "A log of every sit"],
    },
    {
        "file": "yoga.html", "kicker": "Body", "title": "Yoga", "hero": "lum-hero-yoga.jpg",
        "blurb": "Short sequences for stress, hips, mornings and sleep, plus a timer for your longest hold in each pose.",
        "path": "/yoga", "cta": "Open yoga",
        "points": ["Sequences for stress, hips, hamstrings, spine, morning and evening", "Pose names in English and Sanskrit", "Personal bests and badges for long holds"],
    },
    {
        "file": "conversation.html", "kicker": "Speech", "title": "Conversation", "hero": "lum-hero-conversation.jpg",
        "blurb": "Practice hard conversations out loud, one minute at a time: asking, selling, setting a boundary, listening and making up after a fight.",
        "path": "/persuasion", "cta": "Open conversation practice",
        "points": ["Eight sets of practice cards", "One minute out loud per card", "Lessons on asking, boundaries, listening and apologies"],
    },
    {
        "file": "psychic.html", "kicker": "Inner", "title": "Psychic training", "hero": "lum-hero-esp.jpg",
        "blurb": "Learn where psychic practice comes from, how the methods work, and how to test yourself fairly against chance.",
        "path": "/psychic", "cta": "Open psychic training",
        "points": ["Seven chapters with home exercises", "A guessing drill for colors, shapes and digits", "A four-week practice plan"],
    },
    {
        "file": "mediumship.html", "kicker": "Inner", "title": "Mediumship training", "hero": "lum-hero-conversation.jpg",
        "blurb": "How mediums work, how a sitting is run, and how to give details a sitter can check.",
        "path": "/mediumship", "cta": "Open mediumship training",
        "points": ["Lessons on evidence, grief and closing a sitting", "An eight-minute practice sitting", "A sheet to record names, objects and details"],
    },
    {
        "file": "christos.html", "kicker": "Inner", "title": "Christos", "hero": "lum-hero-meditation.jpg",
        "blurb": "What “anointed” meant in Hebrew and Greek, how churches use holy oil, and where the idea of an oil in the spine came from.",
        "path": "/christos", "cta": "Open Christos",
        "points": ["The word, the temple and the early churches", "The Gospel of Philip and the Gnostics", "A twelve-minute guided sit"],
    },
    {
        "file": "dreams.html", "kicker": "Inner", "title": "Dreams", "hero": "lum-hero-meditation.jpg",
        "blurb": "Remember your dreams, spot the signs that you are dreaming, and learn to wake up inside one.",
        "path": "/dreams", "cta": "Open dream training",
        "points": ["A dream journal you fill in each morning", "Dream signs and reality checks", "Lessons that build up to lucid dreaming"],
    },
    {
        "file": "puzzles.html", "kicker": "Mind", "title": "Puzzles", "hero": "lum-hero-memory.jpg",
        "blurb": "Number series, letter patterns, analogies, shapes and logic, in the style of classic IQ questions.",
        "path": "/puzzles", "cta": "Open the puzzles",
        "points": ["Set A: twelve questions", "Set B: twenty-four questions", "Your score at the end"],
    },
    {
        "file": "primer.html", "kicker": "Mind", "title": "Start here", "hero": "lum-hero-house.jpg",
        "blurb": "New to Luminaries? See what is here, choose where to begin, and make one free account for everything.",
        "path": "/primer", "cta": "Take the tour",
        "points": ["What each room teaches", "How levels and scores work", "A simple daily routine"],
    },
    {
        "file": "attention.html", "kicker": "Mind", "title": "Attention", "hero": "lum-hero-meditation.jpg",
        "blurb": "Train your focus one minute at a time. Look closely at an ordinary object, then write down five things you saw.",
        "path": "/attention", "cta": "Open attention training",
        "points": ["Practice with sight, sound or touch", "One minute per round", "A log of what you noticed"],
    },
    {
        "file": "loci.html", "kicker": "Mind", "title": "Memory palace", "hero": "lum-hero-memory.jpg",
        "blurb": "Remember a list by placing each item along a route you know well, such as the rooms of your home.",
        "path": "/loci", "cta": "Open the memory palace",
        "points": ["Build a route with ten stops", "Put one vivid picture at each stop", "Walk it back in your head and check your recall"],
    },
]

ARTICLES = {
    "chess.html": """
    <h2>The seven steps</h2>
    <ol>
      <li>Say whether a square is light or dark with your eyes closed.</li>
      <li>Hear a square, then tap it on an empty board.</li>
      <li>Learn which piece starts on each square of the back row.</li>
      <li>Tap every square a knight, bishop, rook, queen or king can reach.</li>
      <li>See four squares flash, then point to them from memory.</li>
      <li>Listen to a run of moves, then say which piece is standing on a square.</li>
      <li>Play the computer with the pieces hidden, then play a friend the same way.</li>
    </ol>
    <h2>How to practice</h2>
    <p>Play one-minute rounds. When a step feels easy, move on to the next. Listening to moves is the hardest jump, so hear each line twice before you answer. Start against the computer on Beginner and stay there until you can get through ten moves without losing track of a piece.</p>
""",
    "esp.html": """
    <h2>How the tests work</h2>
    <p>Zener cards have five symbols, so a pure guess is right one time in five. Over 25 cards that averages five hits. The four-box game averages one hit in four. The app shows your score beside those averages.</p>
    <p>Small samples swing a lot. Someone guessing will still hit nine or more out of 25 about once in twenty runs. Play many rounds and watch your average.</p>
    <h2>How to run a session</h2>
    <p>Sit somewhere quiet. Take the first symbol that comes to mind and lock it in. Keep sessions to about ten minutes, and count every round you play.</p>
""",
    "reaction.html": """
    <h2>What is a good time?</h2>
    <p>Most adults land between 200 and 300 milliseconds on a simple tap test. Your phone or screen adds a little delay, so compare your scores on the same device. Anything under 90 milliseconds counts as an early tap and is thrown out.</p>
    <h2>How to get faster</h2>
    <p>Rest your finger on the pad and watch the center. Sleep, caffeine and time of day all change your score. Take ten tries and look at the middle one.</p>
""",
    "law.html": """
    <h2>Where law comes from</h2>
    <p>Constitutions set the framework. Legislatures write statutes. Judges decide cases, and those decisions guide later ones. When you hear a legal claim, ask which of the three it comes from and look it up.</p>
    <h2>Common law and equity</h2>
    <p>England once had two sets of courts. Common law courts mostly awarded money. The court of equity could order a person to act or to stop. Most American courts now do both, and the trust grew out of the equity side.</p>
    <h2>How the course works</h2>
    <p>Start with foundations, then choose a branch. Each lesson ends with a few questions. After the trust funding lesson you can open the document desk and study sample papers.</p>
""",
    "free-law.html": """
    <p>Start at the <a href="/law/">Law page</a>, or go straight to <a href="/common-law/">common law</a>, <a href="/equity/">equity</a> or <a href="/trust-builders/">trust law</a>.</p>
""",
    "trust-builders.html": """
    <h2>The three roles</h2>
    <p>The settlor puts property into the trust. The trustee holds and manages it. The beneficiary receives the benefit. One person can fill more than one role, and the trustee has a legal duty to follow the terms and act for the beneficiary.</p>
    <h2>Funding a trust</h2>
    <p>A trust controls only the property that has been moved into it. For a house, that means a new deed. For a bank account, it means changing the name on the account. Forgetting this step is one of the most common trust mistakes.</p>
""",
    "common-law.html": """
    <h2>How precedent works</h2>
    <p>When a court decides a case, the rule it needed to reach that result is called the holding. Lower courts in the same system follow it when similar facts come up. Other comments in the opinion are called dicta. Judges may find them persuasive.</p>
    <h2>How to read a case</h2>
    <p>Write down four things: what happened, the legal question, the rule the court used, and the result. With those four lines you can explain almost any decision to someone else.</p>
""",
    "equity.html": """
    <h2>Why equity exists</h2>
    <p>The old common law courts had strict forms and usually offered only money. People with a fair claim and no remedy asked the king for help, and he sent them to his chancellor. Those decisions grew into a court of its own.</p>
    <h2>What equity can do</h2>
    <p>An injunction orders someone to act or to stop. Specific performance makes a party carry out a contract, most often for land. Rescission cancels a deal made through fraud or mistake. Trusts are enforced here too.</p>
    <h2>Maxims worth knowing</h2>
    <p>“He who comes into equity must come with clean hands.” “Equity regards as done that which ought to be done.” Judges still quote both.</p>
""",
    "meditation.html": """
    <h2>How a sit works</h2>
    <p>Choose a length and sit comfortably. Use the first minute to settle. Then rest your attention on your breath. When your mind wanders, notice it and come back. In the last thirty seconds, name one thing you noticed. The bell ends the sit.</p>
    <h2>If your mind will not settle</h2>
    <p>Everyone’s mind wanders. Coming back is the exercise. Try counting breaths from one to ten and starting again. Five minutes a day is a good place to begin.</p>
""",
    "yoga.html": """
    <h2>Sequences</h2>
    <p>Pick one by how you feel: stress, tight hips, hamstrings, a stiff back, waking up or winding down. Each pose has a short cue and a timer that moves you along.</p>
    <h2>Longest holds</h2>
    <p>Choose a pose and start the clock. It counts up until you come out, and your best time is saved. You earn badges at the long marks. Breathe steadily, and come out if you feel pain.</p>
""",
    "conversation.html": """
    <h2>Why out loud</h2>
    <p>Rehearsing in your head hides the hard parts. Saying the words shows you where you ramble, apologize or go quiet. A minute is long enough to find that and short enough to repeat.</p>
    <h2>How to use the cards</h2>
    <p>Pick a card, press the timer and talk. Then do the same card again, shorter. The decks cover asking, selling, boundaries, listening, repair, silence, leaving and praise.</p>
""",
    "psychic.html": """
    <h2>What the course covers</h2>
    <p>It starts with the history: the mesmerists of the 1780s, the Society for Psychical Research, and J. B. Rhine’s card tests at Duke. Then it teaches the methods people use, including the clairs, quieting the mind, Zener cards and remote viewing, each with an exercise you can do at home.</p>
    <p>You also learn how to read a score. A run of twenty-five Zener cards averages five hits by luck, and nine or more happens about once in twenty runs. One chapter covers cold reading, pendulums and memory, so you can tell a real surprise from an ordinary one. The last chapter is a four-week practice plan.</p>
    <h2>What does the research say?</h2>
    <p>Results are mixed. Some laboratories have reported scores above chance, others failed to repeat them, and most scientists remain unconvinced. The course gives you both sides and lets you test yourself.</p>
""",
    "mediumship.html": """
    <h2>What good evidence looks like</h2>
    <p>Strong details are ones a sitter can check: a name, how the person was related, an object they kept, a habit, a private family story. “He loved you very much” fits almost anyone. “He kept a red toolbox under the stairs” can be right or wrong.</p>
    <h2>A practice sitting</h2>
    <p>Set the timer for eight minutes. Write what comes to you under name, relationship, object, senses and one specific detail. Leave a box empty if nothing comes. Then ask your sitter to mark each line, and close the sitting.</p>
    <h2>Working with grief</h2>
    <p>People often come to a sitting because they have lost someone. Speak gently, ask permission, and give them time afterward.</p>
""",
    "christos.html": """
    <h2>The word</h2>
    <p>Christos is Greek for “anointed.” It translates the Hebrew mashiach, or messiah, the title for a king or priest marked with holy oil. Early Christians used it for Jesus, and over time the title became part of his name.</p>
    <h2>The oil</h2>
    <p>Catholic and Orthodox churches still bless a perfumed oil called chrism and use it at baptism, confirmation and ordination. The Gospel of Philip, a Gnostic text found in Egypt in 1945, ranks chrism above baptism.</p>
    <h2>The oil in the spine</h2>
    <p>Writers in the early 1900s joined the word to ideas from yoga and described a sacred oil rising along the spine. The course covers all three traditions and ends with a guided sit.</p>
""",
    "dreams.html": """
    <h2>Start with recall</h2>
    <p>Keep a journal by the bed. When you wake, stay still for a moment and write down whatever you have, even one image. Most people remember more within a week or two.</p>
    <h2>Then look for signs</h2>
    <p>Dreams repeat themselves. You may keep finding yourself back at school, or see text that changes when you look twice. Pick a sign from your journal and ask “Am I dreaming?” whenever you meet it during the day.</p>
    <h2>Then go lucid</h2>
    <p>As you fall asleep, repeat: “Next time I am dreaming, I will know I am dreaming.” When it works, stay calm, look at your hands and touch something nearby. That helps the dream last.</p>
""",
    "puzzles.html": """
    <h2>What is in each set</h2>
    <p>Set A has twelve questions and takes about ten minutes. Set B has twenty-four and gets harder. Both mix number series, letter series, analogies, shapes and logic. Guessing gets about one in four.</p>
    <h2>Tips</h2>
    <p>For number series, write down the gaps between the numbers. For analogies, say the link as a sentence: “A glove goes on a hand.” For shapes, follow one feature at a time.</p>
""",
    "primer.html": """
    <h2>Pick a starting point</h2>
    <ul>
      <li><strong>To calm down:</strong> <a href="/breathwork/">Breathwork</a> or <a href="/meditation/">Meditation</a></li>
      <li><strong>To sharpen your mind:</strong> <a href="/memory/">Memory</a>, <a href="/chess/">Chess</a> or <a href="/puzzles/">Puzzles</a></li>
      <li><strong>To explore:</strong> <a href="/dreams/">Dreams</a>, <a href="/psychic/">Psychic training</a> or <a href="/christos/">Christos</a></li>
      <li><strong>To speak better:</strong> <a href="/conversation/">Conversation</a></li>
      <li><strong>To understand law:</strong> <a href="/law/">Law</a></li>
    </ul>
    <h2>One account</h2>
    <p>Sign in once and every room saves to the same profile. Practice and lessons earn points, and every 100 points is a new level.</p>
""",
    "attention.html": """
    <h2>How to do it</h2>
    <p>Pick something ordinary, such as a cup. Look at it for sixty seconds. Then look away and write five things anyone could check: a chip on the rim, the direction of the handle, where the light falls.</p>
    <h2>Make it harder</h2>
    <p>Switch to sound and find the nearest and farthest noise. Switch to touch and describe the pressure of your chair. When your mind drifts, bring it back and keep going.</p>
""",
    "loci.html": """
    <h2>How it works</h2>
    <p>You already know the way through your own home. The method uses that route as storage. Choose stops in a fixed order, such as the front door, the hall and the kitchen, and put one item from your list at each.</p>
    <h2>Make the pictures stick</h2>
    <p>Big, funny and moving pictures last longest. For milk, imagine it pouring out of the letterbox. Walk the route once right away, once that evening and once the next morning.</p>
""",
    "breathwork.html": """
    <h2>Which pattern to choose</h2>
    <ul>
      <li><strong>To calm down:</strong> breathe out for longer than you breathe in.</li>
      <li><strong>To focus:</strong> box breathing, with four equal counts in, hold, out and hold.</li>
      <li><strong>Every day:</strong> coherent breathing at about six breaths a minute.</li>
      <li><strong>To sleep:</strong> slow waves with a long, soft exhale.</li>
    </ul>
    <h2>Tests</h2>
    <p>The BOLT test times how long you can comfortably pause after a normal exhale. The carbon dioxide test times one slow exhale. Take either once a week and watch the trend.</p>
    <h2>Stay safe</h2>
    <p>Practice sitting or lying down, away from water and never while driving. Stop if you feel faint. Check with your doctor first if you are pregnant or have a heart, lung or seizure condition.</p>
""",
}
