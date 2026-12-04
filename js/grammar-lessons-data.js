/**
 * LinguaVela — Complete English Grammar Curriculum Data (Pre-A1 to C2)
 * Aligned with CEFR (Pre-A1–C2) & School Grade Guides (Common Core ELA K–12 / UK National Curriculum).
 *
 * Levels:
 *   a0 -> Pre-A1 (Grades K–1)  | 8 foundational lessons
 *   a1 -> A1     (Grades 1–2)  | 6 elementary lessons
 *   a2 -> A2     (Grades 3–4)  | 6 pre-intermediate lessons
 *   b1 -> B1     (Grades 5–6)  | 6 intermediate lessons
 *   b2 -> B2     (Grades 7–8)  | 6 upper-intermediate lessons
 *   c1 -> C1     (Grades 9–10) | 6 advanced lessons
 *   c2 -> C2     (Grades 11–12)| 6 mastery lessons
 */

window.LINGUAVELA_GRAMMAR_CURRICULUM = {
  a0: {
    gradeLabel: { es: "CEFR Pre-A1 • Grados K–1", en: "CEFR Pre-A1 • Grades K–1" },
    title: {
      es: "Fundamentos Esenciales de Gramática (Pre-A1)",
      en: "Essential Grammar Foundations (Pre-A1)",
    },
    subtitle: {
      es: "Las 8 bases indispensables para construir tus primeras oraciones en inglés desde cero.",
      en: "The 8 indispensable building blocks to form your first English sentences from scratch.",
    },
    lessons: [
      {
        id: "a0-g1",
        tag: { es: "Pronombres", en: "Pronouns" },
        title: { es: "1. Pronombres Personales de Sujeto", en: "1. Personal Subject Pronouns" },
        formula: "I · you · he · she · it · we · they",
        explanation: {
          es: "Reemplazan al nombre de quien realiza la acción. «I» (yo) siempre se escribe con mayúscula. «It» se usa para un objeto, animal o clima; «they» sirve para personas y cosas en plural.",
          en: "They replace the person or thing doing the action. 'I' is always capitalized. 'It' refers to one thing, animal, or weather; 'they' is used for plural people or things.",
        },
        examples: [
          { en: "I am a student.", es: "Yo soy estudiante." },
          { en: "She is my sister.", es: "Ella es mi hermana." },
          { en: "They are at school.", es: "Ellos están en la escuela." },
        ],
        mistake: { bad: "i am happy. / It are a dog.", good: "I am happy. / It is a dog." },
      },
      {
        id: "a0-g2",
        tag: { es: "Verbo To Be", en: "Verb To Be" },
        title: { es: "2. El Verbo To Be (Presente: am / is / are)", en: "2. The Verb To Be (Present: am / is / are)" },
        formula: "I am | He/She/It is | You/We/They are  •  Neg: + not  •  Q: Am/Is/Are + subject?",
        explanation: {
          es: "Significa «ser» o «estar». Se usa para identidad, edad, origen, profesiones y estados. Para preguntar, simplemente mueve el verbo «to be» al inicio.",
          en: "Means 'to be' (identity, age, origin, feelings, location). To form a Yes/No question, move am/is/are before the subject.",
        },
        examples: [
          { en: "I am ten years old.", es: "Tengo diez años." },
          { en: "He is not tired.", es: "Él no está cansado." },
          { en: "Are you ready?", es: "¿Estás listo?" },
        ],
        mistake: { bad: "I have 10 years old.", good: "I am 10 years old." },
      },
      {
        id: "a0-g3",
        tag: { es: "Artículos", en: "Articles" },
        title: { es: "3. Artículos (a / an / the) y Demostrativos", en: "3. Articles (a / an / the) & Demonstratives" },
        formula: "a + consonant sound | an + vowel sound | the + specific | this/that/these/those",
        explanation: {
          es: "Usa «a» antes de sonido consonante (a book) y «an» antes de sonido vocal (an apple). «The» señala algo específico. «This/these» (cerca) y «that/those» (lejos).",
          en: "Use 'a' before a consonant sound (a book) and 'an' before a vowel sound (an apple). 'The' marks something specific. 'This/these' (near) vs 'that/those' (far).",
        },
        examples: [
          { en: "I have an orange and a banana.", es: "Tengo una naranja y un plátano." },
          { en: "The sun is bright today.", es: "El sol está brillante hoy." },
          { en: "This is my desk; those are your books.", es: "Este es mi escritorio; esos son tus libros." },
        ],
        mistake: { bad: "She ate a apple.", good: "She ate an apple." },
      },
      {
        id: "a0-g4",
        tag: { es: "Sustantivos", en: "Nouns" },
        title: { es: "4. Sustantivos Singulares, Plurales y Mayúsculas", en: "4. Singular, Regular Plurals & Proper Nouns" },
        formula: "cat → cats | bus/box/watch → +es | city → cities | Proper Nouns: Capitalized",
        explanation: {
          es: "La mayoría de los plurales agregan -s. Tras s, sh, ch, x, z se agrega -es. Los sustantivos propios (nombres, países, días, meses) siempre llevan mayúscula inicial.",
          en: "Most plurals add -s. After s, sh, ch, x, z add -es. Proper nouns (names, countries, days, months) always start with a capital letter.",
        },
        examples: [
          { en: "Two cats and three boxes.", es: "Dos gatos y tres cajas." },
          { en: "Maria lives in Mexico on Monday.", es: "María vive en México el lunes." },
        ],
        mistake: { bad: "three boxs / i live in peru", good: "three boxes / I live in Peru" },
      },
      {
        id: "a0-g5",
        tag: { es: "Posesión", en: "Possession" },
        title: { es: "5. Posesión: have/has, Adjetivos Posesivos y 's", en: "5. Possession: have/has, Possessive Adjectives & 's" },
        formula: "I/You/We/They have | He/She/It has | my, your, his, her, its, our, their | Ana's bag",
        explanation: {
          es: "Para indicar pertenencia usa «have/has», adjetivos posesivos (siempre antes del sustantivo) o el apóstrofo +'s después del dueño.",
          en: "Show ownership with 'have/has', possessive adjectives before a noun, or apostrophe +'s after the owner.",
        },
        examples: [
          { en: "She has a blue backpack.", es: "Ella tiene una mochila azul." },
          { en: "This is my brother's bike.", es: "Esta es la bicicleta de mi hermano." },
        ],
        mistake: { bad: "The bike of my brother / She have a pen.", good: "My brother's bike / She has a pen." },
      },
      {
        id: "a0-g6",
        tag: { es: "Preposiciones", en: "Prepositions" },
        title: { es: "6. Preposiciones Básicas de Lugar", en: "6. Basic Prepositions of Place" },
        formula: "in (inside) · on (surface) · at (point) · under · next to · behind",
        explanation: {
          es: "«In» = dentro de un espacio cerrado; «on» = sobre una superficie; «at» = punto específico (at school, at home). Ayudan a ubicar objetos y personas.",
          en: "'In' = inside an enclosed space; 'on' = on a surface; 'at' = specific point (at home, at school).",
        },
        examples: [
          { en: "The cat is under the table.", es: "El gato está debajo de la mesa." },
          { en: "My keys are on the desk.", es: "Mis llaves están sobre el escritorio." },
        ],
        mistake: { bad: "The book is in the table.", good: "The book is on the table." },
      },
      {
        id: "a0-g7",
        tag: { es: "Orden S-V-O", en: "Word Order" },
        title: { es: "7. Orden Básico de la Oración (S-V-O) y Puntuación", en: "7. Basic Sentence Order (S-V-O) & End Punctuation" },
        formula: "Subject + Verb + Object + (. / ? / !)",
        explanation: {
          es: "En inglés casi siempre necesitas un sujeto explícito antes del verbo (no se omite como en español). Termina con punto (.), signo (?) solo al final, o (!).",
          en: "English almost always requires an explicit subject before the verb. End statements with (.), questions with (?) at the end only, and exclamations with (!).",
        },
        examples: [
          { en: "It is raining today.", es: "Está lloviendo hoy." },
          { en: "Do you like apples?", es: "¿Te gustan las manzanas?" },
        ],
        mistake: { bad: "Is sunny today. / ¿Are you ok?", good: "It is sunny today. / Are you ok?" },
      },
      {
        id: "a0-g8",
        tag: { es: "Preguntas Wh-", en: "Wh- Questions" },
        title: { es: "8. Preguntas Iniciales con Wh-", en: "8. Starter Wh- Questions" },
        formula: "Who (person) · What (thing) · Where (place) · How old (age) + is/are + subject?",
        explanation: {
          es: "Coloca la palabra interrogativa al principio de la pregunta, seguida del verbo «to be» o del auxiliar.",
          en: "Place the question word first, followed by 'to be' or an auxiliary verb.",
        },
        examples: [
          { en: "What is your name?", es: "¿Cuál es tu nombre?" },
          { en: "Where are my shoes?", es: "¿Dónde están mis zapatos?" },
        ],
        mistake: { bad: "Where my shoes are?", good: "Where are my shoes?" },
      },
    ],
    quiz: [
      {
        prompt: { es: "¿Cuál oración está escrita correctamente?", en: "Which sentence is grammatically correct?" },
        options: [
          { es: "She have a red apple.", en: "She have a red apple." },
          { es: "She has an red apple.", en: "She has an red apple." },
          { es: "She has a red apple.", en: "She has a red apple." },
        ],
        correct: 2,
        feedback: {
          es: "¡Correcto! Con «she» usamos «has», y «red» empieza con sonido consonante, así que va «a red apple».",
          en: "Correct! 'She' takes 'has', and 'red' starts with a consonant sound, so we use 'a red apple'.",
        },
      },
      {
        prompt: { es: "Elige la pregunta correcta:", en: "Choose the correct question:" },
        options: [
          { es: "Where is the library?", en: "Where is the library?" },
          { es: "Where the library is?", en: "Where the library is?" },
          { es: "¿Where is the library?", en: "¿Where is the library?" },
        ],
        correct: 0,
        feedback: {
          es: "¡Bien hecho! En inglés el verbo «is» va antes del sujeto y solo se usa «?» al final.",
          en: "Well done! In English 'is' goes before the subject and only one '?' is used at the end.",
        },
      },
      {
        prompt: { es: "¿Qué pronombre reemplaza a «Carlos and I»?", en: "Which pronoun replaces 'Carlos and I'?" },
        options: [
          { es: "They", en: "They" },
          { es: "We", en: "We" },
          { es: "Us", en: "Us" },
        ],
        correct: 1,
        feedback: {
          es: "¡Exacto! «Carlos and I» como sujeto equivale a «We» (nosotros).",
          en: "Exact! 'Carlos and I' as a subject equals 'We'.",
        },
      },
    ],
  },

  a1: {
    gradeLabel: { es: "CEFR A1 • Grados 1–2", en: "CEFR A1 • Grades 1–2" },
    title: {
      es: "Guía Escolar de Gramática A1 (Grados 1–2)",
      en: "A1 School Grammar Guide (Grades 1–2)",
    },
    subtitle: {
      es: "Consolidación de tiempos presentes, plurales irregulares, pronombres de objeto y conectores básicos.",
      en: "Mastery of present tenses, irregular plurals, object pronouns, and foundational conjunctions.",
    },
    lessons: [
      {
        id: "a1-g1",
        tag: { es: "Presentes", en: "Present Tenses" },
        title: { es: "1. Present Simple vs. Present Continuous", en: "1. Present Simple vs. Present Continuous" },
        formula: "Routine: Subject + V(s/es) / do-does  |  Now: am/is/are + V-ing",
        explanation: {
          es: "Usa Present Simple para rutinas y hechos permanentes (I work every day). Usa Present Continuous para acciones ocurriendo ahora mismo (I am working now).",
          en: "Use Present Simple for routines and permanent facts. Use Present Continuous for actions happening right now.",
        },
        examples: [
          { en: "He drinks coffee every morning.", es: "Él toma café cada mañana." },
          { en: "Look! He is drinking tea right now.", es: "¡Mira! Él está tomando té ahora mismo." },
        ],
        mistake: { bad: "She is work now. / He play soccer.", good: "She is working now. / He plays soccer." },
      },
      {
        id: "a1-g2",
        tag: { es: "Plurales", en: "Plurals" },
        title: { es: "2. Plurales Irregulares y Sustantivos Colectivos", en: "2. Irregular Plurals & Collective Nouns" },
        formula: "man→men · woman→women · child→children · foot→feet · tooth→teeth · mouse→mice",
        explanation: {
          es: "Algunos sustantivos frecuentes cambian su forma interna en lugar de agregar -s. Los colectivos (family, team, flock) nombran grupos.",
          en: "Frequent nouns change internally instead of taking -s. Collective nouns (family, team, flock) name groups.",
        },
        examples: [
          { en: "The children are brushing their teeth.", es: "Los niños se están cepillando los dientes." },
          { en: "My family lives in a quiet town.", es: "Mi familia vive en un pueblo tranquilo." },
        ],
        mistake: { bad: "two childs / three mouses", good: "two children / three mice" },
      },
      {
        id: "a1-g3",
        tag: { es: "Pronombres", en: "Pronouns" },
        title: { es: "3. Pronombres de Objeto y Posesivos", en: "3. Object & Possessive Pronouns" },
        formula: "Object: me, you, him, her, it, us, them  |  Possessive: mine, yours, his, hers, ours, theirs",
        explanation: {
          es: "Los pronombres de objeto van después del verbo o de una preposición. Los pronombres posesivos reemplazan al sustantivo completo.",
          en: "Object pronouns follow a verb or preposition. Possessive pronouns stand alone without a noun.",
        },
        examples: [
          { en: "Call me later, please.", es: "Llámame más tarde, por favor." },
          { en: "That jacket is mine, not yours.", es: "Esa chaqueta es mía, no tuya." },
        ],
        mistake: { bad: "Listen to I. / This book is my.", good: "Listen to me. / This book is mine." },
      },
      {
        id: "a1-g4",
        tag: { es: "Cuantificadores", en: "Quantifiers" },
        title: { es: "4. Contables, Incontables y Cuantificadores", en: "4. Countable/Uncountable Nouns & Quantifiers" },
        formula: "some (affirmative) · any (neg/Q) · how many + plural · how much + uncountable",
        explanation: {
          es: "Los incontables (water, money, sugar, time) no tienen plural ni llevan a/an. Usa «some» en afirmativas y «any» en negativas/preguntas.",
          en: "Uncountable nouns (water, money, sugar) have no plural and never take a/an. Use 'some' in positives and 'any' in negatives/questions.",
        },
        examples: [
          { en: "There is some milk in the fridge.", es: "Hay algo de leche en el refrigerador." },
          { en: "How many apples do we need?", es: "¿Cuántas manzanas necesitamos?" },
        ],
        mistake: { bad: "How much apples? / I need two informations.", good: "How many apples? / I need some information." },
      },
      {
        id: "a1-g5",
        tag: { es: "Tiempo y Frecuencia", en: "Time & Frequency" },
        title: { es: "5. Preposiciones de Tiempo y Adverbios de Frecuencia", en: "5. Prepositions of Time (at/on/in) & Frequency" },
        formula: "at (7:00, night) · on (Monday, May 5) · in (May, 2026, morning)  •  always/usually/sometimes/never",
        explanation: {
          es: "«At» = horas exactas; «on» = días y fechas; «in» = meses, años y partes del día. Los adverbios de frecuencia van ANTES del verbo normal y DESPUÉS de «to be».",
          en: "'At' = clock times; 'on' = days/dates; 'in' = months/years/parts of day. Frequency adverbs go before main verbs and after 'to be'.",
        },
        examples: [
          { en: "We have class on Tuesday at 9:00 AM.", es: "Tenemos clase el martes a las 9:00 AM." },
          { en: "She is always early, and she never complains.", es: "Ella siempre llega temprano y nunca se queja." },
        ],
        mistake: { bad: "in Monday / She always is late.", good: "on Monday / She is always late." },
      },
      {
        id: "a1-g6",
        tag: { es: "Conectores", en: "Conjunctions" },
        title: { es: "6. Conectores Básicos y Tipos de Oración", en: "6. Basic Conjunctions & 4 Sentence Types" },
        formula: "and (add) · but (contrast) · or (choice) · so (result) · because (reason)",
        explanation: {
          es: "Une ideas simples con conectores y practica los 4 tipos de oración de 1.º–2.º grado: declarativa, interrogativa, imperativa (orden) y exclamativa.",
          en: "Link ideas with conjunctions and use the 4 sentence types: declarative, interrogative, imperative, and exclamatory.",
        },
        examples: [
          { en: "I stayed home because it was cold.", es: "Me quedé en casa porque hacía frío." },
          { en: "Open the window, please!", es: "¡Abre la ventana, por favor!" },
        ],
        mistake: { bad: "I like tea but coffee.", good: "I like tea and coffee." },
      },
    ],
    quiz: [
      {
        prompt: { es: "Elige el plural irregular correcto:", en: "Choose the correct irregular plural:" },
        options: [
          { es: "Three child", en: "Three child" },
          { es: "Three children", en: "Three children" },
          { es: "Three childs", en: "Three childs" },
        ],
        correct: 1,
        feedback: {
          es: "¡Correcto! El plural de «child» es «children».",
          en: "Correct! The plural of 'child' is 'children'.",
        },
      },
      {
        prompt: { es: "Completa: «The meeting is ___ Friday ___ 10:00 AM.»", en: "Complete: 'The meeting is ___ Friday ___ 10:00 AM.'" },
        options: [
          { es: "in / at", en: "in / at" },
          { es: "on / at", en: "on / at" },
          { es: "at / on", en: "at / on" },
        ],
        correct: 1,
        feedback: {
          es: "¡Exacto! Días llevan «on» y horas exactas llevan «at».",
          en: "Exact! Days take 'on' and exact times take 'at'.",
        },
      },
      {
        prompt: { es: "Completa: «Please give the notebook to ___.»", en: "Complete: 'Please give the notebook to ___.'" },
        options: [
          { es: "he", en: "he" },
          { es: "his", en: "his" },
          { es: "him", en: "him" },
        ],
        correct: 2,
        feedback: {
          es: "¡Bien! Después de una preposición («to») va el pronombre de objeto «him».",
          en: "Good! After a preposition ('to'), use the object pronoun 'him'.",
        },
      },
    ],
  },

  a2: {
    gradeLabel: { es: "CEFR A2 • Grados 3–4", en: "CEFR A2 • Grades 3–4" },
    title: {
      es: "Guía Escolar de Gramática A2 (Grados 3–4)",
      en: "A2 School Grammar Guide (Grades 3–4)",
    },
    subtitle: {
      es: "Pasado simple vs. continuo, orden de adjetivos, condicionales iniciales, cláusulas relativas y palabras confundidas.",
      en: "Past simple vs. continuous, adjective order, early conditionals, relative clauses, and commonly confused words.",
    },
    lessons: [
      {
        id: "a2-g1",
        tag: { es: "Pasados", en: "Past Tenses" },
        title: { es: "1. Past Simple vs. Past Continuous", en: "1. Past Simple vs. Past Continuous" },
        formula: "Background: was/were + V-ing  +  Interruption: when + Past Simple",
        explanation: {
          es: "Usa Past Continuous para la acción larga de fondo y Past Simple para la acción breve que la interrumpió.",
          en: "Use Past Continuous for the ongoing background action and Past Simple for the shorter interrupting event.",
        },
        examples: [
          { en: "I was cooking dinner when the phone rang.", es: "Estaba cocinando la cena cuando sonó el teléfono." },
          { en: "Did you visit your grandparents yesterday?", es: "¿Visitaste a tus abuelos ayer?" },
        ],
        mistake: { bad: "Did you went home? / I was sleep.", good: "Did you go home? / I was sleeping." },
      },
      {
        id: "a2-g2",
        tag: { es: "Futuro", en: "Future Forms" },
        title: { es: "2. Formas de Futuro: going to vs. will vs. Present Continuous", en: "2. Future: going to vs. will vs. Present Continuous" },
        formula: "Plan: am/is/are going to + V  |  Instant/Promise: will + V  |  Fixed arrangement: am/is/are + V-ing",
        explanation: {
          es: "«Going to» expresa planes previos o evidencia; «will» expresa decisiones espontáneas, promesas y predicciones generales; Present Continuous indica citas ya agendadas.",
          en: "'Going to' shows prior plans/evidence; 'will' shows instant decisions/promises; Present Continuous marks scheduled arrangements.",
        },
        examples: [
          { en: "I'm going to study medicine next year.", es: "Voy a estudiar medicina el próximo año." },
          { en: "Don't worry, I'll carry that bag for you.", es: "No te preocupes, yo llevaré esa bolsa por ti." },
        ],
        mistake: { bad: "I will going to travel.", good: "I am going to travel." },
      },
      {
        id: "a2-g3",
        tag: { es: "Adjetivos", en: "Adjectives" },
        title: { es: "3. Orden de Adjetivos, Adverbios y Comparativos", en: "3. Adjective Order, Adverbs & Comparatives" },
        formula: "Opinion → Size → Age → Shape → Color → Origin → Material  |  adj+ly → adverb",
        explanation: {
          es: "En inglés escolar (Grado 4) los adjetivos siguen un orden fijo (a small red bag, nunca a red small bag). Los adjetivos describen sustantivos; los adverbios (-ly) describen verbos.",
          en: "Adjectives follow a conventional order (a small red bag). Adjectives modify nouns; adverbs (-ly) modify verbs.",
        },
        examples: [
          { en: "She bought a lovely small wooden box.", es: "Compró una linda cajita de madera." },
          { en: "He speaks slowly and clearly.", es: "Él habla despacio y con claridad." },
        ],
        mistake: { bad: "a red small bag / She runs quick.", good: "a small red bag / She runs quickly." },
      },
      {
        id: "a2-g4",
        tag: { es: "Present Perfect", en: "Present Perfect" },
        title: { es: "4. Present Perfect Simple (ever, never, already, yet, for, since)", en: "4. Present Perfect Simple vs. Past Simple" },
        formula: "have/has + Past Participle (V3)  |  for + duration | since + starting point",
        explanation: {
          es: "Conecta el pasado con el presente sin especificar cuándo ocurrió (I have been to Japan). Si mencionas un tiempo terminado (yesterday, in 2020), usa Past Simple.",
          en: "Connects past actions to the present without a finished time marker. If you name a finished time (yesterday, in 2020), switch to Past Simple.",
        },
        examples: [
          { en: "Have you ever tried sushi?", es: "¿Alguna vez has probado el sushi?" },
          { en: "I have lived here for five years.", es: "He vivido aquí durante cinco años." },
        ],
        mistake: { bad: "I have seen him yesterday.", good: "I saw him yesterday." },
      },
      {
        id: "a2-g5",
        tag: { es: "Condicionales y Relativas", en: "Clauses" },
        title: { es: "5. Condicionales 0 y 1 + Cláusulas Relativas (who/which/that)", en: "5. Zero & First Conditionals + Defining Relative Clauses" },
        formula: "Zero: If + Pres, Pres | First: If + Pres, will + V | who (people), which (things), that (both)",
        explanation: {
          es: "Condicional 0 expresa verdades generales; Condicional 1 expresa resultados reales probables. Las cláusulas relativas definen de qué persona o cosa hablas.",
          en: "Zero Conditional states general facts; First Conditional states likely future results. Relative clauses identify which person or thing you mean.",
        },
        examples: [
          { en: "If it rains tomorrow, we will stay inside.", es: "Si llueve mañana, nos quedaremos adentro." },
          { en: "The teacher who helped me is very kind.", es: "La maestra que me ayudó es muy amable." },
        ],
        mistake: { bad: "If it will rain, I stay home.", good: "If it rains, I will stay home." },
      },
      {
        id: "a2-g6",
        tag: { es: "Uso Correcto", en: "Confused Words" },
        title: { es: "6. Palabras Confundidas, Reflexivos y Comas en Diálogo", en: "6. Confused Words, Reflexive Pronouns & Dialogue Commas" },
        formula: "to/too/two · there/their/they're · myself/yourself · Comma before FANBOYS in compound sentences",
        explanation: {
          es: "Distingue homófonos clave de 4.º grado: «there» (lugar), «their» (posesivo), «they're» (they are). Usa coma antes de and/but/so al unir dos oraciones completas.",
          en: "Master key homophones: 'there' (place), 'their' (possessive), 'they're' (they are). Place a comma before coordinating conjunctions joining two full clauses.",
        },
        examples: [
          { en: "They're leaving their bags over there.", es: "Ellos están dejando sus bolsas allá." },
          { en: "I wanted to go, but it was too late.", es: "Quería ir, pero ya era demasiado tarde." },
        ],
        mistake: { bad: "There coming with they're dog.", good: "They're coming with their dog." },
      },
    ],
    quiz: [
      {
        prompt: { es: "¿Cuál orden de adjetivos es natural en inglés?", en: "Which adjective order is natural in English?" },
        options: [
          { es: "a plastic big blue bottle", en: "a plastic big blue bottle" },
          { es: "a big blue plastic bottle", en: "a big blue plastic bottle" },
          { es: "a blue plastic big bottle", en: "a blue plastic big bottle" },
        ],
        correct: 1,
        feedback: {
          es: "¡Correcto! Tamaño (big) → Color (blue) → Material (plastic).",
          en: "Correct! Size (big) → Color (blue) → Material (plastic).",
        },
      },
      {
        prompt: { es: "Elige la oración correcta con First Conditional:", en: "Choose the correct First Conditional sentence:" },
        options: [
          { es: "If you study hard, you will pass.", en: "If you study hard, you will pass." },
          { es: "If you will study hard, you pass.", en: "If you will study hard, you pass." },
          { es: "If you studied hard, you will pass.", en: "If you studied hard, you will pass." },
        ],
        correct: 0,
        feedback: {
          es: "¡Exacto! Después de «If» va Present Simple y en el resultado va «will».",
          en: "Exact! Use Present Simple after 'If' and 'will' in the main clause.",
        },
      },
      {
        prompt: { es: "Completa: «___ going to visit ___ friends over ___.»", en: "Complete: '___ going to visit ___ friends over ___.'" },
        options: [
          { es: "Their / they're / there", en: "Their / they're / there" },
          { es: "They're / their / there", en: "They're / their / there" },
          { es: "There / their / they're", en: "There / their / they're" },
        ],
        correct: 1,
        feedback: {
          es: "¡Excelente! They're (They are) / their (de ellos) / there (allá).",
          en: "Excellent! They're (They are) / their (possessive) / there (place).",
        },
      },
    ],
  },

  b1: {
    gradeLabel: { es: "CEFR B1 • Grados 5–6", en: "CEFR B1 • Grades 5–6" },
    title: {
      es: "Guía Escolar de Gramática B1 (Grados 5–6)",
      en: "B1 School Grammar Guide (Grades 5–6)",
    },
    subtitle: {
      es: "Tiempos perfectos, voz pasiva, arquitectura de oraciones compuestas/complejas y claridad de pronombres.",
      en: "Perfect tenses, passive voice, compound/complex sentence architecture, and pronoun clarity.",
    },
    lessons: [
      {
        id: "b1-g1",
        tag: { es: "Tiempos Perfectos", en: "Perfect Tenses" },
        title: { es: "1. Present Perfect Continuous & Past Perfect (Sin Cambios Bruscos de Tiempo)", en: "1. Present Perfect Continuous, Past Perfect & Tense Consistency" },
        formula: "has/have been + V-ing (duration)  |  had + V3 (earlier past)  |  Keep verb tense consistent",
        explanation: {
          es: "Usa «have been + -ing» para enfatizar cuánto tiempo lleva una acción hasta ahora. Usa «had + V3» para el pasado anterior a otro pasado. Evita saltar sin razón del pasado al presente en un mismo párrafo.",
          en: "Use 'have been + -ing' to highlight duration up to now, and 'had + V3' for an earlier past event. Avoid unnecessary verb tense shifts within a paragraph.",
        },
        examples: [
          { en: "I have been learning English for two years.", es: "He estado aprendiendo inglés durante dos años." },
          { en: "When we arrived, the train had already left.", es: "Cuando llegamos, el tren ya había salido." },
        ],
        mistake: { bad: "She walked in and sits down.", good: "She walked in and sat down." },
      },
      {
        id: "b1-g2",
        tag: { es: "Hipotéticos", en: "Hypotheticals" },
        title: { es: "2. Second Conditional & used to / would", en: "2. Second Conditional & Past Habits (used to / would)" },
        formula: "If + Past Simple, would/could + V  |  used to + V (past states & habits)",
        explanation: {
          es: "Second Conditional imagina situaciones irreales o improbables en el presente/futuro. «Used to» describe hábitos o estados pasados que ya no existen.",
          en: "Second Conditional expresses unreal or unlikely present/future scenarios. 'Used to' describes past habits or states that no longer exist.",
        },
        examples: [
          { en: "If I had more free time, I would learn the piano.", es: "Si tuviera más tiempo libre, aprendería a tocar el piano." },
          { en: "We used to live near the coast.", es: "Solíamos vivir cerca de la costa." },
        ],
        mistake: { bad: "If I would have money, I buy it.", good: "If I had money, I would buy it." },
      },
      {
        id: "b1-g3",
        tag: { es: "Voz Pasiva", en: "Passive Voice" },
        title: { es: "3. Voz Pasiva (Presente, Pasado y Futuro)", en: "3. Passive Voice (Present, Past & Future)" },
        formula: "be (is/are · was/were · will be) + Past Participle (V3) (+ by agent)",
        explanation: {
          es: "Úsala cuando importa más qué ocurre o quién recibe la acción que quién la realiza.",
          en: "Use the passive when the action or receiver is more important than the doer.",
        },
        examples: [
          { en: "Coffee is grown in Colombia.", es: "El café se cultiva en Colombia." },
          { en: "The bridge was built in 1995.", es: "El puente fue construido en 1995." },
        ],
        mistake: { bad: "The email was send yesterday.", good: "The email was sent yesterday." },
      },
      {
        id: "b1-g4",
        tag: { es: "Sintaxis", en: "Sentence Types" },
        title: { es: "4. Oraciones Simples, Compuestas, Complejas y Correlativas", en: "4. Simple, Compound, Complex & Correlative Conjunctions" },
        formula: "FANBOYS (for, and, nor, but, or, yet, so) · Subordinators (although, unless, while) · either/or, neither/nor",
        explanation: {
          es: "Combina cláusulas independientes con coma + FANBOYS para evitar «run-on sentences» o fragmentos. Usa conjunciones correlativas en pares equilibrados.",
          en: "Join independent clauses with comma + FANBOYS to avoid run-on sentences and fragments. Keep correlative pairs (either/or, neither/nor) balanced.",
        },
        examples: [
          { en: "Although it was late, we finished the project.", es: "Aunque era tarde, terminamos el proyecto." },
          { en: "Neither the coach nor the players were nervous.", es: "Ni el entrenador ni los jugadores estaban nerviosos." },
        ],
        mistake: { bad: "It rained, we stayed home.", good: "It rained, so we stayed home." },
      },
      {
        id: "b1-g5",
        tag: { es: "Pronombres y Puntuación", en: "Pronouns & Punctuation" },
        title: { es: "5. Caso de Pronombres, Antecedentes Claros y Elementos Parentéticos", en: "5. Pronoun Case, Clear Antecedents & Parenthetical Punctuation" },
        formula: "Nominative (I/he/she/they) · Objective (me/him/her/them) · Commas / ( ) / — for nonrestrictive info",
        explanation: {
          es: "Evita pronombres vagos (cuando «they» o «it» no tienen referente claro). Aísla información adicional no esencial entre comas, paréntesis o rayas (dashes).",
          en: "Avoid vague pronoun antecedents and number/person shifts. Set off nonrestrictive/parenthetical elements with commas, parentheses, or dashes.",
        },
        examples: [
          { en: "My sister, who lives in Madrid, is visiting us.", es: "Mi hermana, que vive en Madrid, nos visita." },
          { en: "Between you and me, the plan works well.", es: "Entre tú y yo, el plan funciona bien." },
        ],
        mistake: { bad: "Between you and I, it's great.", good: "Between you and me, it's great." },
      },
      {
        id: "b1-g6",
        tag: { es: "Estilo Indirecto", en: "Reported Speech" },
        title: { es: "6. Reported Speech y Question Tags", en: "6. Reported Speech & Question Tags" },
        formula: "say (that) + clause | tell + person + (that) | Positive statement → negative tag?",
        explanation: {
          es: "Al reportar lo que alguien dijo en pasado, el verbo suele retroceder un tiempo (am → was, will → would). Las question tags confirman información.",
          en: "When reporting past speech, verbs usually backshift one tense (am → was, will → would). Question tags invite confirmation.",
        },
        examples: [
          { en: "She told me that she was busy.", es: "Ella me dijo que estaba ocupada." },
          { en: "You've met Ana before, haven't you?", es: "Ya conocías a Ana antes, ¿verdad?" },
        ],
        mistake: { bad: "She said me she is tired.", good: "She told me she was tired." },
      },
    ],
    quiz: [
      {
        prompt: { es: "¿Cómo se corrige este «comma splice»?: «I finished work, I went home.»", en: "How do you fix this comma splice: 'I finished work, I went home.'?" },
        options: [
          { es: "I finished work, so I went home.", en: "I finished work, so I went home." },
          { es: "I finished work I went home.", en: "I finished work I went home." },
          { es: "I finished work, because I went home.", en: "I finished work, because I went home." },
        ],
        correct: 0,
        feedback: {
          es: "¡Correcto! Dos cláusulas independientes necesitan «, + FANBOYS» (como «so») o un punto y coma.",
          en: "Correct! Two independent clauses need a comma + coordinating conjunction (like 'so') or a semicolon.",
        },
      },
      {
        prompt: { es: "Elige la opción sin ambigüedad ni error de caso:", en: "Choose the sentence with proper pronoun case:" },
        options: [
          { es: "Her and me went to the museum.", en: "Her and me went to the museum." },
          { es: "She and I went to the museum.", en: "She and I went to the museum." },
          { es: "She and me went to the museum.", en: "She and me went to the museum." },
        ],
        correct: 1,
        feedback: {
          es: "¡Exacto! Como sujetos de la oración se usan pronombres nominativos: «She and I».",
          en: "Exact! Use nominative pronouns as the subject: 'She and I'.",
        },
      },
      {
        prompt: { es: "Completa la Question Tag: «They don't live here, ___?»", en: "Complete the question tag: 'They don't live here, ___?'" },
        options: [
          { es: "don't they", en: "don't they" },
          { es: "are they", en: "are they" },
          { es: "do they", en: "do they" },
        ],
        correct: 2,
        feedback: {
          es: "¡Bien! Oración negativa («don't») lleva tag afirmativa («do they?»).",
          en: "Good! A negative statement ('don't') takes a positive tag ('do they?').",
        },
      },
    ],
  },

  b2: {
    gradeLabel: { es: "CEFR B2 • Grados 7–8", en: "CEFR B2 • Grades 7–8" },
    title: {
      es: "Guía Escolar de Gramática B2 (Grados 7–8)",
      en: "B2 School Grammar Guide (Grades 7–8)",
    },
    subtitle: {
      es: "Condicionales mixtos, verbales (gerundios/participios), modificadores mal ubicados, causativos y modo verbal.",
      en: "Mixed conditionals, verbals (gerunds/participles), misplaced/dangling modifiers, causatives, and verb mood.",
    },
    lessons: [
      {
        id: "b2-g1",
        tag: { es: "Condicionales", en: "Conditionals" },
        title: { es: "1. Third Conditional, Condicionales Mixtos y wish / if only", en: "1. Third & Mixed Conditionals + wish / if only" },
        formula: "3rd: If + had V3, would have V3  |  Mixed: If + had V3, would + V (now)  |  wish + Past / had V3",
        explanation: {
          es: "El 3.º condicional analiza resultados pasados imaginarios. El mixto une una condición pasada con una consecuencia actual.",
          en: "Third conditional explores unreal past outcomes. Mixed conditionals link an unreal past condition to a present result.",
        },
        examples: [
          { en: "If I had left earlier, I wouldn't have missed the flight.", es: "Si hubiera salido antes, no habría perdido el vuelo." },
          { en: "If she had taken that job, she would live in Tokyo now.", es: "Si hubiera aceptado ese trabajo, viviría en Tokio ahora." },
        ],
        mistake: { bad: "If I would have known, I told you.", good: "If I had known, I would have told you." },
      },
      {
        id: "b2-g2",
        tag: { es: "Verbales", en: "Verbals" },
        title: { es: "2. Verbales en Sintaxis: Gerundios, Participios e Infinitivos", en: "2. Verbals: Gerunds, Participles & Infinitives" },
        formula: "Gerund (noun: Swimming is fun) · Participle (modifier: glowing screen) · Infinitive (to + V)",
        explanation: {
          es: "Ciertos verbos cambian de significado según lleven gerundio o infinitivo: «stop smoking» (dejar el hábito) vs. «stop to smoke» (detenerse para fumar).",
          en: "Some verbs change meaning with gerund vs. infinitive: 'stop doing' (quit) vs. 'stop to do' (pause in order to do). Participles act as adjectives.",
        },
        examples: [
          { en: "I remember locking the front door.", es: "Recuerdo haber cerrado la puerta con llave." },
          { en: "Remember to lock the door before leaving.", es: "Recuerda cerrar la puerta antes de salir." },
        ],
        mistake: { bad: "I look forward to see you.", good: "I look forward to seeing you." },
      },
      {
        id: "b2-g3",
        tag: { es: "Modificadores", en: "Modifiers" },
        title: { es: "3. Modificadores Colgantes / Mal Ubicados y Adjetivos Coordinados", en: "3. Misplaced & Dangling Modifiers + Coordinate Adjectives" },
        formula: "Place modifiers next to what they modify  |  Coordinate adjectives (test with 'and'): comma between them",
        explanation: {
          es: "Un modificador colgante ocurre cuando el sujeto implícito al inicio no coincide con el sujeto de la oración principal. Separa con coma adjetivos coordinados.",
          en: "Fix dangling modifiers by making the subject after the comma match the doer in the opening phrase. Use a comma between coordinate adjectives.",
        },
        examples: [
          { en: "Walking through the park, we saw tall oak trees.", es: "Caminando por el parque, vimos altos robles." },
          { en: "It was a bright, energetic presentation.", es: "Fue una presentación brillante y enérgica." },
        ],
        mistake: { bad: "Walking down the street, the trees looked tall.", good: "Walking down the street, I noticed the tall trees." },
      },
      {
        id: "b2-g4",
        tag: { es: "Causativos", en: "Causatives" },
        title: { es: "4. Pasiva Avanzada, Distanciamiento y Causativos", en: "4. Advanced Passive, Distancing & Causatives (have/get)" },
        formula: "have / get + object + Past Participle (V3)  |  It is said that... / He is believed to...",
        explanation: {
          es: "Usa «have/get + objeto + V3» cuando encargas un servicio a otra persona (I had my car repaired). Usa pasiva impersonal para reportar rumores o hechos formales.",
          en: "Use 'have/get + object + V3' when arranging a service done by someone else. Use impersonal passives for formal distancing.",
        },
        examples: [
          { en: "We had our roof repaired last week.", es: "Mandamos reparar nuestro techo la semana pasada." },
          { en: "The report is expected to be published soon.", es: "Se espera que el informe se publique pronto." },
        ],
        mistake: { bad: "I repaired my hair at the salon.", good: "I had my hair cut at the salon." },
      },
      {
        id: "b2-g5",
        tag: { es: "Modales Pasados", en: "Past Modals" },
        title: { es: "5. Modales Pasados de Deducción y Crítica", en: "5. Past Modals of Deduction & Criticism" },
        formula: "must have V3 (99% sure) · might/could have V3 (possible) · can't have V3 (impossible) · should have V3 (regret)",
        explanation: {
          es: "Permiten deducir qué ocurrió en el pasado según la evidencia o expresar arrepentimiento/crítica sobre decisiones pasadas.",
          en: "Express logical certainty about past events or criticize/regret past actions.",
        },
        examples: [
          { en: "The streets are wet; it must have rained.", es: "Las calles están mojadas; debe haber llovido." },
          { en: "You should have backed up your files.", es: "Deberías haber respaldado tus archivos." },
        ],
        mistake: { bad: "He must went home early.", good: "He must have gone home early." },
      },
      {
        id: "b2-g6",
        tag: { es: "Modo y Voz", en: "Voice & Mood" },
        title: { es: "6. Consistencia de Voz (Activa/Pasiva) y Modo Verbal", en: "6. Verb Voice & Mood Consistency (Grade 8)" },
        formula: "Indicative · Imperative · Interrogative · Conditional · Subjunctive (avoid mid-sentence shifts)",
        explanation: {
          es: "Mantén la misma voz (preferiblemente activa) y el mismo modo verbal dentro de una oración compuesta para lograr claridad estilística.",
          en: "Maintain consistent verb voice and mood within a sentence instead of shifting abruptly from active to passive or imperative to indicative.",
        },
        examples: [
          { en: "Read the instructions carefully, and then start the test.", es: "Lee las instrucciones con atención y luego comienza el examen." },
        ],
        mistake: { bad: "Read the guide, and then the test should be started.", good: "Read the guide, and then start the test." },
      },
    ],
    quiz: [
      {
        prompt: { es: "¿Cuál oración NO tiene un modificador colgante (dangling modifier)?", en: "Which sentence has NO dangling modifier?" },
        options: [
          { es: "After finishing the essay, the TV was turned on.", en: "After finishing the essay, the TV was turned on." },
          { es: "After finishing the essay, Maya turned on the TV.", en: "After finishing the essay, Maya turned on the TV." },
          { es: "Finishing the essay, the screen looked bright.", en: "Finishing the essay, the screen looked bright." },
        ],
        correct: 1,
        feedback: {
          es: "¡Correcto! «Maya» es quien terminó el ensayo, así que debe aparecer justo después de la coma.",
          en: "Correct! 'Maya' is the person who finished the essay, so she must follow the comma.",
        },
      },
      {
        prompt: { es: "Completa: «I stopped ___ a coffee because I was exhausted.» (me detuve para comprar)", en: "Complete: 'I stopped ___ a coffee because I was exhausted.'" },
        options: [
          { es: "buying", en: "buying" },
          { es: "to buy", en: "to buy" },
          { es: "buy", en: "buy" },
        ],
        correct: 1,
        feedback: {
          es: "¡Exacto! «Stop + to + verb» significa detenerse con el propósito de hacer otra cosa.",
          en: "Exact! 'Stop + to-infinitive' means pausing in order to do something.",
        },
      },
      {
        prompt: { es: "¿Qué significa «She can't have forgotten»?", en: "What does 'She can't have forgotten' mean?" },
        options: [
          { es: "Es casi imposible que lo haya olvidado.", en: "It is nearly impossible that she forgot." },
          { es: "No tenía permiso para olvidar.", en: "She wasn't allowed to forget." },
          { es: "Tal vez lo olvidó.", en: "Maybe she forgot." },
        ],
        correct: 0,
        feedback: {
          es: "¡Bien! «Can't have + V3» expresa deducción de imposibilidad en el pasado.",
          en: "Good! 'Can't have + V3' expresses near-certainty that something did not happen.",
        },
      },
    ],
  },

  c1: {
    gradeLabel: { es: "CEFR C1 • Grados 9–10", en: "CEFR C1 • Grades 9–10" },
    title: {
      es: "Guía Académica de Gramática C1 (Grados 9–10)",
      en: "C1 Academic Grammar Guide (Grades 9–10)",
    },
    subtitle: {
      es: "Paralelismo, inversión enfática, punto y coma, cláusulas participiales, nominalización y precisión académica.",
      en: "Parallel structure, emphatic inversion, semicolons/colons, participle clauses, nominalization, and precision.",
    },
    lessons: [
      {
        id: "c1-g1",
        tag: { es: "Paralelismo", en: "Parallelism" },
        title: { es: "1. Estructura Paralela (Parallel Structure)", en: "1. Parallel Structure (Parallelism)" },
        formula: "Match grammatical forms in lists, comparisons & pairs: V-ing / V-ing / V-ing  or  to V / to V",
        explanation: {
          es: "En redacción académica y profesional (Grados 9–10), los elementos coordinados deben compartir la misma categoría gramatical para dar ritmo y claridad.",
          en: "Coordinated elements in lists, comparisons, and correlative pairs must share the same grammatical form.",
        },
        examples: [
          { en: "The role requires analyzing data, writing briefs, and presenting findings.", es: "El puesto requiere analizar datos, redactar informes y presentar hallazgos." },
        ],
        mistake: { bad: "She likes hiking, swimming, and to ride bikes.", good: "She likes hiking, swimming, and riding bikes." },
      },
      {
        id: "c1-g2",
        tag: { es: "Énfasis", en: "Inversion & Clefts" },
        title: { es: "2. Inversión Negativa, Cleft Sentences y Fronting", en: "2. Negative Inversion, Cleft Sentences & Fronting" },
        formula: "Seldom/Never/Not only + Auxiliary + Subject + Verb  |  It is/was X that...  |  What X needs is...",
        explanation: {
          es: "Colocar adverbios negativos o restrictivos al inicio obliga a invertir el auxiliar y el sujeto como en una pregunta, generando énfasis formal.",
          en: "Fronting negative or restrictive adverbials triggers subject-auxiliary inversion for formal emphasis; cleft sentences spotlight key information.",
        },
        examples: [
          { en: "Not only did they reduce costs, but they also improved quality.", es: "No solo redujeron costos, sino que también mejoraron la calidad." },
          { en: "What matters most is consistent execution.", es: "Lo que más importa es la ejecución constante." },
        ],
        mistake: { bad: "Never I have seen such precision.", good: "Never have I seen such precision." },
      },
      {
        id: "c1-g3",
        tag: { es: "Puntuación", en: "Semicolon & Colon" },
        title: { es: "3. Punto y Coma (;), Dos Puntos (:) y Adverbios Conjuntivos", en: "3. Semicolons, Colons & Conjunctive Adverbs" },
        formula: "Clause 1; Clause 2  |  Clause 1; however, Clause 2  |  Independent Clause: list or explanation",
        explanation: {
          es: "Usa punto y coma para unir dos cláusulas independientes relacionadas (o antes de however, therefore, moreover). Usa dos puntos solo después de una cláusula completa.",
          en: "Use a semicolon to link closely related independent clauses (or before conjunctive adverbs). Use a colon after a complete clause to introduce a list or explanation.",
        },
        examples: [
          { en: "The data was inconclusive; however, the trend remains promising.", es: "Los datos no fueron concluyentes; sin embargo, la tendencia es prometedora." },
          { en: "We focused on three pillars: clarity, speed, and reliability.", es: "Nos enfocamos en tres pilares: claridad, velocidad y fiabilidad." },
        ],
        mistake: { bad: "The pillars are: clarity and speed.", good: "We have two pillars: clarity and speed." },
      },
      {
        id: "c1-g4",
        tag: { es: "Participios", en: "Participle Clauses" },
        title: { es: "4. Cláusulas Participiales y Relativas Reducidas", en: "4. Participle Clauses & Reduced Relative Clauses" },
        formula: "Having + V3 (prior action) · V-ing (active) · V3 (passive)",
        explanation: {
          es: "Permiten condensar oraciones adverbiales o relativas en prosa elegante y concisa.",
          en: "Condense adverbial and relative clauses into concise, formal prose.",
        },
        examples: [
          { en: "Having reviewed the contract, the board approved the merger.", es: "Tras haber revisado el contrato, la junta aprobó la fusión." },
          { en: "Designed in 2024, the system handles millions of requests.", es: "Diseñado en 2024, el sistema maneja millones de solicitudes." },
        ],
        mistake: { bad: "Having finished the report, the printer jammed.", good: "Having finished the report, I noticed the printer had jammed." },
      },
      {
        id: "c1-g5",
        tag: { es: "Registro Académico", en: "Nominalization" },
        title: { es: "5. Nominalización, Hedging y Registro Formal", en: "5. Nominalization & Academic Hedging" },
        formula: "decide → decision · fail → failure  |  tend to / appear to / arguably / suggests that",
        explanation: {
          es: "La nominalización transforma verbos en sustantivos abstractos para dar tono objetivo. El hedging matiza afirmaciones académicas sin sonar absoluto.",
          en: "Nominalization turns verbs/adjectives into noun phrases for objective academic tone. Hedging softens claims appropriately.",
        },
        examples: [
          { en: "The rapid implementation of the policy yielded measurable gains.", es: "La rápida implementación de la política produjo mejoras medibles." },
        ],
        mistake: { bad: "This proves 100% that everyone fails.", good: "This evidence suggests that outcomes may vary." },
      },
      {
        id: "c1-g6",
        tag: { es: "Relativas Avanzadas", en: "Advanced Relatives" },
        title: { es: "6. Cláusulas Restrictivas vs. No Restrictivas (whom / whose / whereby)", en: "6. Restrictive vs. Non-Restrictive Clauses & Formal Relatives" },
        formula: "Restrictive (no commas, essential) vs. Non-restrictive (, which..., extra info)  |  prep + whom/which",
        explanation: {
          es: "Las comas cambian el significado: sin comas identifican exactamente cuál; con comas añaden un comentario extra. Usa «whom» tras preposición para personas.",
          en: "Commas change meaning: restrictive clauses define the noun (no commas); non-restrictive clauses add extra detail (with commas). Use 'whom' after prepositions.",
        },
        examples: [
          { en: "The colleague with whom I collaborated published the paper.", es: "El colega con quien colaboré publicó el artículo." },
        ],
        mistake: { bad: "The person with who I spoke.", good: "The person with whom I spoke." },
      },
    ],
    quiz: [
      {
        prompt: { es: "Identifica la oración con paralelismo perfecto:", en: "Identify the sentence with correct parallel structure:" },
        options: [
          { es: "The app is fast, reliable, and easy to use.", en: "The app is fast, reliable, and easy to use." },
          { es: "The app is fast, reliable, and you can use it easily.", en: "The app is fast, reliable, and you can use it easily." },
          { es: "The app is fast, reliability, and easy to use.", en: "The app is fast, reliability, and easy to use." },
        ],
        correct: 0,
        feedback: {
          es: "¡Correcto! Los tres elementos son adjetivos/frases adjetivas equilibradas.",
          en: "Correct! All three elements are balanced adjective phrases.",
        },
      },
      {
        prompt: { es: "Elige la inversión negativa correcta:", en: "Choose the correct negative inversion:" },
        options: [
          { es: "Rarely we see such dedication.", en: "Rarely we see such dedication." },
          { es: "Rarely do we see such dedication.", en: "Rarely do we see such dedication." },
          { es: "Rarely see we such dedication.", en: "Rarely see we such dedication." },
        ],
        correct: 1,
        feedback: {
          es: "¡Exacto! «Rarely» al inicio exige auxiliar «do» antes del sujeto «we».",
          en: "Exact! Fronting 'Rarely' requires the auxiliary 'do' before 'we'.",
        },
      },
      {
        prompt: { es: "¿Qué puntuación es correcta con «however»?", en: "Which punctuation is correct with 'however'?" },
        options: [
          { es: "We tried, however, it failed.", en: "We tried, however, it failed." },
          { es: "We tried; however, it failed.", en: "We tried; however, it failed." },
          { es: "We tried: however it failed.", en: "We tried: however it failed." },
        ],
        correct: 1,
        feedback: {
          es: "¡Bien! Un adverbio conjuntivo entre dos cláusulas independientes lleva punto y coma antes y coma después.",
          en: "Good! A conjunctive adverb joining two independent clauses takes a semicolon before and a comma after.",
        },
      },
    ],
  },

  c2: {
    gradeLabel: { es: "CEFR C2 • Grados 11–12", en: "CEFR C2 • Grades 11–12" },
    title: {
      es: "Guía de Maestría y Retórica C2 (Grados 11–12)",
      en: "C2 Mastery & Rhetorical Grammar Guide (Grades 11–12)",
    },
    subtitle: {
      es: "Subjuntivo formal, elipsis/sustitución, sintaxis retórica, guiones compuestos y pragmática de nivel nativo.",
      en: "Formal subjunctive, ellipsis & substitution, rhetorical syntax, compound hyphenation, and pragmatic nuance.",
    },
    lessons: [
      {
        id: "c2-g1",
        tag: { es: "Subjuntivo", en: "Subjunctive" },
        title: { es: "1. Subjuntivo Formal, Tiempo Irreal e Inversión Condicional", en: "1. Formal Subjunctive, Unreal Time & Conditional Inversion" },
        formula: "It is imperative that he be...  |  Were it not for...  |  Had we known...  |  It is high time we left",
        explanation: {
          es: "El subjuntivo mandativo usa la forma base del verbo (be, submit) tras expresiones de urgencia. La inversión condicional omite «if» en registro elevado.",
          en: "The mandative subjunctive uses the bare infinitive after expressions of urgency. Conditional inversion drops 'if' in formal register.",
        },
        examples: [
          { en: "Were it not for her intervention, the deal would have collapsed.", es: "De no haber sido por su intervención, el acuerdo habría colapsado." },
          { en: "The committee insisted that the clause be revised.", es: "El comité insistió en que la cláusula fuera revisada." },
        ],
        mistake: { bad: "Were it not for him, we will fail.", good: "Were it not for him, we would fail." },
      },
      {
        id: "c2-g2",
        tag: { es: "Cohesión", en: "Ellipsis" },
        title: { es: "2. Elipsis, Sustitución y Proformas", en: "2. Ellipsis, Substitution & Pro-forms" },
        formula: "do so · one/ones · so/not (I hope so / I suppose not) · Auxiliary ellipsis (I would if I could)",
        explanation: {
          es: "Evita la repetición mecánica omitiendo elementos recuperables por contexto o sustituyéndolos con «do so», «one» o «so/not».",
          en: "Achieve native conciseness by omitting recoverable words or substituting clauses with 'do so', 'one', or 'so/not'.",
        },
        examples: [
          { en: "She asked me to revise the draft, and I did so immediately.", es: "Me pidió revisar el borrador y lo hice de inmediato." },
          { en: "Will the deadline be extended? I certainly hope not.", es: "¿Se extenderá el plazo? Ciertamente espero que no." },
        ],
        mistake: { bad: "I hope no.", good: "I hope not." },
      },
      {
        id: "c2-g3",
        tag: { es: "Retórica", en: "Rhetorical Syntax" },
        title: { es: "3. Sintaxis Retórica: Oraciones Periódicas vs. Sueltas y Frases Absolutas", en: "3. Periodic vs. Loose Sentences & Absolute Phrases" },
        formula: "Periodic: modifiers first → main clause at end  |  Absolute: Noun + Participle, Main Clause",
        explanation: {
          es: "Las oraciones periódicas generan suspenso al reservar la cláusula principal para el final. Las frases absolutas añaden contexto elegante sin subordinador.",
          en: "Periodic sentences build suspense by placing the main clause last; absolute phrases (Noun + Participle) add compact contextual framing.",
        },
        examples: [
          { en: "Weather permitting, the expedition will depart at dawn.", es: "Si el clima lo permite, la expedición partirá al alba." },
          { en: "Despite years of skepticism and setbacks, the team prevailed.", es: "A pesar de años de escepticismo y contratiempos, el equipo prevaleció." },
        ],
        mistake: { bad: "Weather permits, we leave.", good: "Weather permitting, we will leave." },
      },
      {
        id: "c2-g4",
        tag: { es: "Guiones", en: "Hyphenation" },
        title: { es: "4. Modificadores Compuestos y Convenciones de Guion (Grados 11–12)", en: "4. Compound Modifiers & Hyphenation Conventions" },
        formula: "Hyphenate BEFORE noun: a well-known author  |  No hyphen AFTER noun: the author is well known  |  Never after -ly",
        explanation: {
          es: "Cuando dos o más palabras actúan como un solo adjetivo antes del sustantivo llevan guion (high-risk strategy), salvo si la primera termina en -ly (widely read book).",
          en: "Hyphenate compound modifiers before a noun (a decision-making process), but omit hyphens after the noun or after -ly adverbs.",
        },
        examples: [
          { en: "They proposed a long-term, cost-effective solution.", es: "Propusieron una solución a largo plazo y rentable." },
          { en: "The solution is cost effective in the long term.", es: "La solución es rentable a largo plazo." },
        ],
        mistake: { bad: "a highly-regarded scholar", good: "a highly regarded scholar" },
      },
      {
        id: "c2-g5",
        tag: { es: "Pragmática", en: "Pragmatics" },
        title: { es: "5. Modalidad Epistémica/Deóntica e Implicatura Pragmática", en: "5. Epistemic/Deontic Modality & Pragmatic Nuance" },
        formula: "might as well · could scarcely · would have you believe · litotes / understatement",
        explanation: {
          es: "Domina matices sutiles de actitud, ironía cortés, atenuación diplomática y cambio intencional de registro según audiencia y propósito.",
          en: "Control subtle stance, diplomatic understatement, irony, and deliberate register shifts across audiences.",
        },
        examples: [
          { en: "You might have let me know before canceling.", es: "Bien podrías haberme avisado antes de cancelar." },
          { en: "That outcome was not entirely unexpected.", es: "Ese resultado no fue del todo inesperado." },
        ],
        mistake: { bad: "You must have told me! (criticism)", good: "You might have / should have told me!" },
      },
      {
        id: "c2-g6",
        tag: { es: "Figuras Sintácticas", en: "Literary Syntax" },
        title: { es: "6. Figuras de Sintaxis: Anáfora, Quiasmo y Zeugma", en: "6. Rhetorical Devices: Anaphora, Chiasmus & Zeugma" },
        formula: "Anaphora (repeated opening) · Chiasmus (A-B / B-A) · Zeugma (one verb, two senses)",
        explanation: {
          es: "Recursos estilísticos clásicos presentes en ensayos, discursos y literatura avanzada para lograr cadencia memorable.",
          en: "Classical syntactic figures used in essays, speeches, and literature for memorable cadence.",
        },
        examples: [
          { en: "Ask not what your country can do for you; ask what you can do for your country.", es: "No preguntes qué puede hacer tu país por ti; pregunta qué puedes hacer tú por tu país." },
        ],
        mistake: { bad: "Confusing zeugma with broken parallelism in technical specs.", good: "Reserve zeugma for rhetorical/literary prose." },
      },
    ],
    quiz: [
      {
        prompt: { es: "¿Cuál frase usa correctamente el guion en modificadores compuestos?", en: "Which phrase follows standard hyphenation rules?" },
        options: [
          { es: "a widely-accepted theory", en: "a widely-accepted theory" },
          { es: "a well-known researcher", en: "a well-known researcher" },
          { es: "the researcher is well-known", en: "the researcher is well-known" },
        ],
        correct: 1,
        feedback: {
          es: "¡Correcto! «Well-known» lleva guion antes del sustantivo; nunca se usa guion tras un adverbio terminado en -ly.",
          en: "Correct! Hyphenate 'well-known' before the noun, and never hyphenate after an -ly adverb.",
        },
      },
      {
        prompt: { es: "Elige la oración con subjuntivo mandativo correcto:", en: "Choose the sentence with the correct mandative subjunctive:" },
        options: [
          { es: "It is essential that she is present.", en: "It is essential that she is present." },
          { es: "It is essential that she be present.", en: "It is essential that she be present." },
          { es: "It is essential that she to be present.", en: "It is essential that she to be present." },
        ],
        correct: 1,
        feedback: {
          es: "¡Exacto! En estilo formal, tras «It is essential that...» se usa la forma base «be».",
          en: "Exact! Formal mandative subjunctive uses the bare verb 'be'.",
        },
      },
      {
        prompt: { es: "Elige la respuesta concisa con sustitución natural:", en: "Choose the natural, concise substitution:" },
        options: [
          { es: "Are we behind schedule? I hope no.", en: "Are we behind schedule? I hope no." },
          { es: "Are we behind schedule? I hope not.", en: "Are we behind schedule? I hope not." },
          { es: "Are we behind schedule? I don't hope so.", en: "Are we behind schedule? I don't hope so." },
        ],
        correct: 1,
        feedback: {
          es: "¡Perfecto! Con «hope» la sustitución negativa natural es «I hope not».",
          en: "Perfect! With 'hope', the natural negative substitution is 'I hope not'.",
        },
      },
    ],
  },
};
