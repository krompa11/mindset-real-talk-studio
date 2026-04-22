const STORAGE_KEY = "mrt-content-studio-saved";

const TOPICS = [
  {
    key: "bindungsangst",
    aliases: ["bindungsangst", "naeheangst", "fear of intimacy", "avoidant"],
    bestFormat: "Reel",
    de: {
      name: "Bindungsangst",
      hooks: [
        "Manche Menschen wollen Liebe, bis sie sich sicher anfuehlt.",
        "Du sehnst dich nach Naehe und gehst genau dann auf Abstand, wenn sie echt wird.",
        "Bindungsangst klingt selten laut. Oft klingt sie nur wie Rueckzug.",
      ],
      hardHooks: [
        "Wenn Naehe dich stresst, ist das kein Desinteresse. Es ist ein Muster.",
        "Du sagst, du willst Liebe. Warum fliehst du dann, sobald sie sicher wird?",
      ],
      emotionalHooks: [
        "Vielleicht fehlt dir keine Liebe. Vielleicht fuehlt sie sich nur nicht sicher an.",
        "Es tut weh, sich nach Naehe zu sehnen und genau davor Angst zu haben.",
      ],
      viralHooks: [
        "Das ist der Moment, in dem Bindungsangst jede echte Verbindung sabotiert.",
        "Viele nennen es Unklarheit. In Wahrheit ist es Angst vor echter Naehe.",
      ],
      surface: "Unabhaengigkeit oder gemischte Signale",
      pattern:
        "Naehe suchen, kurz auftauen und dann wieder emotional zumachen",
      root:
        "dein Nervensystem verbindet echte Naehe mit Kontrollverlust und moeglicher Verletzung",
      truth:
        "Nicht jede Distanz ist Kaelte. Oft ist sie ungelernte Sicherheit.",
      healing:
        "Heilung beginnt, wenn du Sicherheit nicht mehr mit Langeweile verwechselst.",
      falseBelief:
        "du musst frueh genug dichtmachen, bevor dich jemand wirklich beruehrt",
      imageIdeas: [
        "Schwarz-weisses Portraet am Fenster mit goldener Lichtkante im Gesicht",
        "Unscharfes Paar mit Distanz im dunklen Raum, feine goldene Linien im Hintergrund",
        "Einzelperson im Spiegel, viel schwarzer Negativraum, elegante Serifenschrift",
      ],
      videoIdeas: [
        "Langsamer Blick aus dem Fenster, dunkles B-Roll, weisse Typo und goldene Akzente",
        "Close-ups von Haenden, die sich fast beruehren und wieder loesen",
        "Cinematic Walk bei Nacht mit Reflexionen in Schwarz und Gold",
      ],
      keywords: [
        "Bindungsangst",
        "Naeheangst",
        "emotionale Muster",
        "Nervensystem",
        "Heilung",
        "Beziehungen",
      ],
      hashtags: [
        "#bindungsangst",
        "#emotionaleheilung",
        "#beziehungsmuster",
        "#nervensystem",
        "#mindsetrealtalk",
      ],
    },
    en: {
      name: "Fear of intimacy",
      hooks: [
        "Some people want love until it starts feeling safe.",
        "You crave closeness and pull away the second it becomes real.",
        "Fear of intimacy rarely sounds loud. Most of the time it sounds like distance.",
      ],
      hardHooks: [
        "If closeness stresses you out, that is not indifference. It is a pattern.",
        "You say you want love. Why do you disappear when it finally feels safe?",
      ],
      emotionalHooks: [
        "Maybe love is not missing. Maybe it just never felt safe in your body.",
        "It hurts when the thing you crave most is the thing that scares you most.",
      ],
      viralHooks: [
        "This is the moment fear of intimacy sabotages real connection.",
        "Many call it mixed signals. Often it is just fear of real closeness.",
      ],
      surface: "independence or mixed signals",
      pattern: "moving toward closeness and shutting down right after it feels real",
      root:
        "your nervous system links intimacy to loss of control and possible pain",
      truth: "Not every cold reaction is a lack of love. Sometimes it is unlearned safety.",
      healing: "Healing starts when safety no longer feels boring to you.",
      falseBelief: "you need to close down before someone can truly reach you",
      imageIdeas: [
        "Black and white portrait by a window with a slim gold light edge",
        "Blurred couple framed apart in a dark room with thin gold lines",
        "Solo mirror shot with heavy black negative space and elegant serif text",
      ],
      videoIdeas: [
        "Slow window gaze with dark cinematic B-roll and white type over gold accents",
        "Close-ups of hands almost touching and then slipping apart",
        "Night walk with reflective city lights and moody contrast",
      ],
      keywords: [
        "fear of intimacy",
        "avoidant attachment",
        "nervous system",
        "relationship patterns",
        "healing",
        "emotional closeness",
      ],
      hashtags: [
        "#fearofintimacy",
        "#attachmentpatterns",
        "#emotionalhealing",
        "#nervoussystem",
        "#mindsetrealtalk",
      ],
    },
  },
  {
    key: "emotionale-unerreichbarkeit",
    aliases: [
      "emotionale unerreichbarkeit",
      "emotional unavailable",
      "unerreichbarkeit",
      "emotional inaccessible",
    ],
    bestFormat: "Karussell",
    de: {
      name: "Emotionale Unerreichbarkeit",
      hooks: [
        "Nicht jeder, der Interesse zeigt, ist auch emotional verfuegbar.",
        "Manche Menschen geben dir Aufmerksamkeit, aber nie echte Naehe.",
        "Emotionale Unerreichbarkeit fuehlt sich oft wie Hoffnung in Dauerschleife an.",
      ],
      hardHooks: [
        "Wenn jemand nur auftaucht, wenn es ihm passt, ist das keine Tiefe. Das ist Distanz.",
        "Halbe Verfuegbarkeit ist kein Luxusproblem. Sie zerstoert Vertrauen.",
      ],
      emotionalHooks: [
        "Es ist schmerzhaft, wenn jemand deinen Herzraum oeffnet, aber nie wirklich bleibt.",
        "Du kannst jemanden vermissen und trotzdem spueren, dass er dich nie wirklich gesehen hat.",
      ],
      viralHooks: [
        "Der gefaehrlichste Beziehungstyp wirkt interessiert und bleibt trotzdem unerreichbar.",
        "Warum emotionale Unerreichbarkeit sich so sehr wie Chemie anfuehlt.",
      ],
      surface: "Coolness, Fokus auf Arbeit oder schwer greifbare Unklarheit",
      pattern:
        "nahe kommen, Hoffnung ausloesen und dann wieder auf emotionalen Abstand schalten",
      root:
        "echte Verletzlichkeit fuehlt sich fuer diese Dynamik wie Risiko und Kontrollverlust an",
      truth:
        "Verfuegbarkeit zeigt sich nicht in Worten, sondern in emotionaler Konstanz.",
      healing:
        "Heilung heisst, leere Zwischenraeume nicht mehr mit Fantasie zu fuellen.",
      falseBelief:
        "wenn du geduldig genug bist, wird die andere Person sich irgendwann oeffnen",
      imageIdeas: [
        "Person schaut auf ein stilles Handy in dunklem, edlem Setting",
        "Silhouette in einer Hotellobby mit goldenen Lichtpunkten und viel Schatten",
        "Leerer Stuhl gegen schwarze Wand mit weisser, klarer Statement-Typo",
      ],
      videoIdeas: [
        "Nahaufnahme auf Chatfenster, dann harter Cut zu leerem Raum",
        "Cinematic B-Roll einer Person im Fahrstuhl, Blick gesenkt, goldene Spiegelung",
        "Unscharfe Paar-Szene, bei der eine Person langsam aus dem Frame tritt",
      ],
      keywords: [
        "emotionale Unerreichbarkeit",
        "Verfuegbarkeit",
        "Beziehungsdynamik",
        "Hoffnung",
        "Selbstschutz",
        "psychologische Muster",
      ],
      hashtags: [
        "#emotionaleunerreichbarkeit",
        "#beziehungsdynamik",
        "#selbstwert",
        "#psychologie",
        "#mindsetrealtalk",
      ],
    },
    en: {
      name: "Emotional unavailability",
      hooks: [
        "Not everyone who shows interest is emotionally available.",
        "Some people give attention but never real closeness.",
        "Emotional unavailability feels like hope on repeat.",
      ],
      hardHooks: [
        "If someone only appears when it suits them, that is not depth. That is distance.",
        "Half-availability is not harmless. It quietly destroys trust.",
      ],
      emotionalHooks: [
        "It hurts when someone opens your heart but never truly stays.",
        "You can miss someone and still know they never really saw you.",
      ],
      viralHooks: [
        "The most confusing relationship dynamic looks interested and stays unreachable.",
        "Why emotional unavailability feels so much like chemistry.",
      ],
      surface: "coolness, work focus, or hard-to-read ambiguity",
      pattern: "coming close, sparking hope, then switching back to emotional distance",
      root: "real vulnerability feels risky and out of control for this dynamic",
      truth: "Availability is not words. It is emotional consistency.",
      healing: "Healing means you stop filling empty space with fantasy.",
      falseBelief: "if you are patient enough, they will finally open up",
      imageIdeas: [
        "Person staring at a silent phone in a dark luxury setup",
        "Silhouette in a hotel lobby with gold light points and deep shadows",
        "Empty chair against a black wall with sharp white statement text",
      ],
      videoIdeas: [
        "Close-up on a chat window followed by a hard cut to an empty room",
        "Cinematic elevator B-roll with lowered gaze and gold reflections",
        "Blurred couple scene where one person slowly leaves the frame",
      ],
      keywords: [
        "emotional unavailability",
        "consistency",
        "relationship dynamics",
        "hope loop",
        "self-protection",
        "patterns",
      ],
      hashtags: [
        "#emotionalunavailability",
        "#relationshippatterns",
        "#selfworth",
        "#psychology",
        "#mindsetrealtalk",
      ],
    },
  },
  {
    key: "selbstwert",
    aliases: ["selbstwert", "self-worth", "self worth", "selbstwert in beziehungen"],
    bestFormat: "Reel",
    de: {
      name: "Selbstwert in Beziehungen",
      hooks: [
        "Du bist nicht zu viel. Du warst nur oft bei Menschen, die dich nicht halten konnten.",
        "Niedriger Selbstwert klingt oft nicht wie Unsicherheit. Er klingt wie Selbstverrat.",
        "Wer sich selbst verliert, nennt Anpassung irgendwann Liebe.",
      ],
      hardHooks: [
        "Wenn du fuer Liebe deine Grenzen verlierst, ist es kein tieferes Fuehlen. Es ist Selbstverrat.",
        "Selbstwert sinkt nicht nur durch Ablehnung. Er sinkt auch durch zu viel Toleranz.",
      ],
      emotionalHooks: [
        "Es macht muede, immer stark zu wirken und sich innerlich trotzdem nicht genug zu fuehlen.",
        "Viele Menschen geben zu viel, weil sie hoffen, dadurch endlich sicher geliebt zu werden.",
      ],
      viralHooks: [
        "Der wahre Grund, warum du in Beziehungen so viel zu viel tolerierst.",
        "Selbstwert entscheidet, wen du anziehst und wen du trotzdem noch festhaeltst.",
      ],
      surface: "Anpassung, Overthinking und zu viel geben",
      pattern:
        "die eigenen Grenzen ignorieren, um nicht verlassen oder missverstanden zu werden",
      root:
        "dein Wert fuehlt sich an Bedingungen geknuepft statt an innere Stabilitaet",
      truth:
        "Echter Selbstwert zeigt sich dort, wo du dich nicht mehr beweisen musst.",
      healing:
        "Heilung beginnt, wenn du aufhoerst, fuer Liebe staendig Leistung zu bringen.",
      falseBelief:
        "du musst besonders geduldig, besonders lieb oder besonders stark sein, um gehalten zu werden",
      imageIdeas: [
        "Nahaufnahme eines ruhigen Gesichts im Goldlicht vor schwarzem Hintergrund",
        "Spiegelmotiv mit klarer weisser Typo und reduziertem Luxus-Look",
        "Person sitzt allein auf schwarzem Sofa, Licht faellt nur auf das Gesicht",
      ],
      videoIdeas: [
        "Slow-motion Spiegelblick mit leisen Kamerafahrten und goldener Schrift",
        "Ruhige B-Roll einer Person, die bewusst den Raum verlaesst und Haltung zeigt",
        "Close-ups von Haenden, Tagebuch und tiefem Atemzug in cinematic Licht",
      ],
      keywords: [
        "Selbstwert",
        "Grenzen",
        "Selbstliebe",
        "Beziehungen",
        "emotionale Reife",
        "innere Sicherheit",
      ],
      hashtags: [
        "#selbstwert",
        "#grenzensetzen",
        "#selbstliebe",
        "#emotionaleheilung",
        "#mindsetrealtalk",
      ],
    },
    en: {
      name: "Self-worth in relationships",
      hooks: [
        "You are not too much. You were just often with people who could not hold you.",
        "Low self-worth does not always sound insecure. It often sounds like self-betrayal.",
        "When you keep abandoning yourself, you start calling adaptation love.",
      ],
      hardHooks: [
        "If you lose your boundaries for love, that is not depth. It is self-betrayal.",
        "Self-worth drops not only through rejection, but through what you keep tolerating.",
      ],
      emotionalHooks: [
        "It is exhausting to look strong while still feeling not enough inside.",
        "Many people overgive because they hope it will finally make them feel safe in love.",
      ],
      viralHooks: [
        "The real reason you tolerate way too much in relationships.",
        "Self-worth decides who you attract and who you still struggle to release.",
      ],
      surface: "people pleasing, overthinking, and overgiving",
      pattern: "ignoring your own boundaries so you will not be left or misunderstood",
      root: "your worth feels conditional instead of grounded in inner stability",
      truth: "Real self-worth is visible when you stop needing to prove yourself.",
      healing: "Healing starts when love is no longer something you earn through effort.",
      falseBelief: "you have to be extra patient, extra kind, or extra strong to be chosen",
      imageIdeas: [
        "Close portrait in gold light against a black background",
        "Mirror composition with clean white typography and a refined luxury mood",
        "Person sitting alone on a black sofa with light only on the face",
      ],
      videoIdeas: [
        "Slow mirror gaze with subtle camera movement and gold subtitles",
        "Calm B-roll of someone leaving the room with visible self-possession",
        "Close-ups of hands, journaling, and a deep breath in cinematic light",
      ],
      keywords: [
        "self-worth",
        "boundaries",
        "self-love",
        "relationships",
        "emotional maturity",
        "inner safety",
      ],
      hashtags: [
        "#selfworth",
        "#boundaries",
        "#selflove",
        "#emotionalhealing",
        "#mindsetrealtalk",
      ],
    },
  },
  {
    key: "halbe-liebe",
    aliases: ["halbe liebe", "half love", "breadcrumbing", "mixed signals"],
    bestFormat: "Story",
    de: {
      name: "Halbe Liebe",
      hooks: [
        "Halbe Liebe verletzt so tief, weil sie gerade genug Hoffnung laesst.",
        "Das Problem war nicht fehlende Chemie. Das Problem war halbe Verfuegbarkeit.",
        "Du kannst nicht in Frieden heilen, wenn dich jemand immer wieder halb zurueckholt.",
      ],
      hardHooks: [
        "Halbe Liebe ist keine komplizierte Romanze. Sie ist emotionale Unterversorgung.",
        "Wer dich immer nur halb will, wird dich ganz erschopfen.",
      ],
      emotionalHooks: [
        "Es ist schwer loszulassen, wenn dich jemand nie ganz hatte und trotzdem nie ganz gehen liess.",
        "Gerade das Halbe macht es so schmerzhaft, weil dein Herz immer noch auf das Ganze hofft.",
      ],
      viralHooks: [
        "Warum halbe Liebe so viel tiefer sitzt als eine klare Trennung.",
        "Halbe Liebe macht nicht verliebt. Sie macht abhaengig von Hoffnung.",
      ],
      surface: "unklare Signale, Rueckzug und spaete kleine Krue meln von Naehe",
      pattern:
        "immer wieder Hoffnung bekommen und dann erneut in Leere oder Distanz fallen",
      root:
        "dein System klammert sich an die seltenen Momente von Naehe und blendet den Mangel aus",
      truth:
        "Liebe, die nur in Dosen kommt, fuehlt sich intensiv an, aber sie ist nicht sicher.",
      healing:
        "Heilung beginnt, wenn du Entzug nicht mehr mit tiefer Verbindung verwechselst.",
      falseBelief:
        "noch ein bisschen Geduld, noch ein Gespraech, noch ein letzter Versuch wird alles klaeren",
      imageIdeas: [
        "Hochwertiges Schwarz-gold-Motiv mit zwei Haenden, die sich loesen",
        "Einzelperson im Auto bei Nacht mit Spiegelungen in Gold und Weiss",
        "Unscharfes Paar im Hintergrund, Person im Vordergrund scharf und nachdenklich",
      ],
      videoIdeas: [
        "Dunkles B-Roll von Chat, Nachtfahrt und leerem Beifahrersitz",
        "Langsame Kamerafahrt auf Haende, die loslassen",
        "Cinematic Shot einer Person, die sich umdreht und allein weitergeht",
      ],
      keywords: [
        "halbe Liebe",
        "Breadcrumbing",
        "emotionale Abhaengigkeit",
        "Loslassen",
        "Hoffnung",
        "Beziehungsmuster",
      ],
      hashtags: [
        "#halbeliebe",
        "#breadcrumbing",
        "#loslassen",
        "#emotionaleabhaengigkeit",
        "#mindsetrealtalk",
      ],
    },
    en: {
      name: "Half love",
      hooks: [
        "Half love hurts so deeply because it still leaves just enough hope.",
        "The issue was not a lack of chemistry. The issue was half-availability.",
        "You cannot heal in peace when someone keeps pulling you halfway back in.",
      ],
      hardHooks: [
        "Half love is not a complicated romance. It is emotional undernourishment.",
        "Anyone who only wants half of you will completely drain you.",
      ],
      emotionalHooks: [
        "It is hard to let go when someone never fully had you and still never fully let you go.",
        "The half is what hurts most because your heart keeps hoping for the whole.",
      ],
      viralHooks: [
        "Why half love cuts deeper than a clean ending.",
        "Half love does not create connection. It creates hope addiction.",
      ],
      surface: "mixed signals, distance, and tiny crumbs of closeness",
      pattern: "getting hope again and again, then dropping back into distance and emptiness",
      root: "your system clings to rare closeness and edits out the lack",
      truth: "Love that comes in tiny doses feels intense, but it is not safe.",
      healing: "Healing starts when you stop confusing withdrawal with deep connection.",
      falseBelief: "one more talk, one more chance, one more bit of patience will fix it",
      imageIdeas: [
        "Luxury black-and-gold image of two hands separating",
        "Person sitting alone in a car at night with gold and white reflections",
        "Blurred couple in the background and one sharp thoughtful face in front",
      ],
      videoIdeas: [
        "Dark B-roll of chats, night driving, and an empty passenger seat",
        "Slow camera movement on hands letting go",
        "Cinematic shot of a person turning around and walking on alone",
      ],
      keywords: [
        "half love",
        "breadcrumbing",
        "emotional dependency",
        "letting go",
        "hope cycle",
        "patterns",
      ],
      hashtags: [
        "#halflove",
        "#breadcrumbing",
        "#lettinggo",
        "#emotionaldependency",
        "#mindsetrealtalk",
      ],
    },
  },
  {
    key: "loslassen",
    aliases: ["loslassen", "letting go", "moving on"],
    bestFormat: "Reel",
    de: {
      name: "Loslassen",
      hooks: [
        "Loslassen ist nicht das Ende von Liebe. Es ist oft das Ende von Selbstverrat.",
        "Du vermisst nicht nur die Person. Du vermisst die Version von dir, die noch gehofft hat.",
        "Das Schwerste am Loslassen ist selten die Person. Es ist die Illusion.",
      ],
      hardHooks: [
        "Du heilst nicht, solange du taeglich auf ein Wunder wartest, das dich schon zu oft verletzt hat.",
        "Loslassen ist kein Verrat. Festhalten am Falschen schon.",
      ],
      emotionalHooks: [
        "Manchmal musst du etwas betrauern, das nie ganz echt werden durfte.",
        "Loslassen tut weh, weil du nicht nur einen Menschen verlierst, sondern auch eine Hoffnung.",
      ],
      viralHooks: [
        "Warum Loslassen oft schwerer ist als der Schmerz selbst.",
        "Du kommst nicht weiter, solange ein Teil von dir noch auf eine Rueckkehr wartet.",
      ],
      surface: "Trauer, Rueckfaelle und Gedanken im Kreis",
      pattern:
        "die Vergangenheit emotional neu abspielen und dabei den eigenen Heilungsweg blockieren",
      root:
        "dein Inneres will lieber an Hoffnung festhalten als den Schmerz ganz fuehlen",
      truth:
        "Loslassen ist kein kalter Schnitt. Es ist eine bewusste Rueckkehr zu dir selbst.",
      healing:
        "Heilung beginnt, wenn du die Leere nicht mehr sofort wieder fuellen willst.",
      falseBelief:
        "wenn du nur lange genug wartest, wird das Alte ploetzlich sicher und klar",
      imageIdeas: [
        "Hochwertiges Motiv von loslassenden Haenden auf schwarzem Grund",
        "Person laeuft allein durch dunklen Flur mit goldenen Lichtinseln",
        "Nahes Profil mit geschlossenen Augen und ruhigem Ausdruck",
      ],
      videoIdeas: [
        "Langsamer Walk bei Nacht mit ruhiger Kamera und tiefen Schatten",
        "Close-up auf das Schliessen einer Tuer, dann ruhiger Atemzug",
        "Cinematic Fensterlicht, Trane im Blick, anschliessend bewusster Schritt nach vorn",
      ],
      keywords: [
        "Loslassen",
        "Heilung",
        "Trauer",
        "emotionale Freiheit",
        "Selbstwert",
        "Neuanfang",
      ],
      hashtags: [
        "#loslassen",
        "#heilung",
        "#emotionalefreiheit",
        "#selbstwert",
        "#mindsetrealtalk",
      ],
    },
    en: {
      name: "Letting go",
      hooks: [
        "Letting go is not the end of love. It is often the end of self-betrayal.",
        "You do not only miss the person. You miss the version of you that still had hope.",
        "The hardest part of letting go is rarely the person. It is the illusion.",
      ],
      hardHooks: [
        "You are not healing while you wait for a miracle that already hurt you too many times.",
        "Letting go is not betrayal. Staying attached to what breaks you is.",
      ],
      emotionalHooks: [
        "Sometimes you have to grieve something that never got the chance to become real.",
        "Letting go hurts because you are losing not just a person, but a future you imagined.",
      ],
      viralHooks: [
        "Why letting go often feels harder than the pain itself.",
        "You cannot move on while part of you is still waiting for a return.",
      ],
      surface: "grief, setbacks, and circular thoughts",
      pattern: "replaying the past emotionally and blocking your own healing in the present",
      root: "something inside you would rather hold on to hope than fully feel the loss",
      truth: "Letting go is not cold. It is a conscious return to yourself.",
      healing: "Healing starts when you stop rushing to fill the emptiness again.",
      falseBelief: "if you wait long enough, the old story will suddenly become safe",
      imageIdeas: [
        "Luxury image of hands releasing against a black background",
        "Person walking alone through a dark hallway with pockets of gold light",
        "Soft profile close-up with closed eyes and calm expression",
      ],
      videoIdeas: [
        "Slow night walk with steady camera and deep shadows",
        "Close-up of a door closing followed by a long breath",
        "Cinematic window light, tears in the eyes, then a clear step forward",
      ],
      keywords: [
        "letting go",
        "healing",
        "grief",
        "emotional freedom",
        "self-worth",
        "new chapter",
      ],
      hashtags: [
        "#lettinggo",
        "#healingjourney",
        "#emotionalfreedom",
        "#selfworth",
        "#mindsetrealtalk",
      ],
    },
  },
  {
    key: "toxische-beziehung",
    aliases: ["toxische beziehung", "toxisch", "toxic relationship", "trauma bond"],
    bestFormat: "Reel",
    de: {
      name: "Toxische Dynamiken",
      hooks: [
        "Nur weil du jemanden vermisst, heisst das nicht, dass er gut fuer dich war.",
        "Toxische Dynamiken fuehlen sich intensiv an, weil dein System im Alarm bleibt.",
        "Das war keine tiefe Liebe. Das war Chaos, das dein Nervensystem beschaeftigt hat.",
      ],
      hardHooks: [
        "Chaos ist kein Beweis fuer Leidenschaft. Oft ist es nur Unsicherheit in Dauerschleife.",
        "Toxische Liebe heilt dich nicht. Sie trainiert nur deinen Alarmzustand.",
      ],
      emotionalHooks: [
        "Es ist schwer zu gehen, wenn dein Herz sich noch an die kleinen schoenen Momente klammert.",
        "Viele vermissen nicht die Person, sondern die Hoffnung, dass es doch noch sicher wird.",
      ],
      viralHooks: [
        "Warum toxische Beziehungen sich oft staerker anfuehlen als gesunde Liebe.",
        "Dein Herz nennt es Liebe. Dein Nervensystem nennt es Ueberleben.",
      ],
      surface: "extreme Hoehen, tiefe Abstuerze und emotionale Sucht",
      pattern:
        "zwischen Naehe, Entzug, Hoffnung und Verunsicherung hin- und hergerissen sein",
      root:
        "dein System reagiert auf Unberechenbarkeit wie auf einen Suchtkreislauf",
      truth:
        "Sicherheit fuehlt sich am Anfang oft weniger intensiv an, aber genau dort entsteht Frieden.",
      healing:
        "Heilung beginnt, wenn du Chaos nicht mehr mit echter Verbindung verwechselst.",
      falseBelief:
        "wenn du noch etwas besser verstehst, gibst oder aushaltest, wird es endlich stabil",
      imageIdeas: [
        "Schwarz-goldene Szene mit gebrochenen Linien und starker Typo",
        "Close-up eines nachdenklichen Gesichts mit dunklem Schattenwurf",
        "Zwei Personen als Silhouetten mit grossem Abstand und kaltem Licht",
      ],
      videoIdeas: [
        "Dramatische Text-Slides mit Pausen zwischen Naehe und Distanz",
        "Cinematic B-Roll von leerem Bett, Handylicht und Nachtfahrt",
        "Unscharfer Streit-Hintergrund, dann harter Wechsel zu stillem Einzelshot",
      ],
      keywords: [
        "toxische Beziehung",
        "Trauma Bond",
        "emotionale Abhaengigkeit",
        "Nervensystem",
        "Loslassen",
        "Heilung",
      ],
      hashtags: [
        "#toxischebeziehung",
        "#traumabond",
        "#emotionaleabhaengigkeit",
        "#heilung",
        "#mindsetrealtalk",
      ],
    },
    en: {
      name: "Toxic dynamics",
      hooks: [
        "Missing someone does not mean they were good for you.",
        "Toxic dynamics feel intense because your system never leaves survival mode.",
        "That was not deep love. It was chaos keeping your nervous system occupied.",
      ],
      hardHooks: [
        "Chaos is not passion. It is often insecurity on repeat.",
        "Toxic love does not heal you. It trains your body to stay alert.",
      ],
      emotionalHooks: [
        "Leaving is hard when your heart is still holding onto the few beautiful moments.",
        "Many people do not miss the person. They miss the hope that it would finally become safe.",
      ],
      viralHooks: [
        "Why toxic relationships can feel stronger than healthy love.",
        "Your heart calls it love. Your nervous system calls it survival.",
      ],
      surface: "high highs, deep crashes, and emotional addiction",
      pattern: "swinging between closeness, withdrawal, hope, and confusion",
      root: "your system responds to unpredictability like an addictive loop",
      truth: "Safety can feel less intense at first, but that is where peace begins.",
      healing: "Healing starts when chaos is no longer mistaken for connection.",
      falseBelief: "if you understand, give, or tolerate more, it will finally become stable",
      imageIdeas: [
        "Black-and-gold setup with broken lines and bold typography",
        "Close-up of a thoughtful face with heavy shadow contrast",
        "Two silhouette figures far apart in cold light",
      ],
      videoIdeas: [
        "Dramatic text slides with pauses between closeness and distance",
        "Cinematic B-roll of an empty bed, phone light, and night drive",
        "Blurred argument scene cutting into a silent solo shot",
      ],
      keywords: [
        "toxic relationship",
        "trauma bond",
        "emotional dependency",
        "nervous system",
        "letting go",
        "healing",
      ],
      hashtags: [
        "#toxicrelationship",
        "#traumabond",
        "#emotionaldependency",
        "#healingjourney",
        "#mindsetrealtalk",
      ],
    },
  },
  {
    key: "red-flags",
    aliases: ["red flags", "warnsignale", "red flag"],
    bestFormat: "Karussell",
    de: {
      name: "Red Flags",
      hooks: [
        "Die groessten Red Flags fuehlen sich am Anfang oft wie starke Chemie an.",
        "Nicht jede Anziehung ist ein Gruen. Manche Muster triggern nur dein Altes.",
        "Red Flags erkennt man oft erst, wenn man aufhoert, Ausreden fuer sie zu bauen.",
      ],
      hardHooks: [
        "Wenn du Staendigkeit erbettelst, ist das keine tiefe Verbindung. Das ist ein Warnsignal.",
        "Red Flags werden nicht kleiner, nur weil du sie emotional erklaerst.",
      ],
      emotionalHooks: [
        "Es ist hart zuzugeben, dass etwas dich anzieht, das dich innerlich unsicher macht.",
        "Viele uebersehen Red Flags, weil Hoffnung lauter ist als Intuition.",
      ],
      viralHooks: [
        "Diese Red Flags werden staendig romantisiert und kosten Menschen ihren Frieden.",
        "Warum dein Bauchgefuehl oft frueher weiss, dass etwas nicht stimmt.",
      ],
      surface: "Ablenkung, Charisma und intensive Anziehung",
      pattern:
        "Warnsignale relativieren, weil die emotionale Spannung zu stark erscheint",
      root:
        "alte Muster lassen dir Vertrautes sicherer erscheinen als etwas wirklich Stabiles",
      truth:
        "Red Flags verschwinden nicht durch Potenzial. Sie werden nur teurer, je laenger du bleibst.",
      healing:
        "Heilung heisst, die eigene Intuition nicht mehr gegen Hoffnung auszuspielen.",
      falseBelief:
        "wenn du die Person nur richtig verstehst, werden die Warnsignale irgendwann Sinn ergeben",
      imageIdeas: [
        "Luxurioeses Schwarz-Weiss-Layout mit goldenen Warnsymbol-Linien",
        "Elegante Nahaufnahme eines kritischen Blicks im Low-Key-Licht",
        "Typografische Slide mit starken Kontrasten in Schwarz und Gold",
      ],
      videoIdeas: [
        "Karussell-artige Typo-Slides mit jeder Red Flag auf schwarzem Hintergrund",
        "Close-up einer Person, die Nachrichten liest und kurz innehalt",
        "Moody B-Roll von Schritten, Tueren und reflektierenden Oberflaechen",
      ],
      keywords: [
        "Red Flags",
        "Warnsignale",
        "Intuition",
        "Beziehungsmuster",
        "Selbstschutz",
        "emotionale Reife",
      ],
      hashtags: [
        "#redflags",
        "#warnsignale",
        "#beziehungsmuster",
        "#intuition",
        "#mindsetrealtalk",
      ],
    },
    en: {
      name: "Red flags",
      hooks: [
        "The biggest red flags often feel like chemistry at first.",
        "Not every attraction is a green light. Some patterns just trigger your old wounds.",
        "You usually notice red flags once you stop making excuses for them.",
      ],
      hardHooks: [
        "If you are begging for consistency, that is not deep connection. It is a warning sign.",
        "Red flags do not get smaller just because you can explain them emotionally.",
      ],
      emotionalHooks: [
        "It is painful to admit that something attracts you while also making you feel unsafe.",
        "Many people ignore red flags because hope is louder than intuition.",
      ],
      viralHooks: [
        "These red flags get romanticized all the time and cost people their peace.",
        "Why your gut usually knows earlier than your mind that something is off.",
      ],
      surface: "distraction, charisma, and intense attraction",
      pattern: "downplaying warning signs because the emotional pull feels too strong",
      root: "old patterns make what is familiar feel safer than what is truly stable",
      truth: "Red flags do not disappear because of potential. They just get more expensive.",
      healing: "Healing means you stop forcing your intuition to compete with hope.",
      falseBelief: "if you understand them well enough, the warning signs will eventually make sense",
      imageIdeas: [
        "Luxury black-and-white layout with thin gold warning lines",
        "Elegant close-up of a critical gaze in low-key light",
        "Typography-driven slide with hard black and gold contrast",
      ],
      videoIdeas: [
        "Carousel-style type slides listing each red flag on black",
        "Close-up of someone reading a message and pausing",
        "Moody B-roll of footsteps, doors, and reflective surfaces",
      ],
      keywords: [
        "red flags",
        "warning signs",
        "intuition",
        "relationship patterns",
        "self-protection",
        "emotional maturity",
      ],
      hashtags: [
        "#redflags",
        "#relationshippatterns",
        "#intuition",
        "#emotionalmaturity",
        "#mindsetrealtalk",
      ],
    },
  },
  {
    key: "nervensystem",
    aliases: ["nervensystem", "nervous system", "regulation", "regulierung"],
    bestFormat: "Reel",
    de: {
      name: "Nervensystem & Liebe",
      hooks: [
        "Du waehlt oft nicht nur mit dem Herzen. Du waehlst mit deinem Nervensystem.",
        "Was sich intensiv anfuehlt, ist nicht automatisch gesund. Oft ist es nur bekannt.",
        "Viele Liebesmuster sind keine Persoenlichkeitsfrage. Sie sind Nervensystem-Logik.",
      ],
      hardHooks: [
        "Wenn Frieden dich langweilt, ist das kein Liebesproblem. Es ist Dysregulation.",
        "Dein Koerper sucht oft das Vertraute, nicht das Gesunde.",
      ],
      emotionalHooks: [
        "Es kann verwirrend sein, wenn sich Ruhe leer anfuehlt und Chaos wie Liebe.",
        "Viele Menschen vertrauen Stress mehr als Sicherheit, weil Stress frueher normal war.",
      ],
      viralHooks: [
        "Der Grund, warum du immer wieder dieselben Beziehungsmuster wiederholst.",
        "Nicht dein Typ ist das Problem. Dein Nervensystem fuehrt oft Regie.",
      ],
      surface: "starke Anziehung, Alarm und das Gefuehl von Auf und Ab",
      pattern:
        "auf Intensitaet reagieren und ruhige Sicherheit erst spaet als wertvoll erkennen",
      root:
        "dein Nervensystem sucht Bekanntes, auch wenn es dich langfristig erschopft",
      truth:
        "Regulation fuehlt sich am Anfang oft ungewohnt an, nicht langweilig.",
      healing:
        "Heilung beginnt, wenn du Sicherheit trainierst statt nur Intensitaet zu jagen.",
      falseBelief:
        "wenn etwas nicht sofort knallt, ist es nicht tief oder bedeutend",
      imageIdeas: [
        "Edles Schwarz mit goldenen Puls-Linien und ruhigem Portraet",
        "Minimalistischer Raum, Person atmet tief ein, Licht fokussiert auf Brustraum",
        "Nahaufnahme geschlossener Augen mit warmem Goldschimmer auf dunklem Grund",
      ],
      videoIdeas: [
        "Ruhige Atem-B-Roll, Overlay mit weisser Typo und goldenen Linien",
        "Slow-motion Hand auf Herz, dann Blick in die Kamera",
        "Cinematic Bewegung vom hektischen Stadtbild in einen stillen, dunklen Raum",
      ],
      keywords: [
        "Nervensystem",
        "Regulation",
        "Bindungsmuster",
        "Heilung",
        "emotionale Sicherheit",
        "Psychologie",
      ],
      hashtags: [
        "#nervensystem",
        "#regulation",
        "#bindungsmuster",
        "#emotionaleheilung",
        "#mindsetrealtalk",
      ],
    },
    en: {
      name: "Nervous system & love",
      hooks: [
        "You do not choose only with your heart. You often choose with your nervous system.",
        "What feels intense is not automatically healthy. Often it is just familiar.",
        "Many love patterns are not personality issues. They are nervous system logic.",
      ],
      hardHooks: [
        "If peace feels boring, that is not a love issue. It is dysregulation.",
        "Your body often reaches for what is familiar, not what is healthy.",
      ],
      emotionalHooks: [
        "It is confusing when calm feels empty and chaos feels like love.",
        "Many people trust stress more than safety because stress used to feel normal.",
      ],
      viralHooks: [
        "The reason you keep repeating the same relationship patterns.",
        "Your type is not always the problem. Your nervous system is often driving.",
      ],
      surface: "intense attraction, alarm, and emotional highs and lows",
      pattern: "responding to intensity and recognizing calm safety too late",
      root: "your nervous system looks for what is familiar, even when it drains you",
      truth: "Regulation often feels unfamiliar at first, not boring.",
      healing: "Healing starts when you train for safety instead of chasing intensity.",
      falseBelief: "if it does not hit hard right away, it cannot be deep",
      imageIdeas: [
        "Elegant black setup with gold pulse lines and a calm portrait",
        "Minimal room with a person taking a deep breath in focused light",
        "Close-up of closed eyes with a warm gold shimmer on dark background",
      ],
      videoIdeas: [
        "Breath-focused B-roll with white typography and gold line overlays",
        "Slow-motion hand on the heart followed by eye contact with the camera",
        "Cinematic move from busy city motion into a still dark room",
      ],
      keywords: [
        "nervous system",
        "regulation",
        "attachment patterns",
        "healing",
        "emotional safety",
        "psychology",
      ],
      hashtags: [
        "#nervoussystem",
        "#regulation",
        "#attachmentpatterns",
        "#emotionalhealing",
        "#mindsetrealtalk",
      ],
    },
  },
  {
    key: "emotionale-reife",
    aliases: ["emotionale reife", "emotional maturity", "reife"],
    bestFormat: "Post",
    de: {
      name: "Emotionale Reife",
      hooks: [
        "Emotionale Reife zeigt sich nicht daran, wie stark du fuehlst. Sondern wie klar du fuehlst.",
        "Reife Liebe ist nicht laut. Sie ist verlaesslich.",
        "Emotionale Reife trennt Menschen, die nur fuehlen, von Menschen, die tragen koennen.",
      ],
      hardHooks: [
        "Nicht jeder, der tiefe Gespraeche fuehrt, ist emotional reif.",
        "Reife zeigt sich in Konstanz, Verantwortung und Grenzen. Nicht in grossen Worten.",
      ],
      emotionalHooks: [
        "Es ist beruhigend, wenn jemand nicht nur da ist, wenn es leicht ist, sondern auch wenn es nah wird.",
        "Emotionale Reife fuehlt sich oft ruhiger an, als viele es aus alten Mustern gewohnt sind.",
      ],
      viralHooks: [
        "Woran du echte emotionale Reife in Beziehungen sofort erkennst.",
        "Diese Dinge wirken unspektakulaer und sind genau deshalb ein Zeichen von Reife.",
      ],
      surface: "ruhige Praesenz, Verantwortung und klare Kommunikation",
      pattern:
        "konsequent, ehrlich und auch in schwierigen Momenten emotional ansprechbar bleiben",
      root:
        "innere Stabilitaet erlaubt echte Naehe ohne Machtspiele oder Rueckzug",
      truth:
        "Reife Liebe ist nicht perfekt. Sie ist klar, ehrlich und reguliert.",
      healing:
        "Heilung bedeutet auch, Ruhe wieder als Qualitaet von Liebe zu erkennen.",
      falseBelief:
        "was ruhig ist, ist langweilig und was chaotisch ist, muss besonders tief sein",
      imageIdeas: [
        "Elegantes Close-up mit ruhigem Blick und goldener Lichtkante",
        "Minimalistisches Interieur in Schwarz, Weiss und Gold mit klarer Typo",
        "Zwei Personen ruhig nebeneinander, ohne Drama, mit viel edlem Negativraum",
      ],
      videoIdeas: [
        "Cleanes Talking-Head-Reel mit ruhigem Voiceover und goldenen Untertiteln",
        "B-Roll von bewusstem Zuhoeren, Blickkontakt und ruhigen Gesten",
        "Cinematic Sequenz eines klaren Schritts aufeinander zu",
      ],
      keywords: [
        "emotionale Reife",
        "Konstanz",
        "gesunde Liebe",
        "Kommunikation",
        "innere Stabilitaet",
        "Beziehungen",
      ],
      hashtags: [
        "#emotionalereife",
        "#gesundeliebe",
        "#kommunikation",
        "#beziehungen",
        "#mindsetrealtalk",
      ],
    },
    en: {
      name: "Emotional maturity",
      hooks: [
        "Emotional maturity is not about how intensely you feel. It is about how clearly you feel.",
        "Mature love is not loud. It is reliable.",
        "Emotional maturity separates people who feel deeply from people who can truly hold love.",
      ],
      hardHooks: [
        "Not everyone who has deep conversations is emotionally mature.",
        "Maturity shows up in consistency, responsibility, and boundaries. Not big words.",
      ],
      emotionalHooks: [
        "There is something deeply calming about someone who stays present when things get real.",
        "Emotional maturity often feels quieter than what old patterns taught you to expect.",
      ],
      viralHooks: [
        "How to recognize emotional maturity in relationships right away.",
        "These quiet qualities are exactly what make mature love so rare.",
      ],
      surface: "steady presence, responsibility, and clear communication",
      pattern: "remaining emotionally reachable and honest even in difficult moments",
      root: "inner stability makes real closeness possible without games or withdrawal",
      truth: "Mature love is not perfect. It is clear, honest, and regulated.",
      healing: "Healing also means learning to read calm as a sign of love again.",
      falseBelief: "if it is calm, it is boring and if it is chaotic, it must be deep",
      imageIdeas: [
        "Elegant close-up with calm eyes and a gold light edge",
        "Minimal interior in black, white, and gold with clean typography",
        "Two people calmly side by side with luxurious negative space",
      ],
      videoIdeas: [
        "Clean talking-head reel with calm voiceover and gold subtitles",
        "B-roll of active listening, eye contact, and grounded gestures",
        "Cinematic sequence of two people choosing closeness without drama",
      ],
      keywords: [
        "emotional maturity",
        "consistency",
        "healthy love",
        "communication",
        "inner stability",
        "relationships",
      ],
      hashtags: [
        "#emotionalmaturity",
        "#healthylove",
        "#communication",
        "#relationships",
        "#mindsetrealtalk",
      ],
    },
  },
  {
    key: "maenner-naehe-angst",
    aliases: [
      "maenner die naehe wollen aber angst davor haben",
      "men who want closeness but fear it",
      "maenner und naehe",
      "maenner-frauen-dynamik",
    ],
    bestFormat: "Reel",
    de: {
      name: "Maenner, die Naehe wollen, aber Angst davor haben",
      hooks: [
        "Manche Maenner wollen Naehe, bis sie Verantwortung fuer Gefuehle spueren.",
        "Er will dich nicht verlieren und geht trotzdem genau dann auf Abstand, wenn es ernst wird.",
        "Viele Maenner fuehlen viel und haben trotzdem Angst, emotional sichtbar zu werden.",
      ],
      hardHooks: [
        "Interesse ohne Verbindlichkeit ist keine Tiefe. Es ist unreife Distanz.",
        "Er kann Naehe wollen und trotzdem nicht in der Lage sein, sie zu halten.",
      ],
      emotionalHooks: [
        "Es tut weh, wenn jemand sich nach dir sehnt und dich trotzdem nicht wirklich reinlaesst.",
        "Nicht jede Distanz ist Desinteresse. Manche Distanz ist erlernte Angst.",
      ],
      viralHooks: [
        "Warum manche Maenner Naehe suchen und in dem Moment fliehen, in dem sie echt wird.",
        "Die stille Dynamik hinter Maennern, die dich wollen und trotzdem zurueckziehen.",
      ],
      surface: "Interesse zeigen, aber bei emotionaler Tiefe ploetzlich ausweichen",
      pattern:
        "Naehe initiieren, sich oeffnen und dann vor echter Verletzlichkeit wieder dichtmachen",
      root:
        "emotionale Offenheit fuehlt sich fuer viele ungelernte maennliche Schutzsysteme ungewohnt und riskant an",
      truth:
        "Wollen und halten sind zwei verschiedene Faehigkeiten.",
      healing:
        "Heilung beginnt, wenn du Wunsch und echte Verfuegbarkeit nicht mehr verwechselst.",
      falseBelief:
        "wenn du nur genug Verstaendnis gibst, wird aus seinem Wollen automatisch Stabilitaet",
      imageIdeas: [
        "Mann im Halbschatten, Blick gesenkt, goldene Lichtlinie an der Kontur",
        "Unscharfes Paar mit Distanz und starkem Schwarzraum",
        "Edle Schwarz-Weiss-Komposition mit klarer Typografie und emotionalem Blick",
      ],
      videoIdeas: [
        "Cinematic Close-ups eines Mannes, der kurz Blickkontakt haelt und dann wegschaut",
        "Nachtfahrt, Spiegelbild im Fenster, tiefe Voiceover-Tonalitaet",
        "Zwei Personen naehern sich, dann harter Cut auf Distanz und schwarzen Raum",
      ],
      keywords: [
        "Maenner und Naehe",
        "emotionale Unerreichbarkeit",
        "Bindungsangst",
        "maennliche Schutzmuster",
        "Beziehungen",
        "emotionale Reife",
      ],
      hashtags: [
        "#maennerundgefuehle",
        "#bindungsangst",
        "#beziehungsdynamik",
        "#emotionaleunerreichbarkeit",
        "#mindsetrealtalk",
      ],
    },
    en: {
      name: "Men who want closeness but fear it",
      hooks: [
        "Some men want closeness until it asks them to stay emotionally present.",
        "He does not want to lose you and still pulls away the moment things get real.",
        "Many men feel deeply and still fear being emotionally visible.",
      ],
      hardHooks: [
        "Interest without accountability is not depth. It is immature distance.",
        "He can want closeness and still be unable to hold it.",
      ],
      emotionalHooks: [
        "It hurts when someone longs for you and still cannot let you all the way in.",
        "Not every distance is disinterest. Sometimes distance is learned fear.",
      ],
      viralHooks: [
        "Why some men chase closeness and flee when it finally becomes real.",
        "The quiet dynamic behind men who want you and still withdraw.",
      ],
      surface: "showing interest but avoiding deeper emotional intimacy",
      pattern: "initiating closeness, opening up, then shutting down once vulnerability appears",
      root:
        "for many untrained male protection systems, emotional openness feels risky and unfamiliar",
      truth: "Wanting and holding are two different skills.",
      healing: "Healing starts when you stop confusing desire with real availability.",
      falseBelief: "if you give enough understanding, his interest will turn into stability",
      imageIdeas: [
        "Man in half-shadow with a gold contour line and lowered gaze",
        "Blurred couple composition with distance and strong black negative space",
        "Luxury black-and-white portrait with emotional eye contact",
      ],
      videoIdeas: [
        "Cinematic close-ups of a man making brief eye contact and looking away",
        "Night drive with reflections in the window and a deep voiceover tone",
        "Two people move closer, then a hard cut to distance and black space",
      ],
      keywords: [
        "men and closeness",
        "emotional unavailability",
        "fear of intimacy",
        "male defense patterns",
        "relationships",
        "emotional maturity",
      ],
      hashtags: [
        "#menandemotions",
        "#fearofintimacy",
        "#relationshippatterns",
        "#emotionalunavailability",
        "#mindsetrealtalk",
      ],
    },
  },
];

const GOAL_LIBRARY = {
  de: {
    reichweite: [
      "Wenn dich das getroffen hat, teile es in deiner Story.",
      "Schick das an jemanden, der genau dieses Muster endlich verstehen muss.",
      "Wenn du mehr von solchen psychologischen Realtalks willst, teile diesen Post weiter.",
    ],
    saves: [
      "Speicher dir das fuer den Moment, in dem du wieder an diesem Muster zweifelst.",
      "Speicher diesen Post, wenn du dich an diese Wahrheit erinnern willst.",
      "Leg dir das ab, falls du wieder dabei bist, Warnsignale zu romantisieren.",
    ],
    kommentare: [
      "Schreib in die Kommentare: Was davon kennst du am meisten?",
      "Welche Zeile hat dich am staerksten getroffen? Schreib es unten rein.",
      "Kommentarfrage: Was willst du ab heute nicht mehr mit Liebe verwechseln?",
    ],
    shares: [
      "Schick das an jemanden, der gerade noch an halber Liebe festhaelt.",
      "Teile das mit einer Person, die genau diese Perspektive heute braucht.",
      "Wenn dir sofort jemand eingefallen ist, sende diesen Post direkt weiter.",
    ],
  },
  en: {
    reichweite: [
      "If this hit, share it to your story.",
      "Send this to someone who needs to understand this pattern today.",
      "Share this if you want more deep psychological real talk like this.",
    ],
    saves: [
      "Save this for the moment you start doubting your own clarity again.",
      "Save this post if you want a reminder when the pattern shows up again.",
      "Keep this close for the days you are tempted to romanticize red flags.",
    ],
    kommentare: [
      "Comment: which line hit you the hardest?",
      "What part of this pattern do you know best? Write it below.",
      "Comment question: what will you stop confusing with love from today on?",
    ],
    shares: [
      "Send this to someone who is still attached to half love.",
      "Share this with a person who needs this perspective today.",
      "If someone came to mind immediately, send this to them now.",
    ],
  },
};

const TONE_LIBRARY = {
  de: {
    hart: {
      opener: "Die Wahrheit ist:",
      bridge: "Das ist kein Zufall. Das ist ein psychologisches Muster.",
      closer: "Solange du das romantisierst, wiederholt sich die Dynamik.",
    },
    emotional: {
      opener: "Und genau das tut so weh:",
      bridge: "Es fuehlt sich nach Liebe an, obwohl oft alte Angst mitredet.",
      closer: "Heilung beginnt dort, wo du dich dabei nicht mehr selbst verlaesst.",
    },
    ruhig: {
      opener: "Vielleicht hilft dir dieser Blick darauf:",
      bridge: "Wenn du das erkennst, kannst du anders mit dir umgehen.",
      closer: "Bewusstsein nimmt dem Muster langsam seine Macht.",
    },
    tief: {
      opener: "Psychologisch betrachtet passiert oft Folgendes:",
      bridge: "Hinter dem sichtbaren Verhalten liegt meist eine Schutzstrategie.",
      closer: "Tiefe Heilung beginnt, wenn du Verhalten und Nervensystem zusammen liest.",
    },
    viral: {
      opener: "Darueber sprechen viel zu wenige offen:",
      bridge: "Genau deshalb trifft dieses Thema so viele beim ersten Satz.",
      closer: "Wenn du das erkennst, siehst du Beziehungen mit ganz anderen Augen.",
    },
  },
  en: {
    hart: {
      opener: "Here is the truth:",
      bridge: "This is not random. It is a psychological pattern.",
      closer: "As long as you romanticize it, the cycle repeats.",
    },
    emotional: {
      opener: "This is what hurts so much:",
      bridge: "It feels like love even when old fear is still running the show.",
      closer: "Healing starts when you stop abandoning yourself inside the pattern.",
    },
    ruhig: {
      opener: "Maybe this perspective helps:",
      bridge: "Once you see it, you can start relating to yourself differently.",
      closer: "Awareness slowly takes power away from the pattern.",
    },
    tief: {
      opener: "Psychologically, this is often what is happening:",
      bridge: "Underneath the visible behavior there is usually a protection strategy.",
      closer: "Deep healing starts when you read behavior together with the nervous system.",
    },
    viral: {
      opener: "Not enough people talk about this openly:",
      bridge: "That is exactly why this topic stops people mid-scroll.",
      closer: "Once you see this clearly, relationships look very different.",
    },
  },
};

const LENGTH_LIBRARY = {
  kurz: { lines: 4, captionSentences: 3 },
  mittel: { lines: 6, captionSentences: 4 },
  lang: { lines: 8, captionSentences: 5 },
};

const UI_LABELS = {
  de: {
    hook: "Hook",
    body: {
      reel: "Reel-Text",
      post: "Post-Text",
      story: "Story-Slides",
      karussell: "Karussell-Slides",
    },
    caption: "Caption",
    cta: "CTA",
    hashtags: "Hashtags",
    imageIdea: "Bildidee",
    videoIdea: "Videoidee",
    keywords: "Keywords",
  },
};

const DAILY_SHIFTS = [0, 2, 4, 6];
const SETTINGS_KEY = "mrt-content-studio-settings";
const DEFAULT_SETTINGS = {
  liveMode: false,
  model: "gpt-5-mini",
  rememberKey: false,
  apiKey: "",
};

const state = {
  variant: 0,
  filter: "all",
  currentModifier: "base",
  currentResult: null,
  saved: loadSavedIdeas(),
  settings: loadSettings(),
  apiStatus: {
    hasServerKey: false,
    checked: false,
  },
  isGenerating: false,
};

const elements = {
  form: document.getElementById("generator-form"),
  submit: document.querySelector('#generator-form button[type="submit"]'),
  theme: document.getElementById("theme-input"),
  language: document.getElementById("language-input"),
  tone: document.getElementById("tone-input"),
  length: document.getElementById("length-input"),
  contentType: document.getElementById("type-input"),
  goal: document.getElementById("goal-input"),
  liveMode: document.getElementById("live-mode-input"),
  apiKey: document.getElementById("api-key-input"),
  rememberKey: document.getElementById("remember-key-input"),
  model: document.getElementById("model-input"),
  apiStatus: document.getElementById("api-status"),
  topicCount: document.getElementById("topic-count"),
  topicSuggestions: document.getElementById("topic-suggestions"),
  dailySuggestions: document.getElementById("daily-suggestions"),
  resultTitle: document.getElementById("result-title"),
  resultMeta: document.getElementById("result-meta"),
  resultStatus: document.getElementById("result-status"),
  resultGrid: document.getElementById("result-grid"),
  savedList: document.getElementById("saved-list"),
  toast: document.getElementById("toast"),
};

function init() {
  elements.topicCount.textContent = String(TOPICS.length);
  hydrateDefaults();
  hydrateSettings();
  bindEvents();
  renderApiStatus();
  fetchApiStatus();
  renderTopicSuggestions();
  renderDailySuggestions();
  generateCurrent({ skipRemote: true });
  renderSavedIdeas();
}

function hydrateDefaults() {
  elements.theme.value = "Bindungsangst";
  elements.language.value = "de";
  elements.tone.value = "emotional";
  elements.length.value = "mittel";
  elements.contentType.value = "reel";
  elements.goal.value = "saves";
}

function hydrateSettings() {
  elements.liveMode.checked = Boolean(state.settings.liveMode);
  elements.model.value = state.settings.model || DEFAULT_SETTINGS.model;
  elements.rememberKey.checked = Boolean(state.settings.rememberKey);
  elements.apiKey.value = state.settings.apiKey || "";
}

function bindEvents() {
  elements.form.addEventListener("submit", async (event) => {
    event.preventDefault();
    state.variant += 1;
    state.currentModifier = "base";
    await generateCurrent();
  });

  document.getElementById("random-theme").addEventListener("click", async () => {
    const topic = pickFromArray(TOPICS, Date.now());
    elements.theme.value = topic.de.name;
    state.variant += 1;
    state.currentModifier = "base";
    await generateCurrent();
  });

  document.getElementById("refresh-daily").addEventListener("click", () => {
    state.variant += 1;
    renderDailySuggestions(true);
  });

  document.getElementById("new-variant").addEventListener("click", async () => {
    state.variant += 1;
    state.currentModifier = "base";
    await generateCurrent();
  });

  document.getElementById("harder-version").addEventListener("click", async () => {
    elements.tone.value = "hart";
    state.variant += 1;
    state.currentModifier = "harder";
    await generateCurrent();
  });

  document.getElementById("emotional-version").addEventListener("click", async () => {
    elements.tone.value = "emotional";
    state.variant += 1;
    state.currentModifier = "emotional";
    await generateCurrent();
  });

  document.getElementById("english-version").addEventListener("click", async () => {
    elements.language.value = "en";
    state.variant += 1;
    state.currentModifier = "english";
    await generateCurrent();
  });

  document.getElementById("viral-hook").addEventListener("click", async () => {
    state.variant += 1;
    state.currentModifier = "viral-hook";
    await generateCurrent({ forceHookMode: "viral" });
  });

  document.getElementById("save-current").addEventListener("click", () => saveCurrent(false));
  document
    .getElementById("favorite-current")
    .addEventListener("click", () => saveCurrent(true));

  document.querySelectorAll(".filter-chip").forEach((button) => {
    button.addEventListener("click", () => {
      document
        .querySelectorAll(".filter-chip")
        .forEach((chip) => chip.classList.remove("active"));
      button.classList.add("active");
      state.filter = button.dataset.filter;
      renderSavedIdeas();
    });
  });

  elements.liveMode.addEventListener("change", () => {
    persistSettings();
    renderApiStatus();
  });

  elements.model.addEventListener("change", () => {
    persistSettings();
    renderApiStatus();
  });

  elements.rememberKey.addEventListener("change", () => {
    persistSettings();
    renderApiStatus();
  });

  elements.apiKey.addEventListener("input", () => {
    persistSettings();
    renderApiStatus();
  });
}

function getFormValues() {
  return {
    theme: elements.theme.value.trim() || "Bindungsangst",
    language: elements.language.value,
    tone: elements.tone.value,
    length: elements.length.value,
    contentType: elements.contentType.value,
    goal: elements.goal.value,
  };
}

function getSettingsValues() {
  return {
    liveMode: elements.liveMode.checked,
    model: elements.model.value || DEFAULT_SETTINGS.model,
    rememberKey: elements.rememberKey.checked,
    apiKey: elements.apiKey.value.trim(),
  };
}

function persistSettings() {
  state.settings = getSettingsValues();
  localStorage.setItem(
    SETTINGS_KEY,
    JSON.stringify({
      liveMode: state.settings.liveMode,
      model: state.settings.model,
      rememberKey: state.settings.rememberKey,
      apiKey: state.settings.rememberKey ? state.settings.apiKey : "",
    }),
  );
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : { ...DEFAULT_SETTINGS };
  } catch (error) {
    return { ...DEFAULT_SETTINGS };
  }
}

async function fetchApiStatus() {
  try {
    const response = await fetch("/api/status");
    const data = await response.json();
    state.apiStatus = {
      hasServerKey: Boolean(data.hasServerKey),
      checked: true,
    };
  } catch (error) {
    state.apiStatus = {
      hasServerKey: false,
      checked: false,
    };
  }

  renderApiStatus();
}

function renderApiStatus() {
  const settings = getSettingsValues();
  state.settings = settings;
  elements.apiStatus.classList.remove("is-live", "is-error");

  if (!settings.liveMode) {
    elements.apiStatus.textContent =
      "Live-Modus aus. Die App nutzt aktuell den lokalen Premium-Generator.";
    return;
  }

  if (state.apiStatus.hasServerKey) {
    elements.apiStatus.textContent =
      "Server-Key erkannt. Live-Generierung ueber OpenAI ist bereit.";
    elements.apiStatus.classList.add("is-live");
    return;
  }

  if (settings.apiKey) {
    elements.apiStatus.textContent =
      "Lokaler API-Key eingetragen. Live-Generierung ueber OpenAI ist bereit.";
    elements.apiStatus.classList.add("is-live");
    return;
  }

  elements.apiStatus.textContent =
    "Live-Modus aktiv, aber es fehlt ein OpenAI API-Key. Trage ihn hier ein oder starte den Server mit OPENAI_API_KEY.";
  elements.apiStatus.classList.add("is-error");
}

function setGeneratingState(isGenerating) {
  state.isGenerating = isGenerating;

  document.querySelectorAll("button").forEach((button) => {
    button.disabled = isGenerating;
  });

  elements.submit.textContent = isGenerating ? "Generiere live..." : "Content erstellen";
}

function setResultStatus(message, variant = "default") {
  elements.resultStatus.textContent = message;
  elements.resultStatus.classList.remove("is-live", "is-error");

  if (variant === "live") {
    elements.resultStatus.classList.add("is-live");
  }

  if (variant === "error") {
    elements.resultStatus.classList.add("is-error");
  }
}

async function generateCurrent(overrides = {}) {
  const form = getFormValues();
  const topic = resolveTopic(form.theme);
  const language = form.language === "en" ? "en" : "de";
  const localContent = buildContent({
    form,
    topic,
    language,
    variant: state.variant,
    forceHookMode: overrides.forceHookMode,
  });

  const fallbackResult = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    favorite: false,
    form,
    topicKey: topic.key,
    source: "local",
    model: null,
    note: "Lokale Premium-Vorlage generiert.",
    content: localContent,
  };

  const settings = getSettingsValues();
  const shouldTryRemote = settings.liveMode && !overrides.skipRemote;

  if (!shouldTryRemote) {
    state.currentResult = fallbackResult;
    renderCurrentResult();
    setResultStatus("Lokaler Premium-Generator aktiv.", "default");
    return;
  }

  try {
    setGeneratingState(true);
    setResultStatus(`OpenAI generiert gerade neuen Content mit ${settings.model}...`, "live");

    const remoteContent = await generateWithOpenAI({
      form,
      topic,
      language,
      settings,
      modifier: state.currentModifier,
    });

    state.currentResult = {
      ...fallbackResult,
      source: "openai",
      model: settings.model,
      note: `Live generiert mit ${settings.model}.`,
      content: remoteContent,
    };

    renderCurrentResult();
    setResultStatus(`Live generiert mit ${settings.model}.`, "live");
  } catch (error) {
    state.currentResult = {
      ...fallbackResult,
      note: "OpenAI war nicht erreichbar. Lokale Premium-Vorlage verwendet.",
    };

    renderCurrentResult();
    setResultStatus(
      `OpenAI-Fehler: ${error instanceof Error ? error.message : "Unbekannter Fehler"}. Lokale Vorlage verwendet.`,
      "error",
    );
    showToast("OpenAI konnte nicht genutzt werden. Lokale Vorlage aktiv.");
  } finally {
    setGeneratingState(false);
  }
}

async function generateWithOpenAI({ form, topic, language, settings, modifier }) {
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      apiKey: settings.apiKey,
      model: settings.model,
      theme: form.theme,
      language,
      tone: form.tone,
      length: form.length,
      contentType: form.contentType,
      goal: form.goal,
      modifier,
      topicContext: buildTopicContextForApi(topic, language),
    }),
  });

  const data = await response.json();

  if (!response.ok || !data.ok) {
    throw new Error(data.error || "Die OpenAI-Antwort konnte nicht verarbeitet werden.");
  }

  return normalizeRemoteContent(data.content);
}

function buildTopicContextForApi(topic, language) {
  const locale = topic[language];

  return {
    name: locale.name,
    surface: locale.surface,
    pattern: locale.pattern,
    root: locale.root,
    truth: locale.truth,
    healing: locale.healing,
    falseBelief: locale.falseBelief,
    keywords: locale.keywords,
    exampleHooks: [
      ...(locale.hooks || []).slice(0, 2),
      ...(locale.viralHooks || []).slice(0, 1),
    ],
    imageIdeas: (locale.imageIdeas || []).slice(0, 2),
    videoIdeas: (locale.videoIdeas || []).slice(0, 2),
  };
}

function normalizeRemoteContent(content) {
  const hashtags = normalizeStringList(content.hashtags, { prefixHash: true, exact: 5 });
  const keywords = normalizeStringList(content.keywords, { minItems: 5, maxItems: 8 });

  if (hashtags.length !== 5) {
    throw new Error("Die Live-Antwort enthielt nicht genau 5 Hashtags.");
  }

  if (keywords.length < 5) {
    throw new Error("Die Live-Antwort enthielt zu wenige Keywords.");
  }

  return {
    hook: String(content.hook || "").trim(),
    body: String(content.body || content.reelText || "").trim(),
    caption: String(content.caption || "").trim(),
    cta: String(content.cta || "").trim(),
    hashtags,
    imageIdea: String(content.imageIdea || "").trim(),
    videoIdea: String(content.videoIdea || "").trim(),
    keywords,
  };
}

function normalizeStringList(items, { prefixHash = false, exact, minItems = 0, maxItems } = {}) {
  const list = Array.isArray(items)
    ? items
        .map((item) => String(item || "").trim())
        .filter(Boolean)
        .map((item) => (prefixHash && !item.startsWith("#") ? `#${item.replace(/^#+/, "")}` : item))
    : [];

  if (typeof maxItems === "number") {
    list.splice(maxItems);
  }

  if (typeof exact === "number") {
    return list.slice(0, exact);
  }

  return list.slice(0, Math.max(minItems, list.length));
}

function getLanguageFrames(language) {
  if (language === "en") {
    return {
      looksLike: "often looks like",
      patternIntro: "The pattern behind it:",
      psychologyIntro: "Psychologically, this often happens:",
      beliefIntro: "As long as you believe",
      beliefOutro: "you stay trapped in the old cycle.",
      misread: "is often misunderstood.",
      outerIntro: "On the outside it can look like",
      innerIntro: "inside it is often",
      shift:
        "That is where the shift happens: you stop romanticizing the pattern and start seeing it clearly.",
    };
  }

  return {
    looksLike: "wirkt oft wie",
    patternIntro: "Das Muster dahinter:",
    psychologyIntro: "Psychologisch passiert haeufig Folgendes:",
    beliefIntro: "Solange du glaubst,",
    beliefOutro: "bleibst du im alten Film.",
    misread: "wird oft falsch gelesen.",
    outerIntro: "Von aussen wirkt es wie",
    innerIntro: "innerlich ist es haeufig",
    shift:
      "Genau dort entsteht die Wende: Du liest das Muster nicht mehr romantisch, sondern klar.",
  };
}

function buildContent({ form, topic, language, variant, forceHookMode }) {
  const locale = topic[language];
  const tone = TONE_LIBRARY[language][form.tone] || TONE_LIBRARY[language].emotional;
  const frames = getLanguageFrames(language);
  const seed = hashValue(
    [
      locale.name,
      form.theme,
      form.language,
      form.tone,
      form.length,
      form.contentType,
      form.goal,
      variant,
      forceHookMode || "base",
    ].join("|"),
  );

  const hookPool = selectHookPool(locale, form.tone, forceHookMode);
  const hook = pickFromArray(hookPool, seed);

  const baseLines = [
    tone.opener,
    `${capitalize(locale.name)} ${frames.looksLike} ${locale.surface}.`,
    `${frames.patternIntro} ${locale.pattern}.`,
    `${frames.psychologyIntro} ${locale.root}.`,
    locale.truth,
    tone.bridge,
    `${frames.beliefIntro} ${locale.falseBelief}, ${frames.beliefOutro}`,
    locale.healing,
    tone.closer,
  ];

  const lineCount = LENGTH_LIBRARY[form.length]?.lines || LENGTH_LIBRARY.mittel.lines;
  const selectedLines = baseLines.slice(0, Math.max(4, lineCount));
  const body = formatBodyByContentType(selectedLines, form.contentType);

  const captionSentences = [
    `${capitalize(locale.name)} ${frames.misread}`,
    `${frames.outerIntro} ${locale.surface}, ${frames.innerIntro} ${locale.root}.`,
    locale.truth,
    tone.bridge,
    locale.healing,
    frames.shift,
  ].slice(0, LENGTH_LIBRARY[form.length]?.captionSentences || 4);
  const caption = captionSentences.join(" ");

  const cta = pickFromArray(GOAL_LIBRARY[language][form.goal], seed + 11);
  const imageIdea = pickFromArray(locale.imageIdeas, seed + 13);
  const videoIdea = pickFromArray(locale.videoIdeas, seed + 17);
  const keywords = dedupe([locale.name, ...locale.keywords]).slice(0, 7);
  const hashtags = locale.hashtags.slice(0, 5);

  return {
    hook,
    body,
    caption,
    cta,
    hashtags,
    imageIdea,
    videoIdea,
    keywords,
  };
}

function selectHookPool(locale, tone, forceHookMode) {
  if (forceHookMode === "viral") {
    return locale.viralHooks;
  }

  if (tone === "hart") {
    return locale.hardHooks;
  }

  if (tone === "emotional") {
    return locale.emotionalHooks;
  }

  if (tone === "viral") {
    return locale.viralHooks;
  }

  return locale.hooks;
}

function formatBodyByContentType(lines, contentType) {
  if (contentType === "story") {
    const slides = lines.slice(0, 4);
    return slides
      .map((line, index) => `Story ${index + 1}\n${line}`)
      .join("\n\n");
  }

  if (contentType === "karussell") {
    const slides = lines.slice(0, 5);
    return slides
      .map((line, index) => `Slide ${index + 1}\n${line}`)
      .join("\n\n");
  }

  if (contentType === "post") {
    return lines.slice(0, 5).join("\n\n");
  }

  return lines.join("\n");
}

function resolveTopic(input) {
  const normalized = normalizeText(input);
  const found = TOPICS.find((topic) =>
    topic.aliases.some((alias) => normalized.includes(normalizeText(alias))),
  );

  if (found) {
    return found;
  }

  return buildFallbackTopic(input);
}

function buildFallbackTopic(theme) {
  const cleanTheme = theme.trim() || "Mindset";

  return {
    key: `fallback-${normalizeText(cleanTheme)}`,
    aliases: [cleanTheme],
    bestFormat: "Reel",
    de: {
      name: cleanTheme,
      hooks: [
        `${cleanTheme} trifft oft tiefer, als viele nach aussen zeigen.`,
        `Hinter ${cleanTheme} liegt oft mehr Psychologie als blosse Emotion.`,
        `${cleanTheme} zeigt dir meistens, wo alte Muster noch in dir arbeiten.`,
      ],
      hardHooks: [
        `${cleanTheme} ist kein Zufall. Es ist ein Muster.`,
        `Wenn dich ${cleanTheme} immer wieder trifft, steckt oft mehr dahinter als Pech.`,
      ],
      emotionalHooks: [
        `${cleanTheme} tut oft dort weh, wo man sich nach Sicherheit sehnt.`,
        `Gerade bei ${cleanTheme} wird sichtbar, was innerlich noch Heilung braucht.`,
      ],
      viralHooks: [
        `Warum ${cleanTheme} so viele Menschen mitten ins Herz trifft.`,
        `Die psychologische Wahrheit hinter ${cleanTheme}.`,
      ],
      surface: "Gefuehlen, die nach aussen oft kleiner wirken als sie innerlich sind",
      pattern: "immer wieder an denselben Schmerzpunkt oder dieselbe Dynamik zurueckzugeraten",
      root:
        "unbewusste Muster, Nervensystem-Reaktionen und alte Beziehungserfahrungen",
      truth:
        "Was dich immer wieder triggert, will meist nicht bestraft, sondern verstanden werden.",
      healing:
        "Heilung beginnt, wenn du dem Thema nicht nur emotional, sondern auch bewusst begegnest.",
      falseBelief:
        "wenn du es nur lange genug wegdrueckst, wird das Thema irgendwann von allein leise",
      imageIdeas: [
        "Emotionales Schwarz-Weiss-Portraet mit goldener Lichtkante",
        "Minimalistische Statement-Typografie auf schwarzem Hintergrund mit Goldakzenten",
        "Nachdenklicher Blick im Low-Key-Licht mit viel Negativraum",
      ],
      videoIdeas: [
        "Cinematic B-Roll mit ruhigen Close-ups, dunklem Hintergrund und goldener Typo",
        "Langsamer Walk bei Nacht mit emotionalem Voiceover",
        "Moody Close-up mit Blick aus dem Fenster und klarer Statement-Line",
      ],
      keywords: [
        cleanTheme,
        "Psychologie",
        "emotionale Heilung",
        "Muster",
        "Selbstwert",
        "Mindset",
      ],
      hashtags: [
        "#mindset",
        "#psychologie",
        "#emotionaleheilung",
        "#selbstwert",
        "#mindsetrealtalk",
      ],
    },
    en: {
      name: cleanTheme,
      hooks: [
        `${cleanTheme} usually goes deeper than people show on the outside.`,
        `Behind ${cleanTheme}, there is often more psychology than simple emotion.`,
        `${cleanTheme} often reveals where old patterns are still active inside you.`,
      ],
      hardHooks: [
        `${cleanTheme} is not random. It is a pattern.`,
        `If ${cleanTheme} keeps hitting you, there is usually more behind it than bad luck.`,
      ],
      emotionalHooks: [
        `${cleanTheme} often hurts exactly where you long for safety.`,
        `${cleanTheme} reveals the places in you that still need healing.`,
      ],
      viralHooks: [
        `Why ${cleanTheme} hits so many people right in the heart.`,
        `The psychological truth behind ${cleanTheme}.`,
      ],
      surface: "feelings that look smaller on the outside than they feel on the inside",
      pattern: "getting pulled back into the same pain point or dynamic again and again",
      root: "unconscious patterns, nervous system reactions, and old relationship experiences",
      truth: "What keeps triggering you usually wants to be understood, not judged.",
      healing: "Healing starts when you face the theme consciously instead of only emotionally.",
      falseBelief: "if you push it away long enough, it will disappear on its own",
      imageIdeas: [
        "Emotional black-and-white portrait with a gold light edge",
        "Minimal statement typography on black with refined gold accents",
        "Thoughtful face in low-key light with strong negative space",
      ],
      videoIdeas: [
        "Cinematic close-ups, dark background, and elegant gold subtitle treatment",
        "Slow night walk with emotional voiceover",
        "Moody window shot with a clean statement line on screen",
      ],
      keywords: [
        cleanTheme,
        "psychology",
        "emotional healing",
        "patterns",
        "self-worth",
        "mindset",
      ],
      hashtags: [
        "#mindset",
        "#psychology",
        "#emotionalhealing",
        "#selfworth",
        "#mindsetrealtalk",
      ],
    },
  };
}

function renderTopicSuggestions() {
  elements.topicSuggestions.innerHTML = "";
  TOPICS.forEach((topic) => {
    const button = document.createElement("button");
    button.className = "chip";
    button.type = "button";
    button.textContent = topic.de.name;
    button.addEventListener("click", async () => {
      elements.theme.value = topic.de.name;
      state.variant += 1;
      await generateCurrent();
    });
    elements.topicSuggestions.appendChild(button);
  });
}

function renderDailySuggestions(forceShuffle = false) {
  const shiftBase = forceShuffle ? state.variant + Date.now() : getDaySeed();
  const picks = DAILY_SHIFTS.map((shift) => TOPICS[(shiftBase + shift) % TOPICS.length]);

  elements.dailySuggestions.innerHTML = "";

  picks.forEach((topic, index) => {
    const card = document.createElement("article");
    card.className = "daily-card";

    const angle =
      topic.de.viralHooks[index % topic.de.viralHooks.length] ||
      topic.de.hooks[0];

    card.innerHTML = `
      <strong>${topic.de.name}</strong>
      <p>${angle}</p>
      <div class="daily-card-footer">
        <span class="daily-tag">${topic.bestFormat}</span>
      </div>
    `;

    const useButton = document.createElement("button");
    useButton.type = "button";
    useButton.className = "use-topic-button";
    useButton.textContent = "Thema nutzen";
    useButton.addEventListener("click", async () => {
      elements.theme.value = topic.de.name;
      state.variant += 1;
      await generateCurrent();
    });

    card.querySelector(".daily-card-footer").appendChild(useButton);
    elements.dailySuggestions.appendChild(card);
  });
}

function renderCurrentResult() {
  if (!state.currentResult) {
    return;
  }

  const { form, content } = state.currentResult;
  const labels = UI_LABELS.de;

  elements.resultTitle.textContent = `${state.currentResult.content.hook.slice(0, 58)}${
    state.currentResult.content.hook.length > 58 ? "..." : ""
  }`;

  const metaItems = [
    state.currentResult.source === "openai"
      ? `OpenAI · ${state.currentResult.model}`
      : "Lokale Vorlage",
    form.theme,
    form.language === "de" ? "Deutsch" : "English",
    form.tone,
    form.contentType,
    form.goal,
  ];

  elements.resultMeta.innerHTML = metaItems
    .map((item) => `<span class="meta-pill">${escapeHtml(item)}</span>`)
    .join("");

  const sections = [
    { key: "hook", title: labels.hook, value: content.hook },
    {
      key: "body",
      title: labels.body[form.contentType] || labels.body.reel,
      value: content.body,
    },
    { key: "caption", title: labels.caption, value: content.caption },
    { key: "cta", title: labels.cta, value: content.cta },
    { key: "hashtags", title: labels.hashtags, value: content.hashtags.join(" ") },
    { key: "imageIdea", title: labels.imageIdea, value: content.imageIdea },
    { key: "videoIdea", title: labels.videoIdea, value: content.videoIdea },
    { key: "keywords", title: labels.keywords, value: content.keywords.join(", ") },
  ];

  elements.resultGrid.innerHTML = "";

  sections.forEach((section) => {
    const card = document.createElement("article");
    card.className = "output-card";

    const title = document.createElement("div");
    title.className = "output-card-header";
    title.innerHTML = `
      <div>
        <h3>${section.title}</h3>
      </div>
    `;

    const copyButton = document.createElement("button");
    copyButton.type = "button";
    copyButton.className = "copy-button";
    copyButton.textContent = "Copy";
    copyButton.addEventListener("click", async () => {
      await copyText(section.value);
      showToast(`${section.title} kopiert`);
    });

    title.appendChild(copyButton);

    const contentNode = document.createElement("pre");
    contentNode.textContent = section.value;

    card.append(title, contentNode);
    elements.resultGrid.appendChild(card);
  });
}

function saveCurrent(markFavorite) {
  if (!state.currentResult) {
    return;
  }

  const existing = state.saved.find(
    (item) =>
      item.content.hook === state.currentResult.content.hook &&
      item.form.theme === state.currentResult.form.theme &&
      item.form.language === state.currentResult.form.language,
  );

  if (existing) {
    if (markFavorite) {
      existing.favorite = true;
      persistSavedIdeas();
      renderSavedIdeas();
      showToast("Bereits gespeichert und als Favorit markiert");
      return;
    }

    showToast("Diese Idee ist bereits gespeichert");
    return;
  }

  const payload = {
    ...state.currentResult,
    favorite: Boolean(markFavorite),
  };

  state.saved.unshift(payload);
  persistSavedIdeas();
  renderSavedIdeas();
  showToast(markFavorite ? "Idee als Favorit gespeichert" : "Idee gespeichert");
}

function renderSavedIdeasLegacy() {
  const items =
    state.filter === "favorites"
      ? state.saved.filter((item) => item.favorite)
      : state.saved;

  if (!items.length) {
    elements.savedList.innerHTML = `
      <div class="empty-state">
        Noch keine Ideen gespeichert. Generiere zuerst einen Post und speichere ihn dann hier.
      </div>
    `;
    return;
  }

  elements.savedList.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "saved-card";
    const created = new Date(item.createdAt).toLocaleDateString("de-DE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    card.innerHTML = `
      <div class="saved-card-top">
        <div>
          <span class="label">${escapeHtml(item.form.contentType)}</span>
          <h3>${escapeHtml(item.form.theme)}</h3>
        </div>
        <button class="icon-button ${item.favorite ? "favorite" : ""}" type="button">
          ${item.favorite ? "★" : "☆"}
        </button>
      </div>
      <p>${escapeHtml(item.content.hook)}</p>
      <p>${escapeHtml(created)} · ${escapeHtml(item.form.goal)}</p>
      <div class="saved-card-actions">
        <button class="secondary-button load-button" type="button">Laden</button>
        <button class="secondary-button copy-hook-button" type="button">Hook copy</button>
        <button class="secondary-button delete-button" type="button">Loeschen</button>
      </div>
    `;

    const favoriteButton = card.querySelector(".icon-button");
    favoriteButton.addEventListener("click", () => toggleFavorite(item.id));

    card.querySelector(".load-button").addEventListener("click", () => loadSavedIdea(item.id));
    card.querySelector(".copy-hook-button").addEventListener("click", async () => {
      await copyText(item.content.hook);
      showToast("Hook kopiert");
    });
    card.querySelector(".delete-button").addEventListener("click", () => removeSavedIdea(item.id));

    elements.savedList.appendChild(card);
  });
}

function toggleFavorite(id) {
  const target = state.saved.find((item) => item.id === id);
  if (!target) {
    return;
  }

  target.favorite = !target.favorite;
  persistSavedIdeas();
  renderSavedIdeas();
}

function loadSavedIdeaLegacy(id) {
  const target = state.saved.find((item) => item.id === id);
  if (!target) {
    return;
  }

  elements.theme.value = target.form.theme;
  elements.language.value = target.form.language;
  elements.tone.value = target.form.tone;
  elements.length.value = target.form.length;
  elements.contentType.value = target.form.contentType;
  elements.goal.value = target.form.goal;

  state.currentResult = JSON.parse(JSON.stringify(target));
  renderCurrentResult();
  showToast("Gespeicherte Idee geladen");
}

function removeSavedIdea(id) {
  state.saved = state.saved.filter((item) => item.id !== id);
  persistSavedIdeas();
  renderSavedIdeas();
  showToast("Idee geloescht");
}

function persistSavedIdeas() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.saved));
}

function loadSavedIdeas() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    return [];
  }
}

async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
  } catch (error) {
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "true");
    textarea.style.position = "absolute";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("visible");
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    elements.toast.classList.remove("visible");
  }, 1800);
}

function getDaySeed() {
  const now = new Date();
  const dayString = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  return Math.abs(hashValue(dayString)) % TOPICS.length;
}

function hashValue(input) {
  let hash = 0;
  for (let index = 0; index < input.length; index += 1) {
    hash = (hash << 5) - hash + input.charCodeAt(index);
    hash |= 0;
  }
  return Math.abs(hash);
}

function pickFromArray(array, seed) {
  if (!array.length) {
    return "";
  }

  return array[Math.abs(seed) % array.length];
}

function dedupe(items) {
  return [...new Set(items)];
}

function normalizeText(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function capitalize(value) {
  if (!value) {
    return value;
  }

  return `${value.charAt(0).toUpperCase()}${value.slice(1)}`;
}

function escapeHtmlLegacy(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

init();

function renderSavedIdeas() {
  const items =
    state.filter === "favorites"
      ? state.saved.filter((item) => item.favorite)
      : state.saved;

  if (!items.length) {
    elements.savedList.innerHTML = `
      <div class="empty-state">
        Noch keine Ideen gespeichert. Generiere zuerst einen Post und speichere ihn dann hier.
      </div>
    `;
    return;
  }

  elements.savedList.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "saved-card";
    const created = new Date(item.createdAt).toLocaleDateString("de-DE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    card.innerHTML = `
      <div class="saved-card-top">
        <div>
          <span class="label">${escapeHtml(item.form.contentType)}</span>
          <h3>${escapeHtml(item.form.theme)}</h3>
        </div>
        <button class="icon-button ${item.favorite ? "favorite" : ""}" type="button">
          ${item.favorite ? "&#9733;" : "&#9734;"}
        </button>
      </div>
      <p>${escapeHtml(item.content.hook)}</p>
      <p>${escapeHtml(created)} · ${escapeHtml(item.form.goal)}</p>
      <div class="saved-card-actions">
        <button class="secondary-button load-button" type="button">Laden</button>
        <button class="secondary-button copy-hook-button" type="button">Hook copy</button>
        <button class="secondary-button delete-button" type="button">Loeschen</button>
      </div>
    `;

    card.querySelector(".icon-button").addEventListener("click", () => toggleFavorite(item.id));
    card.querySelector(".load-button").addEventListener("click", () => loadSavedIdea(item.id));
    card.querySelector(".copy-hook-button").addEventListener("click", async () => {
      await copyText(item.content.hook);
      showToast("Hook kopiert");
    });
    card.querySelector(".delete-button").addEventListener("click", () => removeSavedIdea(item.id));

    elements.savedList.appendChild(card);
  });
}

function loadSavedIdea(id) {
  const target = state.saved.find((item) => item.id === id);
  if (!target) {
    return;
  }

  elements.theme.value = target.form.theme;
  elements.language.value = target.form.language;
  elements.tone.value = target.form.tone;
  elements.length.value = target.form.length;
  elements.contentType.value = target.form.contentType;
  elements.goal.value = target.form.goal;

  state.currentResult = JSON.parse(JSON.stringify(target));
  renderCurrentResult();
  setResultStatus(
    target.note || "Gespeicherte Idee geladen.",
    target.source === "openai" ? "live" : "default",
  );
  showToast("Gespeicherte Idee geladen");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
