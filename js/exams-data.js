/**
 * LinguaVela — English Level & Diagnostic Exams Data (js/exams-data.js)
 *
 * 21 multi-format diagnostic items (3 per CEFR level: a0 Pre-A1 through c2 Mastery)
 * across 5 skill domains:
 *   - grammar        (Syntax, tenses, modals, clauses)
 *   - vocabulary     (Lexis, collocations, idioms, register)
 *   - error_spotting (Click-the-error proofreading)
 *   - cloze          (Fill-in-the-blank / sentence completion)
 *   - comprehension  (Reading & Listening via Web Speech API)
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
        es: "Estás comenzando tu travesía. Puedes reconocer palabras básicas y estructuras simples con «to be» y pronombres.",
        en: "You are at the starting line, recognizing basic words and simple 'to be' + pronoun structures.",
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
        en: "You can communicate about past events, future plans, comparisons, and practical daily situations.",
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
        en: "You have solid intermediate independence: connecting clauses, passive voice, conditionals, and reported speech.",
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
      en: "Error Spotting & Proofreading",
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

  quickIds: [
    "ex-a0-1",
    "ex-a1-1",
    "ex-a1-3",
    "ex-a2-1",
    "ex-a2-2",
    "ex-b1-1",
    "ex-b1-2",
    "ex-b2-1",
    "ex-c1-1",
    "ex-c2-1",
  ],

  questions: [
    /* --- Pre-A1 (a0) --- */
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

    /* --- A1 --- */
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
        es: "Escucha el audio y responde: ¿A qué hora abre la tienda?",
        en: "Listen to the audio and answer: What time does the store open?",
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

    /* --- A2 --- */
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
        en: "Click directly on the flawed phrase:",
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

    /* --- B1 --- */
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

    /* --- B2 --- */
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

    /* --- C1 --- */
    {
      id: "ex-c1-1",
      level: "c1",
      domain: "grammar",
      type: "mcq",
      prompt: {
        es: "Elige la oración con inversión negativa y paralelismo correctos:",
        en: "Choose the sentence with correct negative inversion and parallelism:",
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

    /* --- C2 --- */
    {
      id: "ex-c2-1",
      level: "c2",
      domain: "error_spotting",
      type: "error",
      prompt: {
        es: "Haz clic en el error de guion o subjuntivo en esta oración formal:",
        en: "Click the hyphenation or subjunctive error in this formal sentence:",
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
  ],
};
