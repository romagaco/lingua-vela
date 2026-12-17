/**
 * LinguaVela — Interactive Vocabulary Scene: Classroom & School (24 Items)
 * Category under Lessons -> Vocabulary -> Classroom
 * Bright modern classroom filled with everyday school supplies, furniture, and learning tools.
 */

(() => {
  "use strict";

  const ITEMS = [
    {
      id: "whiteboard",
      word: "Whiteboard",
      alt: "Dry-Erase Board",
      aliases: ["board", "chalkboard", "blackboard"],
      es: "Pizarrón Blanco",
      ipa: "/ˈwaɪt.bɔːrd/",
      icon: "📋",
      category: { en: "Teaching Tools", es: "Herramientas de Clase" },
      example: {
        en: "The teacher wrote today's grammar examples on the whiteboard.",
        es: "El maestro escribió los ejemplos de gramática de hoy en el pizarrón blanco.",
      },
    },
    {
      id: "projector",
      word: "Projector",
      aliases: ["ceiling projector"],
      es: "Proyector",
      ipa: "/prəˈdʒek.tər/",
      icon: "📽️",
      category: { en: "Technology", es: "Tecnología" },
      example: {
        en: "We dimmed the lights so everyone could see the slides from the projector.",
        es: "Bajamos las luces para que todos pudieran ver las diapositivas del proyector.",
      },
    },
    {
      id: "world-map",
      word: "World Map",
      aliases: ["map"],
      es: "Mapa Mundial / Planisferio",
      ipa: "/wɜːrld mæp/",
      icon: "🗺️",
      category: { en: "Teaching Tools", es: "Herramientas de Clase" },
      example: {
        en: "Can you point to Australia on the world map?",
        es: "¿Puedes señalar Australia en el mapa mundial?",
      },
    },
    {
      id: "globe",
      word: "Globe",
      es: "Globo Terráqueo",
      ipa: "/ɡloʊb/",
      icon: "🌍",
      category: { en: "Teaching Tools", es: "Herramientas de Clase" },
      example: {
        en: "She spun the globe to show how the Earth rotates on its axis.",
        es: "Ella giró el globo terráqueo para mostrar cómo rota la Tierra sobre su eje.",
      },
    },
    {
      id: "wall-clock",
      word: "Clock",
      alt: "Wall Clock",
      aliases: ["wall clock"],
      es: "Reloj de Pared",
      ipa: "/klɒk/",
      icon: "🕒",
      category: { en: "Classroom", es: "Aula" },
      example: {
        en: "Everyone glanced at the clock five minutes before the bell rang.",
        es: "Todos miraron el reloj cinco minutos antes de que sonara el timbre.",
      },
    },
    {
      id: "calendar",
      word: "Calendar",
      es: "Calendario",
      ipa: "/ˈkæl.ən.dər/",
      icon: "📅",
      category: { en: "Classroom", es: "Aula" },
      example: {
        en: "The final exam date is circled in red on the classroom calendar.",
        es: "La fecha del examen final está encerrada en rojo en el calendario del aula.",
      },
    },
    {
      id: "bulletin-board",
      word: "Bulletin Board",
      alt: "Notice Board (UK)",
      aliases: ["corkboard", "notice board"],
      es: "Tablero de Anuncios",
      ipa: "/ˈbʊl.ə.tɪn bɔːrd/",
      icon: "📌",
      category: { en: "Classroom", es: "Aula" },
      example: {
        en: "Check the bulletin board for information about after-school clubs.",
        es: "Revisa el tablero de anuncios para ver información sobre los clubes escolares.",
      },
    },
    {
      id: "bookshelf",
      word: "Bookshelf",
      alt: "Bookcase",
      aliases: ["bookcase", "shelf"],
      es: "Librero / Estantería",
      ipa: "/ˈbʊk.ʃelf/",
      icon: "📚",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "Please return the dictionaries to the bottom bookshelf after class.",
        es: "Por favor devuelve los diccionarios al estante inferior del librero al terminar.",
      },
    },
    {
      id: "teachers-desk",
      word: "Teacher's Desk",
      aliases: ["desk", "teacher desk"],
      es: "Escritorio del Maestro",
      ipa: "/ˈtiː.tʃərz desk/",
      icon: "🪑",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "Hand in your completed worksheets on the teacher's desk.",
        es: "Entrega tus hojas de ejercicios terminadas sobre el escritorio del maestro.",
      },
    },
    {
      id: "laptop",
      word: "Laptop",
      aliases: ["computer", "notebook computer"],
      es: "Laptop / Computadora Portátil",
      ipa: "/ˈlæp.tɒp/",
      icon: "💻",
      category: { en: "Technology", es: "Tecnología" },
      example: {
        en: "She connected her laptop to the classroom projector for the presentation.",
        es: "Ella conectó su laptop al proyector del aula para la presentación.",
      },
    },
    {
      id: "student-desk",
      word: "Student Desk",
      alt: "School Desk",
      aliases: ["school desk", "table"],
      es: "Pupitre / Escritorio Escolar",
      ipa: "/ˈstuː.dənt desk/",
      icon: "🏫",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "Keep your student desk organized so you can easily find your notes.",
        es: "Mantén organizado tu pupitre para encontrar tus apuntes fácilmente.",
      },
    },
    {
      id: "chair",
      word: "Chair",
      aliases: ["school chair", "seat"],
      es: "Silla",
      ipa: "/tʃer/",
      icon: "🪑",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "Push your chair under the desk before leaving the classroom.",
        es: "Empuja tu silla debajo del pupitre antes de salir del salón.",
      },
    },
    {
      id: "backpack",
      word: "Backpack",
      alt: "School Bag / Rucksack",
      aliases: ["school bag", "bag", "rucksack"],
      es: "Mochila",
      ipa: "/ˈbæk.pæk/",
      icon: "🎒",
      category: { en: "School Supplies", es: "Útiles Escolares" },
      example: {
        en: "My backpack feels really heavy today because I brought three textbooks.",
        es: "Mi mochila se siente muy pesada hoy porque traje tres libros de texto.",
      },
    },
    {
      id: "notebook",
      word: "Notebook",
      alt: "Exercise Book",
      aliases: ["spiral notebook", "pad"],
      es: "Cuaderno / Libreta",
      ipa: "/ˈnoʊt.bʊk/",
      icon: "📓",
      category: { en: "School Supplies", es: "Útiles Escolares" },
      example: {
        en: "Write the new vocabulary words in your spiral notebook.",
        es: "Escribe las palabras nuevas de vocabulario en tu cuaderno de espiral.",
      },
    },
    {
      id: "textbook",
      word: "Textbook",
      aliases: ["book", "coursebook"],
      es: "Libro de Texto",
      ipa: "/ˈtekst.bʊk/",
      icon: "📖",
      category: { en: "School Supplies", es: "Útiles Escolares" },
      example: {
        en: "Open your English textbook to page forty-two, please.",
        es: "Abran su libro de texto de inglés en la página cuarenta y dos, por favor.",
      },
    },
    {
      id: "pencil",
      word: "Pencil",
      aliases: ["pencils"],
      es: "Lápiz",
      ipa: "/ˈpen.səl/",
      icon: "✏️",
      category: { en: "School Supplies", es: "Útiles Escolares" },
      example: {
        en: "Always use a pencil for math exercises in case you need to erase.",
        es: "Usa siempre lápiz en los ejercicios de matemáticas por si necesitas borrar.",
      },
    },
    {
      id: "eraser",
      word: "Eraser",
      alt: "Rubber (UK)",
      aliases: ["rubber"],
      es: "Borrador / Goma",
      ipa: "/ɪˈreɪ.sər/",
      icon: "🧼",
      category: { en: "School Supplies", es: "Útiles Escolares" },
      example: {
        en: "May I borrow your eraser? I made a small spelling mistake.",
        es: "¿Me prestas tu borrador? Cometí un pequeño error de ortografía.",
      },
    },
    {
      id: "ruler",
      word: "Ruler",
      es: "Regla",
      ipa: "/ˈruː.lər/",
      icon: "📏",
      category: { en: "School Supplies", es: "Útiles Escolares" },
      example: {
        en: "Use a ruler to draw straight lines for your geometry diagram.",
        es: "Usa una regla para trazar líneas rectas en tu diagrama de geometría.",
      },
    },
    {
      id: "scissors",
      word: "Scissors",
      aliases: ["pair of scissors"],
      es: "Tijeras",
      ipa: "/ˈsɪz.ərz/",
      icon: "✂️",
      category: { en: "School Supplies", es: "Útiles Escolares" },
      example: {
        en: "Cut carefully along the dotted line with your scissors.",
        es: "Corta con cuidado a lo largo de la línea punteada con tus tijeras.",
      },
    },
    {
      id: "stapler",
      word: "Stapler",
      es: "Engrapadora",
      ipa: "/ˈsteɪ.plər/",
      icon: "📎",
      category: { en: "School Supplies", es: "Útiles Escolares" },
      example: {
        en: "Use the stapler to attach all three pages of your essay together.",
        es: "Usa la engrapadora para unir las tres páginas de tu ensayo.",
      },
    },
    {
      id: "highlighter",
      word: "Highlighter",
      alt: "Marker",
      aliases: ["marker"],
      es: "Marcatextos / Resaltador",
      ipa: "/ˈhaɪ.laɪ.tər/",
      icon: "🖍️",
      category: { en: "School Supplies", es: "Útiles Escolares" },
      example: {
        en: "Use a yellow highlighter to mark the most important dates in the text.",
        es: "Usa un marcatextos amarillo para señalar las fechas más importantes del texto.",
      },
    },
    {
      id: "calculator",
      word: "Calculator",
      es: "Calculadora",
      ipa: "/ˈkæl.kjə.leɪ.tər/",
      icon: "🧮",
      category: { en: "Technology", es: "Tecnología" },
      example: {
        en: "You may use a scientific calculator during the physics quiz.",
        es: "Pueden usar calculadora científica durante el examen de física.",
      },
    },
    {
      id: "pencil-sharpener",
      word: "Pencil Sharpener",
      aliases: ["sharpener"],
      es: "Sacapuntas",
      ipa: "/ˈpen.səl ˈʃɑːr.pən.ər/",
      icon: "✏️",
      category: { en: "School Supplies", es: "Útiles Escolares" },
      example: {
        en: "The tip of my pencil broke, so I need the pencil sharpener.",
        es: "Se rompió la punta de mi lápiz, así que necesito el sacapuntas.",
      },
    },
    {
      id: "trash-can",
      word: "Trash Can",
      alt: "Wastebasket / Bin",
      aliases: ["bin", "wastebasket", "garbage can"],
      es: "Bote de Basura",
      ipa: "/træʃ kæn/",
      icon: "🗑️",
      category: { en: "Classroom", es: "Aula" },
      example: {
        en: "Throw your scrap paper into the recycling trash can by the door.",
        es: "Tira tus papeles usados en el bote de basura junto a la puerta.",
      },
    },
  ];

  function buildSvg(itemAttrs, isEs) {
    return `
      <svg class="kitchen-svg" viewBox="0 0 1000 560" xmlns="http://www.w3.org/2000/svg" role="img"
        aria-label="${isEs ? "Salón de clases interactivo con 24 elementos" : "Interactive school classroom with 24 items"}">
        <defs>
          <linearGradient id="cls-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fffbeb" />
            <stop offset="100%" stop-color="#fef3c7" />
          </linearGradient>
          <linearGradient id="cls-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#e5e7eb" />
            <stop offset="100%" stop-color="#d1d5db" />
          </linearGradient>
        </defs>

        <!-- Classroom Wall & Floor -->
        <rect x="0" y="0" width="1000" height="366" fill="url(#cls-wall)" />
        <rect x="0" y="366" width="1000" height="194" fill="url(#cls-floor)" />
        <line x1="0" y1="366" x2="1000" y2="366" stroke="#9ca3af" stroke-width="3" />

        <!-- 2. PROJECTOR (Mounted near Ceiling) -->
        <g ${itemAttrs("projector")}>
          <line x1="480" y1="0" x2="480" y2="28" stroke="#475569" stroke-width="6" />
          <rect x="444" y="26" width="72" height="28" rx="6" fill="#f8fafc" stroke="#475569" stroke-width="2.5" />
          <circle cx="496" cy="40" r="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2" />
        </g>

        <!-- 5. WALL CLOCK (Top Left) -->
        <g ${itemAttrs("wall-clock")}>
          <circle cx="92" cy="76" r="32" fill="#ffffff" stroke="#1e293b" stroke-width="4" />
          <line x1="92" y1="76" x2="92" y2="56" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round" />
          <line x1="92" y1="76" x2="108" y2="82" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" />
          <circle cx="92" cy="76" r="3.5" fill="#1e293b" />
        </g>

        <!-- 6. CALENDAR (Below Clock) -->
        <g ${itemAttrs("calendar")}>
          <rect x="54" y="128" width="76" height="82" rx="6" fill="#ffffff" stroke="#475569" stroke-width="2.5" />
          <rect x="54" y="128" width="76" height="22" rx="6" fill="#ef4444" />
          <g fill="#cbd5e1">
            <rect x="64" y="160" width="12" height="10" rx="2" /><rect x="86" y="160" width="12" height="10" rx="2" /><rect x="108" y="160" width="12" height="10" rx="2" />
            <rect x="64" y="178" width="12" height="10" rx="2" /><rect x="86" y="178" width="12" height="10" rx="2" /><rect x="108" y="178" width="12" height="10" rx="2" />
          </g>
          <circle cx="92" cy="183" r="8" fill="none" stroke="#ef4444" stroke-width="2" />
        </g>

        <!-- 1. WHITEBOARD (Center Wall) -->
        <g ${itemAttrs("whiteboard")}>
          <rect x="172" y="72" width="380" height="168" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="5" />
          <!-- Simple math/grammar scribbles -->
          <text x="210" y="124" fill="#0284c7" font-family="Outfit, sans-serif" font-weight="700" font-size="22">A · B · C</text>
          <text x="210" y="164" fill="#0f766e" font-family="JetBrains Mono, monospace" font-weight="600" font-size="18">2 + 2 = 4</text>
          <path d="M 380 112 L 500 112 M 380 138 L 480 138 M 380 164 L 460 164" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" />
          <!-- Marker tray -->
          <rect x="220" y="236" width="280" height="10" rx="3" fill="#94a3b8" />
          <rect x="260" y="232" width="28" height="6" rx="2" fill="#2563eb" />
          <rect x="298" y="232" width="28" height="6" rx="2" fill="#dc2626" />
        </g>

        <!-- 3. WORLD MAP (Right of Whiteboard) -->
        <g ${itemAttrs("world-map")}>
          <rect x="578" y="74" width="174" height="122" rx="6" fill="#bae6fd" stroke="#0369a1" stroke-width="3" />
          <!-- Stylized Continents -->
          <path d="M 600 100 Q 624 94 636 118 Q 628 134 610 128 Z" fill="#4ade80" stroke="#15803d" stroke-width="1.5" />
          <path d="M 622 138 Q 642 138 640 168 Q 626 178 618 156 Z" fill="#4ade80" stroke="#15803d" stroke-width="1.5" />
          <path d="M 664 98 Q 716 90 732 122 Q 710 144 680 136 Q 666 164 656 144 Z" fill="#4ade80" stroke="#15803d" stroke-width="1.5" />
          <ellipse cx="722" cy="166" rx="14" ry="9" fill="#4ade80" stroke="#15803d" stroke-width="1.5" />
        </g>

        <!-- 7. BULLETIN BOARD (Far Right Wall) -->
        <g ${itemAttrs("bulletin-board")}>
          <rect x="782" y="74" width="174" height="122" rx="8" fill="#d97706" stroke="#78350f" stroke-width="4" />
          <rect x="798" y="92" width="44" height="48" rx="3" fill="#fef08a" />
          <circle cx="820" cy="96" r="4" fill="#ef4444" />
          <rect x="854" y="100" width="42" height="52" rx="3" fill="#ffffff" />
          <circle cx="875" cy="104" r="4" fill="#3b82f6" />
          <rect x="906" y="90" width="36" height="44" rx="3" fill="#fbcfe8" />
          <circle cx="924" cy="94" r="4" fill="#16a34a" />
        </g>

        <!-- 8. BOOKSHELF (Far Right Floor) -->
        <g ${itemAttrs("bookshelf")}>
          <rect x="816" y="218" width="144" height="152" rx="6" fill="#b45309" stroke="#78350f" stroke-width="3" />
          <rect x="826" y="228" width="124" height="58" fill="#fef3c7" />
          <rect x="826" y="298" width="124" height="60" fill="#fef3c7" />
          <!-- Colorful Book Spines -->
          <rect x="832" y="242" width="16" height="44" fill="#ef4444" /><rect x="850" y="236" width="18" height="50" fill="#3b82f6" />
          <rect x="870" y="246" width="16" height="40" fill="#10b981" /><rect x="888" y="240" width="18" height="46" fill="#f59e0b" />
          <rect x="834" y="312" width="18" height="46" fill="#8b5cf6" /><rect x="854" y="318" width="16" height="40" fill="#ec4899" />
          <rect x="872" y="308" width="20" height="50" fill="#0ea5e9" />
        </g>

        <!-- 9. TEACHER'S DESK (Center-Left) -->
        <g ${itemAttrs("teachers-desk")}>
          <rect x="524" y="286" width="244" height="96" rx="6" fill="#92400e" stroke="#451a03" stroke-width="2.5" />
          <rect x="516" y="276" width="260" height="16" rx="4" fill="#b45309" stroke="#451a03" stroke-width="2" />
          <rect x="692" y="302" width="64" height="30" rx="3" fill="#78350f" />
          <rect x="692" y="340" width="64" height="30" rx="3" fill="#78350f" />
        </g>

        <!-- 4. GLOBE (On Teacher's Desk Right) -->
        <g ${itemAttrs("globe")}>
          <circle cx="726" cy="236" r="26" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5" />
          <path d="M 714 224 Q 728 218 738 232 Q 726 244 712 238 Z" fill="#22c55e" />
          <path d="M 726 204 A 32 32 0 0 1 726 268" fill="none" stroke="#64748b" stroke-width="3.5" />
          <rect x="708" y="268" width="36" height="8" rx="3" fill="#475569" />
        </g>

        <!-- 10. LAPTOP (On Teacher's Desk Left) -->
        <g ${itemAttrs("laptop")}>
          <rect x="556" y="222" width="76" height="48" rx="5" fill="#1e293b" stroke="#0f172a" stroke-width="2.5" />
          <rect x="562" y="228" width="64" height="36" rx="2" fill="#7dd3fc" />
          <polygon points="546,270 642,270 648,278 540,278" fill="#94a3b8" stroke="#475569" stroke-width="2" />
        </g>

        <!-- 24. TRASH CAN (Next to Teacher's Desk) -->
        <g ${itemAttrs("trash-can")}>
          <polygon points="452,318 504,318 496,384 460,384" fill="#64748b" stroke="#1e293b" stroke-width="2.5" />
          <line x1="466" y1="326" x2="469" y2="376" stroke="#94a3b8" stroke-width="3" />
          <line x1="478" y1="326" x2="478" y2="376" stroke="#94a3b8" stroke-width="3" />
          <line x1="490" y1="326" x2="487" y2="376" stroke="#94a3b8" stroke-width="3" />
        </g>

        <!-- ==================== FOREGROUND: STUDENT DESK & SUPPLIES ==================== -->
        <!-- 12. CHAIR (Behind/Left of Student Desk) -->
        <g ${itemAttrs("chair")}>
          <rect x="122" y="344" width="84" height="62" rx="10" fill="#0284c7" stroke="#075985" stroke-width="2.5" />
          <rect x="118" y="424" width="92" height="18" rx="6" fill="#0369a1" stroke="#075985" stroke-width="2.5" />
          <line x1="132" y1="406" x2="132" y2="514" stroke="#475569" stroke-width="6" stroke-linecap="round" />
          <line x1="196" y1="406" x2="196" y2="514" stroke="#475569" stroke-width="6" stroke-linecap="round" />
        </g>

        <!-- 13. BACKPACK (Hanging/Resting beside Chair) -->
        <g ${itemAttrs("backpack")}>
          <rect x="34" y="402" width="76" height="104" rx="22" fill="#ef4444" stroke="#991b1b" stroke-width="3" />
          <rect x="46" y="452" width="52" height="38" rx="10" fill="#dc2626" stroke="#991b1b" stroke-width="2" />
          <line x1="56" y1="464" x2="88" y2="464" stroke="#fde047" stroke-width="3" stroke-linecap="round" />
          <path d="M 56 402 Q 72 384 88 402" fill="none" stroke="#991b1b" stroke-width="5" stroke-linecap="round" />
        </g>

        <!-- 11. STUDENT DESK (Large Foreground Study Desk) -->
        <g ${itemAttrs("student-desk")}>
          <rect x="234" y="402" width="722" height="122" rx="12" fill="#fde68a" stroke="#b45309" stroke-width="3.5" />
          <rect x="248" y="524" width="16" height="28" fill="#475569" />
          <rect x="926" y="524" width="16" height="28" fill="#475569" />
        </g>

        <!-- 14. NOTEBOOK (Spiral Notebook on Desk) -->
        <g ${itemAttrs("notebook")}>
          <rect x="266" y="422" width="82" height="86" rx="6" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2.5" />
          <rect x="282" y="438" width="50" height="22" rx="3" fill="#ffffff" />
          <g fill="#cbd5e1" stroke="#475569" stroke-width="1.5">
            <circle cx="266" cy="436" r="4" /><circle cx="266" cy="452" r="4" />
            <circle cx="266" cy="468" r="4" /><circle cx="266" cy="484" r="4" /><circle cx="266" cy="498" r="4" />
          </g>
        </g>

        <!-- 15. TEXTBOOK (Open Book on Desk) -->
        <g ${itemAttrs("textbook")}>
          <rect x="368" y="424" width="112" height="82" rx="5" fill="#10b981" stroke="#065f46" stroke-width="2.5" />
          <rect x="374" y="430" width="48" height="70" fill="#ffffff" />
          <rect x="426" y="430" width="48" height="70" fill="#ffffff" />
          <line x1="382" y1="446" x2="414" y2="446" stroke="#94a3b8" stroke-width="2.5" />
          <line x1="382" y1="460" x2="414" y2="460" stroke="#94a3b8" stroke-width="2.5" />
          <line x1="434" y1="446" x2="466" y2="446" stroke="#94a3b8" stroke-width="2.5" />
          <line x1="434" y1="460" x2="466" y2="460" stroke="#94a3b8" stroke-width="2.5" />
        </g>

        <!-- 16. PENCIL -->
        <g ${itemAttrs("pencil")}>
          <rect x="504" y="432" width="14" height="62" fill="#facc15" stroke="#a16207" stroke-width="2" />
          <polygon points="504,494 518,494 511,512" fill="#fde68a" stroke="#a16207" stroke-width="1.8" />
          <polygon points="509,506 513,506 511,512" fill="#1e293b" />
          <rect x="504" y="422" width="14" height="10" rx="2" fill="#f472b6" stroke="#be185d" stroke-width="1.5" />
        </g>

        <!-- 17. ERASER -->
        <g ${itemAttrs("eraser")}>
          <rect x="536" y="470" width="38" height="24" rx="4" fill="#f472b6" stroke="#be185d" stroke-width="2" />
          <rect x="556" y="470" width="18" height="24" rx="4" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2" />
        </g>

        <!-- 18. RULER -->
        <g ${itemAttrs("ruler")}>
          <rect x="590" y="422" width="116" height="26" rx="3" fill="#fbbf24" stroke="#b45309" stroke-width="2" />
          <g stroke="#78350f" stroke-width="2">
            <line x1="604" y1="422" x2="604" y2="432" /><line x1="620" y1="422" x2="620" y2="436" />
            <line x1="636" y1="422" x2="636" y2="432" /><line x1="652" y1="422" x2="652" y2="436" />
            <line x1="668" y1="422" x2="668" y2="432" /><line x1="684" y1="422" x2="684" y2="436" />
          </g>
        </g>

        <!-- 21. HIGHLIGHTER -->
        <g ${itemAttrs("highlighter")}>
          <rect x="596" y="468" width="76" height="22" rx="5" fill="#a3e635" stroke="#4d7c0f" stroke-width="2" />
          <rect x="656" y="468" width="18" height="22" rx="3" fill="#65a30d" />
        </g>

        <!-- 23. PENCIL SHARPENER -->
        <g ${itemAttrs("pencil-sharpener")}>
          <rect x="692" y="466" width="32" height="30" rx="6" fill="#a855f7" stroke="#6b21a8" stroke-width="2" />
          <circle cx="708" cy="481" r="7" fill="#1e293b" />
        </g>

        <!-- 19. SCISSORS -->
        <g ${itemAttrs("scissors")}>
          <line x1="744" y1="430" x2="778" y2="486" stroke="#94a3b8" stroke-width="6" stroke-linecap="round" />
          <line x1="776" y1="430" x2="742" y2="486" stroke="#cbd5e1" stroke-width="6" stroke-linecap="round" />
          <circle cx="744" cy="494" r="11" fill="none" stroke="#ef4444" stroke-width="4.5" />
          <circle cx="776" cy="494" r="11" fill="none" stroke="#ef4444" stroke-width="4.5" />
        </g>

        <!-- 20. STAPLER -->
        <g ${itemAttrs("stapler")}>
          <path d="M 804 494 L 870 494 L 870 482 L 814 472 L 804 482 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2" />
          <rect x="802" y="494" width="70" height="10" rx="3" fill="#64748b" />
        </g>

        <!-- 22. CALCULATOR -->
        <g ${itemAttrs("calculator")}>
          <rect x="886" y="424" width="54" height="82" rx="7" fill="#334155" stroke="#0f172a" stroke-width="2.5" />
          <rect x="894" y="432" width="38" height="18" rx="3" fill="#a7f3d0" />
          <g fill="#cbd5e1">
            <rect x="894" y="458" width="9" height="8" rx="2" /><rect x="908" y="458" width="9" height="8" rx="2" /><rect x="922" y="458" width="9" height="8" rx="2" />
            <rect x="894" y="472" width="9" height="8" rx="2" /><rect x="908" y="472" width="9" height="8" rx="2" /><rect x="922" y="472" width="9" height="8" rx="2" />
            <rect x="894" y="486" width="9" height="8" rx="2" /><rect x="908" y="486" width="9" height="8" rx="2" /><rect x="922" y="486" width="9" height="8" rx="2" fill="#f97316" />
          </g>
        </g>
      </svg>
    `;
  }

  window.LinguaVelaScene.mount({
    rootId: "classroom-interactive-root",
    badgeId: "classroom-total-badge",
    sceneNameEn: "Classroom",
    sceneNameEs: "Salón de Clases",
    itemNounEn: "item",
    itemNounPluralEn: "items",
    itemNounEs: "objeto escolar",
    itemNounPluralEs: "objetos escolares",
    inSceneEn: "in the classroom",
    inSceneEs: "en el salón de clases",
    listPlaceholderEn: "e.g. Whiteboard, Backpack, Scissors, Stapler, Globe...",
    listPlaceholderEs: "Ej. Whiteboard, Backpack, Scissors, Stapler, Globe...",
    exploreTitleEn: "Explore the Classroom",
    exploreTitleEs: "Explora el Salón de Clases",
    explorePromptEn:
      "Click any school object — such as the whiteboard, globe, backpack, notebook, ruler, scissors, or stapler — to practice everyday classroom English.",
    explorePromptEs:
      "Haz clic en cualquier objeto del salón —como el pizarrón, el globo terráqueo, la mochila, el cuaderno, la regla o la engrapadora— para aprender vocabulario escolar.",
    items: ITEMS,
    buildSvg,
  });
})();
