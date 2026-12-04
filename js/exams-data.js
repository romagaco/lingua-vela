/**
 * LinguaVela — English Level & Diagnostic Exams Data (js/exams-data.js)
 *
 * 49-item randomized question bank (7 items per CEFR level: a0 Pre-A1 -> c2 Mastery),
 * including 14 Error Detection (Click-the-Error) items (2 per level), plus MCQ,
 * Cloze Fill-in-the-Blank, Reading Comprehension, and Listening items.
 *
 * Each exam session samples a balanced subset per level and shuffles both
 * question order and option order so learners cannot rely on memorization.
 */

window.LINGUAVELA_EXAMS_DATA = {
  levelOrder: ["a0", "a1", "a2", "b1", "b2", "c1", "c2"],

  levels: {
    a0: {
      cefr: "Pre-A1",
      badge: "⚓",
      rankEs: "Terrícola (Landlubber)",
      rankEn: "Landlubber (Pre-A1)",
      grades: { es: "Grados K–1", en: "Grades K–1" },
      summary: {
        es: "Estás comenzando tu travesía. Reconoces vocabulario esencial y estructuras básicas con «to be» y pronombres.",
        en: "You are at the foundational stage, recognizing core vocabulary and basic 'to be' + pronoun patterns.",
      },
      lessonHref: "lesson-a0.html",
    },
    a1: {
      cefr: "A1",
      badge: "🪣",
      rankEs: "Grumete (Cabin Mate)",
      rankEn: "Cabin Mate (A1)",
      grades: { es: "Grados 1–2", en: "Grades 1–2" },
      summary: {
        es: "Manejas expresiones cotidianas, rutinas en Present Simple, cuantificadores y preguntas básicas.",
        en: "You handle everyday expressions, Present Simple routines, basic quantifiers, and simple questions.",
      },
      lessonHref: "lesson-a1.html",
    },
    a2: {
      cefr: "A2",
      badge: "🪢",
      rankEs: "Marinero de Cubierta (Deckhand)",
      rankEn: "Deckhand (A2)",
      grades: { es: "Grados 3–4", en: "Grades 3–4" },
      summary: {
        es: "Puedes comunicarte sobre experiencias pasadas, planes futuros, comparaciones y situaciones prácticas.",
        en: "You communicate effectively about past events, future plans, comparisons, and daily situations.",
      },
      lessonHref: "lesson-a2.html",
    },
    b1: {
      cefr: "B1",
      badge: "⛵",
      rankEs: "Marinero (Sailor)",
      rankEn: "Sailor (B1)",
      grades: { es: "Grados 5–6", en: "Grades 5–6" },
      summary: {
        es: "Tienes independencia intermedia: conectas ideas complejas, manejas voz pasiva, condicionales y estilo indirecto.",
        en: "You demonstrate intermediate independence: connecting clauses, passive voice, conditionals, and reported speech.",
      },
      lessonHref: "lesson-b1.html",
    },
    b2: {
      cefr: "B2",
      badge: "🪈",
      rankEs: "Contramaestre (Bosun)",
      rankEn: "Bosun (B2)",
      grades: { es: "Grados 7–8", en: "Grades 7–8" },
      summary: {
        es: "Comprendes textos exigentes, condicionales mixtos, modales pasados y matices de estilo con fluidez.",
        en: "You handle demanding texts, mixed conditionals, past modals, and stylistic nuances with fluency.",
      },
      lessonHref: "lesson-b2.html",
    },
    c1: {
      cefr: "C1",
      badge: "🧭",
      rankEs: "Navegante (Navigator)",
      rankEn: "Navigator (C1)",
      grades: { es: "Grados 9–10", en: "Grades 9–10" },
      summary: {
        es: "Dominas estructuras académicas y profesionales: inversión, paralelismo, cláusulas participiales y precisión léxica.",
        en: "You command academic and professional English: inversion, parallelism, participle clauses, and lexical precision.",
      },
      lessonHref: "lesson-c1.html",
    },
    c2: {
      cefr: "C2",
      badge: "☸️",
      rankEs: "Capitán (Captain)",
      rankEn: "Captain (C2)",
      grades: { es: "Grados 11–12", en: "Grades 11–12" },
      summary: {
        es: "Nivel de maestría cercano al nativo: control retórico, subjuntivo formal, elipsis y pragmática avanzada.",
        en: "Near-native mastery: rhetorical control, formal subjunctive, ellipsis, and subtle pragmatic nuance.",
      },
      lessonHref: "lesson-c2.html",
    },
  },

  domains: {
    grammar: {
      es: "Gramática y Sintaxis",
      en: "Grammar & Syntax",
      tipEs: "Refuerza las fórmulas y reglas clave en la Guía Completa de Gramática de tu nivel.",
      tipEn: "Review core formulas and sentence patterns in your level's Complete Grammar Guide.",
      practiceHref: "grammar.html",
    },
    vocabulary: {
      es: "Vocabulario y Colocaciones",
      en: "Vocabulary & Collocations",
      tipEs: "Practica flashcards, escenas interactivas y colocaciones en contexto.",
      tipEn: "Practice themed flashcards, interactive scenes, and collocations in context.",
      practiceHref: "vocabulary.html",
    },
    error_spotting: {
      es: "Detección de Errores",
      en: "Error Detection & Proofreading",
      tipEs: "Entrena el ojo crítico con el Detective de Errores en vivo.",
      tipEn: "Sharpen your proofreading eye with the Real-World Error Detective.",
      practiceHref: "real-world.html",
    },
    cloze: {
      es: "Completar y Estructura",
      en: "Cloze & Sentence Building",
      tipEs: "Practica recordar formas exactas (verbos, preposiciones y auxiliares) sin pistas.",
      tipEn: "Practice recalling exact forms (verbs, prepositions, auxiliaries) from memory.",
      practiceHref: "builder.html",
    },
    comprehension: {
      es: "Lectura y Comprensión Auditiva",
      en: "Reading & Listening",
      tipEs: "Escucha diálogos reales a velocidad normal/lenta y analiza textos breves.",
      tipEn: "Train with real audio dialogues and short reading passages.",
      practiceHref: "listening.html",
    },
  },

  questions: [
    /* ===================== PRE-A1 (a0) — 7 items ===================== */
    {
      id: "ex-a0-1",
      level: "a0",
      domain: "grammar",
      type: "mcq",
      prompt: {
        es: "Elige la oración correcta con el verbo «to be»:",
        en: "Choose the correct sentence with the verb 'to be':",
      },
      options: [
        "They is from Guatemala.",
        "They are from Guatemala.",
        "They am from Guatemala.",
        "They be from Guatemala.",
      ],
      correct: 1,
      explanation: {
        es: "Con «they» siempre se usa «are».",
        en: "'They' always takes 'are'.",
      },
    },
    {
      id: "ex-a0-2",
      level: "a0",
      domain: "cloze",
      type: "fill",
      prompt: {
        es: "Escribe el artículo correcto (a / an):",
        en: "Type the correct article (a / an):",
      },
      sentenceBefore: "I eat ",
      sentenceAfter: " orange every morning.",
      placeholder: "a / an",
      acceptableAnswers: ["an"],
      explanation: {
        es: "Antes de sonido vocal («orange») se usa «an».",
        en: "Before a vowel sound ('orange'), use 'an'.",
      },
    },
    {
      id: "ex-a0-3",
      level: "a0",
      domain: "vocabulary",
      type: "mcq",
      prompt: {
        es: "¿Cuál palabra describe un objeto de la cocina?",
        en: "Which word is an item found in a kitchen?",
      },
      options: ["Pillow", "Spoon", "Tire", "Giraffe"],
      correct: 1,
      explanation: {
        es: "«Spoon» (cuchara) es un utensilio de cocina.",
        en: "'Spoon' is a kitchen utensil.",
      },
    },
    {
      id: "ex-a0-4",
      level: "a0",
      domain: "error_spotting",
      type: "error",
      prompt: {
        es: "Haz clic en la palabra con error:",
        en: "Click directly on the mistake in this sentence:",
      },
      segments: ["She", "have", "two", "blue", "notebooks."],
      errorIdx: 1,
      correction: "has",
      explanation: {
        es: "Con «she» se usa «has», no «have».",
        en: "With 'she', use 'has', not 'have'.",
      },
    },
    {
      id: "ex-a0-5",
      level: "a0",
      domain: "error_spotting",
      type: "error",
      prompt: {
        es: "Haz clic en el error de esta oración:",
        en: "Click directly on the error in this sentence:",
      },
      segments: ["My", "keys", "is", "on", "the", "table."],
      errorIdx: 2,
      correction: "are",
      explanation: {
        es: "«Keys» es plural, por lo que requiere «are».",
        en: "'Keys' is plural, so it requires 'are'.",
      },
    },
    {
      id: "ex-a0-6",
      level: "a0",
      domain: "grammar",
      type: "mcq",
      prompt: {
        es: "Elige la pregunta correcta:",
        en: "Choose the correct question:",
      },
      options: [
        "Where are my shoes?",
        "Where my shoes are?",
        "Where is my shoes?",
        "Are where my shoes?",
      ],
      correct: 0,
      explanation: {
        es: "En preguntas con Wh-, «are» va antes del sujeto plural «my shoes».",
        en: "In Wh- questions, 'are' precedes the plural subject 'my shoes'.",
      },
    },
    {
      id: "ex-a0-7",
      level: "a0",
      domain: "comprehension",
      type: "listening",
      prompt: {
        es: "Escucha el audio y responde: ¿De qué color es la mochila?",
        en: "Listen to the audio and answer: What color is the backpack?",
      },
      audioText: "Hi, I am Lucas. I have a green backpack and a red pen.",
      options: ["Red", "Blue", "Green", "Yellow"],
      correct: 2,
      explanation: {
        es: "El audio dice: «I have a green backpack».",
        en: "The audio says: 'I have a green backpack.'",
      },
    },

    /* ===================== A1 — 7 items ===================== */
    {
      id: "ex-a1-1",
      level: "a1",
      domain: "error_spotting",
      type: "error",
      prompt: {
        es: "Haz clic en la palabra con error en esta oración:",
        en: "Click directly on the mistake in this sentence:",
      },
      segments: ["My", "brother", "work", "at", "a", "hospital."],
      errorIdx: 2,
      correction: "works",
      explanation: {
        es: "En Present Simple, con «my brother» (he) el verbo lleva -s: «works».",
        en: "In Present Simple, 3rd person singular ('my brother') takes -s: 'works'.",
      },
    },
    {
      id: "ex-a1-2",
      level: "a1",
      domain: "comprehension",
      type: "listening",
      prompt: {
        es: "Escucha el audio y responde: ¿A qué hora abre la panadería?",
        en: "Listen to the audio and answer: What time does the bakery open?",
      },
      audioText: "Good morning! Our bakery opens at seven thirty on Mondays, and we close at six.",
      options: ["At 6:00", "At 7:30", "At 8:00", "At 9:30"],
      correct: 1,
      explanation: {
        es: "El audio dice: «opens at seven thirty» (7:30).",
        en: "The audio states: 'opens at seven thirty' (7:30).",
      },
    },
    {
      id: "ex-a1-3",
      level: "a1",
      domain: "cloze",
      type: "fill",
      prompt: {
        es: "Completa con la preposición de tiempo correcta (in / on / at):",
        en: "Fill in the correct time preposition (in / on / at):",
      },
      sentenceBefore: "Our English class is ",
      sentenceAfter: " Wednesday.",
      placeholder: "in / on / at",
      acceptableAnswers: ["on"],
      explanation: {
        es: "Los días de la semana llevan «on» (on Wednesday).",
        en: "Days of the week take 'on' (on Wednesday).",
      },
    },
    {
      id: "ex-a1-4",
      level: "a1",
      domain: "error_spotting",
      type: "error",
      prompt: {
        es: "Haz clic en el error de cuantificador o sustantivo:",
        en: "Click the noun or quantifier error:",
      },
      segments: ["How", "much", "apples", "do", "we", "need", "for", "the", "pie?"],
      errorIdx: 1,
      correction: "many",
      explanation: {
        es: "«Apples» es contable en plural, así que se pregunta «How many apples».",
        en: "'Apples' is plural countable, so use 'How many apples'.",
      },
    },
    {
      id: "ex-a1-5",
      level: "a1",
      domain: "grammar",
      type: "mcq",
      prompt: {
        es: "Elige la posición correcta del adverbio de frecuencia:",
        en: "Choose the sentence with correct adverb placement:",
      },
      options: [
        "She is always on time for class.",
        "She always is on time for class.",
        "Always she is on time for class.",
        "She is on time always for class.",
      ],
      correct: 0,
      explanation: {
        es: "Los adverbios de frecuencia van después del verbo «to be» («is always»).",
        en: "Frequency adverbs follow the verb 'to be' ('is always').",
      },
    },
    {
      id: "ex-a1-6",
      level: "a1",
      domain: "vocabulary",
      type: "mcq",
      prompt: {
        es: "Elige el plural irregular correcto:",
        en: "Choose the correct irregular plural:",
      },
      options: [
        "The children are playing outside.",
        "The childs are playing outside.",
        "The childrens are playing outside.",
        "The child are playing outside.",
      ],
      correct: 0,
      explanation: {
        es: "El plural irregular de «child» es «children».",
        en: "The irregular plural of 'child' is 'children'.",
      },
    },
    {
      id: "ex-a1-7",
      level: "a1",
      domain: "cloze",
      type: "fill",
      prompt: {
        es: "Completa con el pronombre de objeto correcto (me / him / her):",
        en: "Type the correct object pronoun:",
      },
      sentenceBefore: "Carlos is busy. Please call ",
      sentenceAfter: " later.",
      placeholder: "pronoun",
      acceptableAnswers: ["him"],
      explanation: {
        es: "Para referirnos a Carlos después del verbo «call», usamos «him».",
        en: "Referring to Carlos after the verb 'call', use 'him'.",
      },
    },

    /* ===================== A2 — 7 items ===================== */
    {
      id: "ex-a2-1",
      level: "a2",
      domain: "grammar",
      type: "mcq",
      prompt: {
        es: "Elige la opción correcta para una acción interrumpida en el pasado:",
        en: "Choose the correct form for an interrupted past action:",
      },
      options: [
        "I was walking home when it started to rain.",
        "I walked home when it was start to rain.",
        "I am walking home when it started to rain.",
        "I was walk home when it started to rain.",
      ],
      correct: 0,
      explanation: {
        es: "Past Continuous («was walking») para la acción en curso + Past Simple («started») para la interrupción.",
        en: "Past Continuous ('was walking') for background action + Past Simple ('started') for the interruption.",
      },
    },
    {
      id: "ex-a2-2",
      level: "a2",
      domain: "error_spotting",
      type: "error",
      prompt: {
        es: "Haz clic en el fragmento incorrecto:",
        en: "Click directly on the flawed word:",
      },
      segments: ["Have", "you", "ever", "saw", "the", "Pacific", "Ocean?"],
      errorIdx: 3,
      correction: "seen",
      explanation: {
        es: "Present Perfect usa el participio pasado: «Have you ever seen...».",
        en: "Present Perfect requires the past participle: 'Have you ever seen...'.",
      },
    },
    {
      id: "ex-a2-3",
      level: "a2",
      domain: "vocabulary",
      type: "mcq",
      prompt: {
        es: "Completa con las palabras correctas: «___ going to park ___ car over ___.»",
        en: "Complete: '___ going to park ___ car over ___.'",
      },
      options: [
        "Their / they're / there",
        "They're / their / there",
        "There / their / they're",
        "They're / there / their",
      ],
      correct: 1,
      explanation: {
        es: "They're (They are) · their (posesivo) · there (lugar).",
        en: "They're (They are) · their (possessive) · there (place).",
      },
    },
    {
      id: "ex-a2-4",
      level: "a2",
      domain: "error_spotting",
      type: "error",
      prompt: {
        es: "Haz clic en el error de comparación o tiempo:",
        en: "Click the grammar error in this sentence:",
      },
      segments: ["Did", "you", "went", "to", "the", "concert", "last", "night?"],
      errorIdx: 2,
      correction: "go",
      explanation: {
        es: "Después del auxiliar «Did», el verbo vuelve a su forma base: «go».",
        en: "After the auxiliary 'Did', use the base verb 'go'.",
      },
    },
    {
      id: "ex-a2-5",
      level: "a2",
      domain: "grammar",
      type: "mcq",
      prompt: {
        es: "¿Cuál orden de adjetivos es natural en inglés?",
        en: "Which adjective order is natural in English?",
      },
      options: [
        "a small red wooden box",
        "a wooden red small box",
        "a red wooden small box",
        "a small wooden red box",
      ],
      correct: 0,
      explanation: {
        es: "El orden estándar es Tamaño (small) → Color (red) → Material (wooden).",
        en: "Standard adjective order is Size (small) → Color (red) → Material (wooden).",
      },
    },
    {
      id: "ex-a2-6",
      level: "a2",
      domain: "cloze",
      type: "fill",
      prompt: {
        es: "Completa el First Conditional (1 palabra):",
        en: "Complete the First Conditional (1 word):",
      },
      sentenceBefore: "If she studies tonight, she ",
      sentenceAfter: " pass the quiz tomorrow.",
      placeholder: "modal",
      acceptableAnswers: ["will"],
      explanation: {
        es: "En First Conditional, la cláusula de resultado usa «will».",
        en: "First Conditional uses 'will' in the result clause.",
      },
    },
    {
      id: "ex-a2-7",
      level: "a2",
      domain: "comprehension",
      type: "reading",
      prompt: {
        es: "Lee el mensaje y responde: ¿Por qué llega tarde Maya?",
        en: "Read the message and answer: Why is Maya arriving late?",
      },
      passage:
        "Hey Leo! My train was delayed because of heavy snow, so I'm going to arrive at 4:15 instead of 3:30. Please order a tea for me!",
      options: [
        "She missed her bus.",
        "Her train was delayed by snow.",
        "She is still ordering tea.",
        "The station closed at 3:30.",
      ],
      correct: 1,
      explanation: {
        es: "El mensaje indica que su tren se retrasó por la nieve («delayed because of heavy snow»).",
        en: "The message states her train was delayed because of heavy snow.",
      },
    },

    /* ===================== B1 — 7 items ===================== */
    {
      id: "ex-b1-1",
      level: "b1",
      domain: "grammar",
      type: "mcq",
      prompt: {
        es: "Completa el Second Conditional: «If I ___ more time, I would learn Japanese.»",
        en: "Complete the Second Conditional: 'If I ___ more time, I would learn Japanese.'",
      },
      options: ["have", "had", "would have", "will have"],
      correct: 1,
      explanation: {
        es: "Second Conditional usa Past Simple («had») en la cláusula con «if».",
        en: "Second Conditional uses Past Simple ('had') in the if-clause.",
      },
    },
    {
      id: "ex-b1-2",
      level: "b1",
      domain: "comprehension",
      type: "reading",
      prompt: {
        es: "Lee el aviso breve y responde: ¿Qué debe hacer el personal antes del viernes?",
        en: "Read the short notice and answer: What must staff do before Friday?",
      },
      passage:
        "Notice to all crew: Because the main server will be upgraded this Saturday, please back up any local project files before Friday at 5:00 PM. Cloud workspaces will remain accessible.",
      options: [
        "Avoid using cloud workspaces all week.",
        "Save local project files before Friday 5:00 PM.",
        "Upgrade the main server on Friday.",
        "Wait until Saturday to send files.",
      ],
      correct: 1,
      explanation: {
        es: "El aviso pide respaldar («back up») los archivos locales antes del viernes a las 5:00 PM.",
        en: "The notice asks staff to back up local project files before Friday at 5:00 PM.",
      },
    },
    {
      id: "ex-b1-3",
      level: "b1",
      domain: "cloze",
      type: "fill",
      prompt: {
        es: "Completa la voz pasiva en pasado (1 palabra):",
        en: "Complete the past passive voice (1 word):",
      },
      sentenceBefore: "This museum was ",
      sentenceAfter: " in 1928. (build)",
      placeholder: "past participle",
      acceptableAnswers: ["built"],
      explanation: {
        es: "El participio pasado de «build» es «built».",
        en: "The past participle of 'build' is 'built'.",
      },
    },
    {
      id: "ex-b1-4",
      level: "b1",
      domain: "error_spotting",
      type: "error",
      prompt: {
        es: "Haz clic en el error de estilo indirecto (Reported Speech):",
        en: "Click the error in this reported speech sentence:",
      },
      segments: ["She", "said", "me", "that", "the", "report", "was", "ready."],
      errorIdx: 1,
      correction: "told",
      explanation: {
        es: "Con objeto indirecto («me») se usa «told me», no «said me».",
        en: "Before an indirect object ('me'), use 'told', not 'said'.",
      },
    },
    {
      id: "ex-b1-5",
      level: "b1",
      domain: "error_spotting",
      type: "error",
      prompt: {
        es: "Haz clic en el pronombre con caso incorrecto:",
        en: "Click the pronoun with the wrong grammatical case:",
      },
      segments: ["Between", "you", "and", "I,", "this", "schedule", "needs", "adjustment."],
      errorIdx: 3,
      correction: "me",
      explanation: {
        es: "Después de la preposición «Between» va el pronombre objetivo «me».",
        en: "After the preposition 'Between', use the objective pronoun 'me'.",
      },
    },
    {
      id: "ex-b1-6",
      level: "b1",
      domain: "grammar",
      type: "mcq",
      prompt: {
        es: "¿Cómo se corrige este «comma splice»?: «It rained all morning, we stayed indoors.»",
        en: "How do you fix this comma splice: 'It rained all morning, we stayed indoors.'?",
      },
      options: [
        "It rained all morning, so we stayed indoors.",
        "It rained all morning we stayed indoors.",
        "It rained all morning, because we stayed indoors.",
        "It rained all morning; so we stayed indoors.",
      ],
      correct: 0,
      explanation: {
        es: "Dos cláusulas independientes se unen con coma + conjunción coordinante («, so»).",
        en: "Join two independent clauses with a comma + coordinating conjunction (', so').",
      },
    },
    {
      id: "ex-b1-7",
      level: "b1",
      domain: "vocabulary",
      type: "mcq",
      prompt: {
        es: "Elige la Question Tag correcta: «They haven't arrived yet, ___?»",
        en: "Choose the correct question tag: 'They haven't arrived yet, ___?'",
      },
      options: ["have they", "haven't they", "did they", "are they"],
      correct: 0,
      explanation: {
        es: "Oración negativa con «haven't» lleva tag afirmativa «have they?».",
        en: "A negative statement with 'haven't' takes the positive tag 'have they?'.",
      },
    },

    /* ===================== B2 — 7 items ===================== */
    {
      id: "ex-b2-1",
      level: "b2",
      domain: "error_spotting",
      type: "error",
      prompt: {
        es: "Haz clic en el error gramatical en esta oración:",
        en: "Click the grammatical error in this sentence:",
      },
      segments: ["I", "look", "forward", "to", "meet", "your", "team", "next", "week."],
      errorIdx: 4,
      correction: "meeting",
      explanation: {
        es: "En «look forward to», «to» es preposición, por lo que exige gerundio: «meeting».",
        en: "In 'look forward to', 'to' is a preposition, so it requires a gerund: 'meeting'.",
      },
    },
    {
      id: "ex-b2-2",
      level: "b2",
      domain: "grammar",
      type: "mcq",
      prompt: {
        es: "¿Cuál oración NO contiene un modificador colgante (dangling modifier)?",
        en: "Which sentence has NO dangling modifier?",
      },
      options: [
        "Walking down the pier, the sailboats looked colorful.",
        "After finishing the report, the lights were turned off.",
        "Walking down the pier, we admired the colorful sailboats.",
        "Having read the manual, the machine started easily.",
      ],
      correct: 2,
      explanation: {
        es: "El sujeto después de la coma («we») debe coincidir con quien realiza la acción inicial («Walking»).",
        en: "The subject right after the comma ('we') must match the doer of the opening phrase ('Walking').",
      },
    },
    {
      id: "ex-b2-3",
      level: "b2",
      domain: "vocabulary",
      type: "mcq",
      prompt: {
        es: "Completa la deducción pasada: «The ground is completely dry; it ___ rained last night.»",
        en: "Complete the past deduction: 'The ground is completely dry; it ___ rained last night.'",
      },
      options: ["must have", "can't have", "should have", "would have"],
      correct: 1,
      explanation: {
        es: "«Can't have + V3» expresa casi total certeza de que algo NO ocurrió en el pasado.",
        en: "'Can't have + V3' expresses near-certainty that something did NOT happen.",
      },
    },
    {
      id: "ex-b2-4",
      level: "b2",
      domain: "error_spotting",
      type: "error",
      prompt: {
        es: "Haz clic en el error en este Third Conditional:",
        en: "Click the error in this Third Conditional sentence:",
      },
      segments: ["If", "we", "would", "have", "checked", "earlier,", "we", "would", "have", "caught", "it."],
      errorIdx: 2,
      correction: "had",
      explanation: {
        es: "En la cláusula con «If» del 3.º condicional se usa «had + V3», nunca «would have».",
        en: "In the if-clause of a 3rd conditional, use 'had + V3', not 'would have'.",
      },
    },
    {
      id: "ex-b2-5",
      level: "b2",
      domain: "cloze",
      type: "fill",
      prompt: {
        es: "Completa la estructura causativa (1 palabra): «We had our roof ___ last month.»",
        en: "Complete the causative structure (1 word): 'We had our roof ___ last month.' (repair)",
      },
      sentenceBefore: "We had our roof ",
      sentenceAfter: " last month.",
      placeholder: "past participle",
      acceptableAnswers: ["repaired"],
      explanation: {
        es: "La estructura causativa es «have + objeto + participio pasado (repaired)».",
        en: "Causatives use 'have + object + past participle (repaired)'.",
      },
    },
    {
      id: "ex-b2-6",
      level: "b2",
      domain: "grammar",
      type: "mcq",
      prompt: {
        es: "Elige la opción correcta: «I stopped ___ a coffee because I needed a break.»",
        en: "Choose the correct meaning: 'I stopped ___ a coffee because I needed a break.'",
      },
      options: ["to buy", "buying", "buy", "bought"],
      correct: 0,
      explanation: {
        es: "«Stop + to + verb» significa detenerse con el propósito de hacer otra acción.",
        en: "'Stop + to-infinitive' means pausing in order to do something.",
      },
    },
    {
      id: "ex-b2-7",
      level: "b2",
      domain: "comprehension",
      type: "listening",
      prompt: {
        es: "Escucha el audio y responde: ¿Qué decidió el equipo finalmente?",
        en: "Listen to the audio and answer: What did the team finally decide?",
      },
      audioText: "Although the original vendor offered a discount, we opted for the local supplier because their delivery times are far more reliable.",
      options: [
        "They chose the local supplier for reliability.",
        "They stayed with the original vendor.",
        "They canceled the order completely.",
        "They asked for a bigger discount.",
      ],
      correct: 0,
      explanation: {
        es: "Eligieron al proveedor local («opted for the local supplier») por su fiabilidad.",
        en: "They opted for the local supplier because of reliable delivery times.",
      },
    },

    /* ===================== C1 — 7 items ===================== */
    {
      id: "ex-c1-1",
      level: "c1",
      domain: "grammar",
      type: "mcq",
      prompt: {
        es: "Elige la oración con inversión negativa y paralelismo correctos:",
        en: "Choose the sentence with correct negative inversion:",
      },
      options: [
        "Not only she leads the lab, but also publishes weekly.",
        "Not only does she lead the lab, but she also publishes weekly.",
        "Not only leads she the lab, but also she publishes weekly.",
        "Not only did she led the lab, but she also publishes weekly.",
      ],
      correct: 1,
      explanation: {
        es: "«Not only» al inicio exige inversión auxiliar-sujeto («does she lead»).",
        en: "Fronting 'Not only' requires subject-auxiliary inversion ('does she lead').",
      },
    },
    {
      id: "ex-c1-2",
      level: "c1",
      domain: "cloze",
      type: "fill",
      prompt: {
        es: "Completa con el pronombre relativo formal correcto tras preposición:",
        en: "Fill in the formal relative pronoun after a preposition:",
      },
      sentenceBefore: "The researcher with ",
      sentenceAfter: " I collaborated won the grant.",
      placeholder: "relative pronoun",
      acceptableAnswers: ["whom"],
      explanation: {
        es: "Después de una preposición («with») para referirse a personas en registro formal se usa «whom».",
        en: "After a preposition ('with') referring to a person in formal prose, use 'whom'.",
      },
    },
    {
      id: "ex-c1-3",
      level: "c1",
      domain: "comprehension",
      type: "reading",
      prompt: {
        es: "Según el texto, ¿por qué los autores recomiendan cautela?",
        en: "According to the excerpt, why do the authors urge caution?",
      },
      passage:
        "While the pilot program yielded a 14% uptick in retention, the sample skewed heavily toward urban cohorts; consequently, extrapolating these figures to rural districts would be premature.",
      options: [
        "Retention fell by 14% during the pilot.",
        "The sample was not representative of rural districts.",
        "Urban cohorts rejected the pilot program.",
        "No data was collected from any cohort.",
      ],
      correct: 1,
      explanation: {
        es: "La muestra estuvo sesgada hacia grupos urbanos, por lo que extrapolar a zonas rurales sería prematuro.",
        en: "The sample skewed toward urban cohorts, making extrapolation to rural districts premature.",
      },
    },
    {
      id: "ex-c1-4",
      level: "c1",
      domain: "error_spotting",
      type: "error",
      prompt: {
        es: "Haz clic en el elemento que rompe el paralelismo:",
        en: "Click the segment that breaks parallel structure:",
      },
      segments: ["The", "role", "involves", "analyzing", "data,", "writing", "briefs,", "and", "to present", "findings."],
      errorIdx: 8,
      correction: "presenting",
      explanation: {
        es: "Para mantener paralelismo con «analyzing» y «writing», usa «presenting».",
        en: "To stay parallel with 'analyzing' and 'writing', use 'presenting'.",
      },
    },
    {
      id: "ex-c1-5",
      level: "c1",
      domain: "error_spotting",
      type: "error",
      prompt: {
        es: "Haz clic en el error de inversión negativa:",
        en: "Click the error in this negative-inversion sentence:",
      },
      segments: ["Seldom", "we", "have", "witnessed", "such", "remarkable", "consensus."],
      errorIdx: 1,
      correction: "have we",
      explanation: {
        es: "Tras «Seldom» al inicio, el auxiliar «have» debe preceder al sujeto («Seldom have we...»).",
        en: "After fronted 'Seldom', invert auxiliary and subject: 'Seldom have we...'.",
      },
    },
    {
      id: "ex-c1-6",
      level: "c1",
      domain: "vocabulary",
      type: "mcq",
      prompt: {
        es: "¿Qué oración usa correctamente el punto y coma y el adverbio conjuntivo?",
        en: "Which sentence punctuates the conjunctive adverb correctly?",
      },
      options: [
        "The budget was tight; however, the team delivered on time.",
        "The budget was tight, however, the team delivered on time.",
        "The budget was tight: however the team delivered on time.",
        "The budget was tight; however the team delivered on time.",
      ],
      correct: 0,
      explanation: {
        es: "Entre dos cláusulas independientes: punto y coma antes de «however» y coma después.",
        en: "Between two independent clauses, place a semicolon before 'however' and a comma after.",
      },
    },
    {
      id: "ex-c1-7",
      level: "c1",
      domain: "grammar",
      type: "mcq",
      prompt: {
        es: "Elige la cláusula participial correcta (sin modificador colgante):",
        en: "Choose the correct participle clause (no dangling modifier):",
      },
      options: [
        "Having audited the accounts, the CFO signed the filing.",
        "Having audited the accounts, the filing was signed.",
        "Having audited the accounts, the signature appeared.",
        "Auditing the accounts, the deadline passed quickly.",
      ],
      correct: 0,
      explanation: {
        es: "«The CFO» es quien auditó las cuentas, por lo que debe ser el sujeto principal.",
        en: "'The CFO' performed the audit, so 'the CFO' must be the main clause subject.",
      },
    },

    /* ===================== C2 — 7 items ===================== */
    {
      id: "ex-c2-1",
      level: "c2",
      domain: "error_spotting",
      type: "error",
      prompt: {
        es: "Haz clic en el error de guion en esta oración formal:",
        en: "Click the hyphenation error in this formal sentence:",
      },
      segments: ["It", "is", "imperative", "that", "every", "newly-hired", "analyst", "be", "briefed."],
      errorIdx: 5,
      correction: "newly hired",
      explanation: {
        es: "Nunca se coloca guion después de un adverbio terminado en -ly («newly hired», sin guion).",
        en: "Never hyphenate a compound modifier after an -ly adverb ('newly hired', no hyphen).",
      },
    },
    {
      id: "ex-c2-2",
      level: "c2",
      domain: "vocabulary",
      type: "mcq",
      prompt: {
        es: "Elige la sustitución idiomática más natural: «Could the summit be postponed? — I certainly ___.»",
        en: "Choose the most natural, concise substitution: 'Could the summit be postponed? — I certainly ___.'",
      },
      options: ["hope no", "hope not", "don't hope so", "not hope"],
      correct: 1,
      explanation: {
        es: "Con «hope», la sustitución negativa idiomática es «I hope not».",
        en: "With 'hope', the idiomatic negative substitution is 'I hope not'.",
      },
    },
    {
      id: "ex-c2-3",
      level: "c2",
      domain: "cloze",
      type: "fill",
      prompt: {
        es: "Completa la inversión condicional formal (1 palabra, sin «if»):",
        en: "Complete the formal conditional inversion (1 word, without 'if'):",
      },
      sentenceBefore: "",
      sentenceAfter: " it not for her timely intervention, the treaty would have failed.",
      placeholder: "1 word",
      acceptableAnswers: ["were"],
      explanation: {
        es: "La estructura formal de inversión condicional en presente irreal es «Were it not for...».",
        en: "Formal unreal conditional inversion uses 'Were it not for...'.",
      },
    },
    {
      id: "ex-c2-4",
      level: "c2",
      domain: "error_spotting",
      type: "error",
      prompt: {
        es: "Haz clic en el error de subjuntivo o modo en esta cláusula formal:",
        en: "Click the subjunctive error in this formal clause:",
      },
      segments: ["The", "board", "insisted", "that", "the", "clause", "is", "amended", "immediately."],
      errorIdx: 6,
      correction: "be",
      explanation: {
        es: "El subjuntivo mandativo tras «insisted that» requiere la forma base «be».",
        en: "The mandative subjunctive after 'insisted that' requires the bare infinitive 'be'.",
      },
    },
    {
      id: "ex-c2-5",
      level: "c2",
      domain: "grammar",
      type: "mcq",
      prompt: {
        es: "¿Cuál frase sigue las convenciones de guion en inglés formal?",
        en: "Which sentence follows standard compound-modifier hyphenation?",
      },
      options: [
        "They proposed a cost-effective, long-term solution.",
        "The solution they proposed is cost-effective and long-term.",
        "They proposed a widely-accepted framework.",
        "They proposed a cost effective, long term solution.",
      ],
      correct: 0,
      explanation: {
        es: "Se usa guion antes del sustantivo («cost-effective, long-term solution»), pero no tras adverbios en -ly.",
        en: "Hyphenate compound modifiers before the noun ('cost-effective, long-term solution'), not after -ly adverbs.",
      },
    },
    {
      id: "ex-c2-6",
      level: "c2",
      domain: "comprehension",
      type: "reading",
      prompt: {
        es: "¿Qué recurso retórico se emplea en esta oración?",
        en: "Which rhetorical structure is exemplified in this sentence?",
      },
      passage:
        "Weather permitting, and provided the harbor masters clear the outer channel before dawn, the research vessel will weigh anchor.",
      options: [
        "An absolute phrase opening a periodic sentence",
        "A comma splice joining two fragments",
        "A dangling participle modifying the harbor",
        "Informal ellipsis with colloquial fronting",
      ],
      correct: 0,
      explanation: {
        es: "«Weather permitting» es una frase absoluta que abre una oración periódica (cláusula principal al final).",
        en: "'Weather permitting' is an absolute phrase opening a periodic sentence (main clause at the end).",
      },
    },
    {
      id: "ex-c2-7",
      level: "c2",
      domain: "vocabulary",
      type: "mcq",
      prompt: {
        es: "Elige la opción que expresa crítica elegante en pasado («bien podrías haberme avisado»):",
        en: "Choose the option expressing polite past reproach:",
      },
      options: [
        "You might have let me know beforehand.",
        "You must have let me know beforehand.",
        "You could scarcely let me know beforehand.",
        "You would rather let me know beforehand.",
      ],
      correct: 0,
      explanation: {
        es: "«You might have + V3» expresa reproche o irritación matizada por algo que no se hizo.",
        en: "'You might have + V3' conveys subtle reproach for something left undone.",
      },
    },
  ],
};
