/**
 * LinguaVela — Interactive Vocabulary Scene: Workshop & Tools (24 Items)
 * Category under Lessons -> Vocabulary -> Workshop & Tools
 * Garage pegboard & workbench scene packed with everyday DIY tools and safety gear.
 */

(() => {
  "use strict";

  const ITEMS = [
    {
      id: "hammer",
      word: "Hammer",
      alt: "Claw Hammer",
      aliases: ["claw hammer"],
      es: "Martillo",
      ipa: "/ˈhæm.ər/",
      icon: "🔨",
      category: { en: "Hand Tools", es: "Herramientas Manuales" },
      example: {
        en: "Use the claw side of the hammer to pull out the bent nail.",
        es: "Usa la uña del martillo para sacar el clavo doblado.",
      },
    },
    {
      id: "screwdriver",
      word: "Screwdriver",
      es: "Desarmador / Destornillador",
      ipa: "/ˈskruːˌdraɪ.vər/",
      icon: "🪛",
      category: { en: "Hand Tools", es: "Herramientas Manuales" },
      example: {
        en: "You need a Phillips screwdriver to tighten the loose cabinet hinge.",
        es: "Necesitas un destornillador de cruz para apretar la bisagra floja.",
      },
    },
    {
      id: "wrench",
      word: "Wrench",
      alt: "Spanner (UK)",
      aliases: ["spanner", "open-end wrench"],
      es: "Llave Española / Llave Inglesa",
      ipa: "/rentʃ/",
      icon: "🔧",
      category: { en: "Hand Tools", es: "Herramientas Manuales" },
      example: {
        en: "Hand me the adjustable wrench so I can tighten this pipe fitting.",
        es: "Pásame la llave ajustable para apretar esta conexión de tubería.",
      },
    },
    {
      id: "pliers",
      word: "Pliers",
      aliases: ["pair of pliers"],
      es: "Pinzas / Alicates",
      ipa: "/ˈplaɪ.ərz/",
      icon: "🗜️",
      category: { en: "Hand Tools", es: "Herramientas Manuales" },
      example: {
        en: "Grip the copper wire tightly with the pliers before twisting it.",
        es: "Sujeta bien el cable de cobre con las pinzas antes de torcerlo.",
      },
    },
    {
      id: "hand-saw",
      word: "Hand Saw",
      aliases: ["saw", "wood saw"],
      es: "Serrucho / Sierra de Mano",
      ipa: "/hænd sɔː/",
      icon: "🪚",
      category: { en: "Cutting Tools", es: "Herramientas de Corte" },
      example: {
        en: "He measured the wooden plank twice before cutting it with a hand saw.",
        es: "Él midió la tabla de madera dos veces antes de cortarla con el serrucho.",
      },
    },
    {
      id: "utility-knife",
      word: "Utility Knife",
      alt: "Box Cutter",
      aliases: ["box cutter", "cutter"],
      es: "Cúter / Navaja Multiusos",
      ipa: "/juːˈtɪl.ə.ti naɪf/",
      icon: "🔪",
      category: { en: "Cutting Tools", es: "Herramientas de Corte" },
      example: {
        en: "Always retract the sharp blade of the utility knife when you finish opening boxes.",
        es: "Guarda siempre la navaja del cúter cuando termines de abrir cajas.",
      },
    },
    {
      id: "tape-measure",
      word: "Tape Measure",
      alt: "Measuring Tape",
      aliases: ["measuring tape"],
      es: "Cinta Métrica / Flexómetro",
      ipa: "/teɪp ˈmeʒ.ər/",
      icon: "📏",
      category: { en: "Measuring", es: "Medición" },
      example: {
        en: "Check the width of the doorway with a tape measure before buying a sofa.",
        es: "Mide el ancho de la puerta con una cinta métrica antes de comprar un sofá.",
      },
    },
    {
      id: "spirit-level",
      word: "Level",
      alt: "Spirit Level",
      aliases: ["bubble level", "spirit level"],
      es: "Nivel de Burbuja",
      ipa: "/ˈlev.əl/",
      icon: "📐",
      category: { en: "Measuring", es: "Medición" },
      example: {
        en: "Center the green bubble in the level to make sure the shelf hangs straight.",
        es: "Centra la burbuja verde en el nivel para asegurarte de que la repisa quede recta.",
      },
    },
    {
      id: "power-drill",
      word: "Power Drill",
      alt: "Cordless Drill",
      aliases: ["drill", "electric drill"],
      es: "Taladro Eléctrico / Inalámbrico",
      ipa: "/ˈpaʊ.ər drɪl/",
      icon: "🔋",
      category: { en: "Power Tools", es: "Herramientas Eléctricas" },
      example: {
        en: "Charge the battery of the cordless power drill before assembling the bookcase.",
        es: "Carga la batería del taladro inalámbrico antes de armar el librero.",
      },
    },
    {
      id: "clamp",
      word: "Clamp",
      alt: "C-Clamp / Bench Vise",
      aliases: ["c-clamp", "vise", "vice"],
      es: "Prensa / Sargento",
      ipa: "/klæmp/",
      icon: "🗜️",
      category: { en: "Hand Tools", es: "Herramientas Manuales" },
      example: {
        en: "Use a sturdy clamp to hold the glued wood pieces firmly together overnight.",
        es: "Usa una prensa resistente para sujetar las piezas de madera pegadas.",
      },
    },
    {
      id: "workbench",
      word: "Workbench",
      aliases: ["work table", "bench"],
      es: "Banco de Trabajo",
      ipa: "/ˈwɜːrk.bentʃ/",
      icon: "🪵",
      category: { en: "Workshop", es: "Taller" },
      example: {
        en: "Clear the sawdust off the wooden workbench after sanding.",
        es: "Limpia el aserrín del banco de trabajo de madera después de lijar.",
      },
    },
    {
      id: "toolbox",
      word: "Toolbox",
      alt: "Tool Chest",
      aliases: ["tool box", "tool chest"],
      es: "Caja de Herramientas",
      ipa: "/ˈtuːl.bɒks/",
      icon: "🧰",
      category: { en: "Workshop", es: "Taller" },
      example: {
        en: "Put every wrench and screwdriver back in the red toolbox when you're done.",
        es: "Guarda cada llave y destornillador en la caja de herramientas roja al terminar.",
      },
    },
    {
      id: "ladder",
      word: "Ladder",
      alt: "Stepladder",
      aliases: ["stepladder", "step ladder"],
      es: "Escalera",
      ipa: "/ˈlæd.ər/",
      icon: "🪜",
      category: { en: "Workshop", es: "Taller" },
      example: {
        en: "Ask someone to steady the ladder while you change the high light bulb.",
        es: "Pide a alguien que sostenga la escalera mientras cambias el foco alto.",
      },
    },
    {
      id: "nails",
      word: "Nails",
      aliases: ["nail"],
      es: "Clavos",
      ipa: "/neɪlz/",
      icon: "📌",
      category: { en: "Hardware", es: "Ferretería" },
      example: {
        en: "We need a handful of small finishing nails to hang the picture frames.",
        es: "Necesitamos unos cuantos clavos pequeños para colgar los cuadros.",
      },
    },
    {
      id: "screws",
      word: "Screws",
      aliases: ["screw"],
      es: "Tornillos",
      ipa: "/skruːz/",
      icon: "🔩",
      category: { en: "Hardware", es: "Ferretería" },
      example: {
        en: "Screws hold heavy shelves to the wall much more securely than nails.",
        es: "Los tornillos sujetan repisas pesadas a la pared con más firmeza que los clavos.",
      },
    },
    {
      id: "bolt-nut",
      word: "Bolt & Nut",
      aliases: ["bolt", "nut", "hex nut"],
      es: "Perno y Tuerca",
      ipa: "/boʊlt ənd nʌt/",
      icon: "🔩",
      category: { en: "Hardware", es: "Ferretería" },
      example: {
        en: "Thread the hex nut onto the steel bolt and tighten it with a wrench.",
        es: "Enrosca la tuerca hexagonal en el perno de acero y apriétala con una llave.",
      },
    },
    {
      id: "paint-roller",
      word: "Paint Roller",
      aliases: ["roller"],
      es: "Rodillo de Pintura",
      ipa: "/peɪnt ˈroʊ.lər/",
      icon: "🖌️",
      category: { en: "Painting", es: "Pintura" },
      example: {
        en: "A wide paint roller covers a large living room wall in half the time.",
        es: "Un rodillo ancho cubre una pared grande de la sala en la mitad del tiempo.",
      },
    },
    {
      id: "paintbrush",
      word: "Paintbrush",
      alt: "Paint Brush",
      aliases: ["brush"],
      es: "Brocha",
      ipa: "/ˈpeɪnt.brʌʃ/",
      icon: "🖌️",
      category: { en: "Painting", es: "Pintura" },
      example: {
        en: "Use an angled paintbrush for clean edges around window frames.",
        es: "Usa una brocha angular para bordes limpios alrededor de los marcos.",
      },
    },
    {
      id: "paint-can",
      word: "Paint Can",
      alt: "Bucket of Paint",
      aliases: ["paint", "paint bucket"],
      es: "Bote / Lata de Pintura",
      ipa: "/peɪnt kæn/",
      icon: "🪣",
      category: { en: "Painting", es: "Pintura" },
      example: {
        en: "Stir the paint can thoroughly before pouring paint into the tray.",
        es: "Revuelve bien la lata de pintura antes de vaciarla en la charola.",
      },
    },
    {
      id: "duct-tape",
      word: "Duct Tape",
      alt: "Adhesive Tape",
      aliases: ["tape", "silver tape"],
      es: "Cinta Gris / Cinta Americana",
      ipa: "/dʌkt teɪp/",
      icon: "🩹",
      category: { en: "Supplies", es: "Insumos" },
      example: {
        en: "A roll of strong silver duct tape is handy for quick temporary repairs.",
        es: "Un rollo de cinta gris resistente es muy útil para reparaciones temporales.",
      },
    },
    {
      id: "sandpaper",
      word: "Sandpaper",
      es: "Papel de Lija",
      ipa: "/ˈsændˌpeɪ.pər/",
      icon: "📄",
      category: { en: "Supplies", es: "Insumos" },
      example: {
        en: "Smooth the rough wooden edges with fine-grit sandpaper before varnishing.",
        es: "Suaviza los bordes ásperos de la madera con lija fina antes de barnizar.",
      },
    },
    {
      id: "safety-goggles",
      word: "Safety Goggles",
      alt: "Protective Glasses",
      aliases: ["goggles", "safety glasses"],
      es: "Gafas de Seguridad",
      ipa: "/ˈseɪf.ti ˈɡɒɡ.əlz/",
      icon: "🥽",
      category: { en: "Safety Gear", es: "Equipo de Seguridad" },
      example: {
        en: "Always wear safety goggles to protect your eyes from flying wood chips.",
        es: "Usa siempre gafas de seguridad para proteger tus ojos de las astillas.",
      },
    },
    {
      id: "work-gloves",
      word: "Work Gloves",
      aliases: ["gloves"],
      es: "Guantes de Trabajo",
      ipa: "/wɜːrk ɡlʌvz/",
      icon: "🧤",
      category: { en: "Safety Gear", es: "Equipo de Seguridad" },
      example: {
        en: "Heavy leather work gloves prevent splinters and blisters.",
        es: "Los guantes de trabajo de piel evitan astillas y ampollas.",
      },
    },
    {
      id: "hard-hat",
      word: "Hard Hat",
      alt: "Safety Helmet",
      aliases: ["helmet", "construction helmet"],
      es: "Casco de Seguridad",
      ipa: "/hɑːrd hæt/",
      icon: "⛑️",
      category: { en: "Safety Gear", es: "Equipo de Seguridad" },
      example: {
        en: "Everyone entering the construction site must wear a yellow hard hat.",
        es: "Todos los que entren a la obra deben usar un casco de seguridad amarillo.",
      },
    },
  ];

  function buildSvg(itemAttrs, isEs) {
    return `
      <svg class="kitchen-svg" viewBox="0 0 1000 560" xmlns="http://www.w3.org/2000/svg" role="img"
        aria-label="${isEs ? "Taller y herramientas interactivo con 24 elementos" : "Interactive workshop and tools scene with 24 items"}">
        <defs>
          <linearGradient id="wrk-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#e2e8f0" />
            <stop offset="100%" stop-color="#cbd5e1" />
          </linearGradient>
          <linearGradient id="wrk-peg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#475569" />
            <stop offset="100%" stop-color="#334155" />
          </linearGradient>
        </defs>

        <!-- Garage Wall & Concrete Floor -->
        <rect x="0" y="0" width="1000" height="390" fill="url(#wrk-wall)" />
        <rect x="0" y="390" width="1000" height="170" fill="#94a3b8" />

        <!-- Wall Pegboard (Decorative) -->
        <rect x="40" y="28" width="746" height="248" rx="12" fill="url(#wrk-peg)" stroke="#1e293b" stroke-width="4" />
        <!-- Subtle peg holes -->
        <g fill="#1e293b" opacity="0.45">
          <circle cx="80" cy="60" r="3" /><circle cx="140" cy="60" r="3" /><circle cx="200" cy="60" r="3" /><circle cx="260" cy="60" r="3" />
          <circle cx="320" cy="60" r="3" /><circle cx="380" cy="60" r="3" /><circle cx="440" cy="60" r="3" /><circle cx="500" cy="60" r="3" />
          <circle cx="560" cy="60" r="3" /><circle cx="620" cy="60" r="3" /><circle cx="680" cy="60" r="3" /><circle cx="740" cy="60" r="3" />
        </g>

        <!-- ==================== PEGBOARD TOOLS ==================== -->
        <!-- 1. HAMMER -->
        <g ${itemAttrs("hammer")}>
          <rect x="96" y="88" width="16" height="120" rx="5" fill="#d97706" stroke="#78350f" stroke-width="2" />
          <path d="M 68 62 L 136 62 Q 146 72 132 88 L 116 88 L 116 82 L 90 82 L 90 88 L 68 88 Z" fill="#cbd5e1" stroke="#334155" stroke-width="2.5" />
        </g>

        <!-- 2. SCREWDRIVER -->
        <g ${itemAttrs("screwdriver")}>
          <rect x="172" y="64" width="22" height="54" rx="8" fill="#ef4444" stroke="#991b1b" stroke-width="2.5" />
          <rect x="179" y="118" width="8" height="86" fill="#cbd5e1" stroke="#475569" stroke-width="2" />
          <polygon points="177,204 189,204 186,216 180,216" fill="#94a3b8" />
        </g>

        <!-- 3. WRENCH (Spanner) -->
        <g ${itemAttrs("wrench")}>
          <rect x="242" y="86" width="18" height="106" rx="6" fill="#e2e8f0" stroke="#475569" stroke-width="2.5" />
          <path d="M 232 62 A 22 22 0 1 0 270 62 L 260 76 L 242 76 Z" fill="#e2e8f0" stroke="#475569" stroke-width="2.5" />
          <circle cx="251" cy="200" r="16" fill="#e2e8f0" stroke="#475569" stroke-width="2.5" />
          <circle cx="251" cy="200" r="7" fill="#334155" />
        </g>

        <!-- 4. PLIERS -->
        <g ${itemAttrs("pliers")}>
          <path d="M 326 116 Q 312 164 316 212" fill="none" stroke="#2563eb" stroke-width="11" stroke-linecap="round" />
          <path d="M 342 116 Q 356 164 352 212" fill="none" stroke="#2563eb" stroke-width="11" stroke-linecap="round" />
          <polygon points="322,116 334,62 346,116" fill="#cbd5e1" stroke="#475569" stroke-width="2.5" />
          <circle cx="334" cy="112" r="6" fill="#475569" />
        </g>

        <!-- 5. HAND SAW -->
        <g ${itemAttrs("hand-saw")}>
          <path d="M 398 118 L 434 118 L 444 166 L 398 166 Z" fill="#f59e0b" stroke="#92400e" stroke-width="2.5" />
          <rect x="408" y="130" width="18" height="24" rx="4" fill="#334155" />
          <polygon points="434,122 590,136 590,162 440,166" fill="#e2e8f0" stroke="#475569" stroke-width="2.5" />
          <path d="M 446 166 L 454 174 L 462 166 L 470 174 L 478 166 L 486 174 L 494 166 L 502 174 L 510 166 L 518 174 L 526 166 L 534 174 L 542 166 L 550 174 L 558 166 L 566 174 L 574 166"
            fill="none" stroke="#cbd5e1" stroke-width="3" />
        </g>

        <!-- 8. SPIRIT LEVEL (Top Right of Pegboard) -->
        <g ${itemAttrs("spirit-level")}>
          <rect x="406" y="58" width="210" height="32" rx="5" fill="#facc15" stroke="#a16207" stroke-width="2.5" />
          <rect x="492" y="65" width="38" height="18" rx="4" fill="#bbf7d0" stroke="#15803d" stroke-width="2" />
          <circle cx="511" cy="74" r="5" fill="#22c55e" />
        </g>

        <!-- 6. UTILITY KNIFE -->
        <g ${itemAttrs("utility-knife")}>
          <path d="M 650 66 L 732 66 L 748 80 L 732 94 L 650 94 Z" fill="#f97316" stroke="#9a3412" stroke-width="2.5" />
          <polygon points="736,72 762,72 752,88 736,88" fill="#e2e8f0" stroke="#475569" stroke-width="2" />
          <rect x="684" y="74" width="24" height="10" rx="3" fill="#1e293b" />
        </g>

        <!-- 17. PAINT ROLLER -->
        <g ${itemAttrs("paint-roller")}>
          <rect x="640" y="122" width="66" height="24" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5" />
          <path d="M 706 134 H 718 V 162 H 674 V 180" fill="none" stroke="#cbd5e1" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
          <rect x="666" y="178" width="16" height="44" rx="5" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
        </g>

        <!-- 18. PAINTBRUSH -->
        <g ${itemAttrs("paintbrush")}>
          <rect x="734" y="122" width="32" height="34" rx="3" fill="#fde68a" stroke="#b45309" stroke-width="2" />
          <rect x="734" y="154" width="32" height="12" fill="#cbd5e1" stroke="#475569" stroke-width="1.5" />
          <path d="M 740 166 L 760 166 L 756 220 Q 750 228 744 220 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2" />
        </g>

        <!-- 7. TAPE MEASURE (Hanging Bottom Center of Pegboard) -->
        <g ${itemAttrs("tape-measure")}>
          <rect x="466" y="196" width="54" height="52" rx="14" fill="#facc15" stroke="#1e293b" stroke-width="3" />
          <circle cx="493" cy="222" r="12" fill="#1e293b" />
          <rect x="520" y="232" width="44" height="12" rx="2" fill="#fef08a" stroke="#a16207" stroke-width="1.8" />
        </g>

        <!-- 10. CLAMP (C-Clamp on Pegboard) -->
        <g ${itemAttrs("clamp")}>
          <path d="M 604 196 H 578 V 248 H 604" fill="none" stroke="#0284c7" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" />
          <line x1="600" y1="226" x2="600" y2="262" stroke="#cbd5e1" stroke-width="5" />
          <line x1="588" y1="262" x2="612" y2="262" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round" />
        </g>

        <!-- 13. LADDER (Far Right Standing Against Wall) -->
        <g ${itemAttrs("ladder")}>
          <line x1="840" y1="54" x2="808" y2="486" stroke="#f59e0b" stroke-width="10" stroke-linecap="round" />
          <line x1="934" y1="54" x2="966" y2="486" stroke="#f59e0b" stroke-width="10" stroke-linecap="round" />
          <g stroke="#b45309" stroke-width="8" stroke-linecap="round">
            <line x1="836" y1="112" x2="938" y2="112" />
            <line x1="830" y1="176" x2="944" y2="176" />
            <line x1="824" y1="240" x2="950" y2="240" />
            <line x1="818" y1="304" x2="956" y2="304" />
            <line x1="812" y1="368" x2="962" y2="368" />
            <line x1="808" y1="432" x2="966" y2="432" />
          </g>
        </g>

        <!-- ==================== WORKBENCH & FOREGROUND ==================== -->
        <!-- 11. WORKBENCH -->
        <g ${itemAttrs("workbench")}>
          <rect x="34" y="344" width="756" height="32" rx="6" fill="#b45309" stroke="#78350f" stroke-width="3" />
          <rect x="54" y="376" width="22" height="156" fill="#78350f" />
          <rect x="748" y="376" width="22" height="156" fill="#78350f" />
          <rect x="76" y="476" width="672" height="16" fill="#92400e" />
        </g>

        <!-- 9. POWER DRILL (On Workbench Left) -->
        <g ${itemAttrs("power-drill")}>
          <rect x="64" y="294" width="74" height="30" rx="8" fill="#16a34a" stroke="#14532d" stroke-width="2.5" />
          <rect x="138" y="302" width="18" height="14" rx="2" fill="#334155" />
          <line x1="156" y1="309" x2="180" y2="309" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" />
          <path d="M 88 324 L 78 354 L 100 354 L 106 324 Z" fill="#1e293b" />
          <rect x="72" y="346" width="38" height="12" rx="3" fill="#0f172a" />
        </g>

        <!-- 14. NAILS (On Workbench) -->
        <g ${itemAttrs("nails")}>
          <line x1="214" y1="316" x2="214" y2="344" stroke="#64748b" stroke-width="4" />
          <line x1="206" y1="316" x2="222" y2="316" stroke="#334155" stroke-width="4" stroke-linecap="round" />
          <line x1="234" y1="320" x2="234" y2="344" stroke="#64748b" stroke-width="4" />
          <line x1="226" y1="320" x2="242" y2="320" stroke="#334155" stroke-width="4" stroke-linecap="round" />
          <rect x="202" y="310" width="46" height="36" fill="transparent" />
        </g>

        <!-- 15. SCREWS (On Workbench) -->
        <g ${itemAttrs("screws")}>
          <rect x="268" y="320" width="8" height="24" fill="#94a3b8" stroke="#334155" stroke-width="1.5" />
          <ellipse cx="272" cy="318" rx="10" ry="5" fill="#cbd5e1" stroke="#334155" stroke-width="2" />
          <line x1="266" y1="328" x2="278" y2="325" stroke="#334155" stroke-width="2" />
          <line x1="266" y1="335" x2="278" y2="332" stroke="#334155" stroke-width="2" />
          <rect x="292" y="320" width="8" height="24" fill="#94a3b8" stroke="#334155" stroke-width="1.5" />
          <ellipse cx="296" cy="318" rx="10" ry="5" fill="#cbd5e1" stroke="#334155" stroke-width="2" />
        </g>

        <!-- 16. BOLT & NUT (On Workbench) -->
        <g ${itemAttrs("bolt-nut")}>
          <rect x="328" y="312" width="22" height="12" rx="2" fill="#64748b" stroke="#1e293b" stroke-width="2" />
          <rect x="334" y="324" width="10" height="22" fill="#94a3b8" stroke="#1e293b" stroke-width="1.8" />
          <polygon points="366,324 380,324 386,334 380,344 366,344 360,334" fill="#cbd5e1" stroke="#1e293b" stroke-width="2" />
          <circle cx="373" cy="334" r="4" fill="#334155" />
        </g>

        <!-- 20. DUCT TAPE (Roll on Workbench) -->
        <g ${itemAttrs("duct-tape")}>
          <circle cx="436" cy="322" r="24" fill="#94a3b8" stroke="#334155" stroke-width="2.5" />
          <circle cx="436" cy="322" r="10" fill="#cbd5e1" stroke="#475569" stroke-width="2" />
        </g>

        <!-- 21. SANDPAPER (Sheets on Workbench) -->
        <g ${itemAttrs("sandpaper")}>
          <rect x="482" y="314" width="64" height="32" rx="3" fill="#d97706" stroke="#78350f" stroke-width="2" />
          <g fill="#78350f" opacity="0.6">
            <circle cx="494" cy="324" r="2" /><circle cx="512" cy="332" r="2" /><circle cx="530" cy="324" r="2" />
            <circle cx="504" cy="338" r="2" /><circle cx="524" cy="338" r="2" />
          </g>
        </g>

        <!-- 22. SAFETY GOGGLES (On Workbench) -->
        <g ${itemAttrs("safety-goggles")}>
          <path d="M 564 316 H 626 V 338 Q 610 344 598 334 H 592 Q 580 344 564 338 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5" />
          <line x1="564" y1="326" x2="554" y2="326" stroke="#1e293b" stroke-width="4" />
          <line x1="626" y1="326" x2="636" y2="326" stroke="#1e293b" stroke-width="4" />
        </g>

        <!-- 24. HARD HAT (On Workbench Right) -->
        <g ${itemAttrs("hard-hat")}>
          <path d="M 656 340 A 38 34 0 0 1 732 340 Z" fill="#facc15" stroke="#a16207" stroke-width="2.5" />
          <rect x="648" y="336" width="92" height="10" rx="4" fill="#eab308" stroke="#a16207" stroke-width="2" />
        </g>

        <!-- ==================== LOWER SHELF: TOOLBOX, PAINT CAN & GLOVES ==================== -->
        <!-- 12. TOOLBOX (Red Metal Toolbox under Workbench) -->
        <g ${itemAttrs("toolbox")}>
          <rect x="116" y="408" width="166" height="72" rx="8" fill="#dc2626" stroke="#7f1d1d" stroke-width="3" />
          <path d="M 172 408 V 392 H 226 V 408" fill="none" stroke="#1e293b" stroke-width="6" />
          <line x1="116" y1="436" x2="282" y2="436" stroke="#7f1d1d" stroke-width="3" />
          <rect x="190" y="428" width="18" height="14" rx="2" fill="#e2e8f0" stroke="#475569" stroke-width="2" />
        </g>

        <!-- 19. PAINT CAN (Under Workbench Center) -->
        <g ${itemAttrs("paint-can")}>
          <rect x="364" y="406" width="84" height="74" rx="6" fill="#e2e8f0" stroke="#475569" stroke-width="2.5" />
          <ellipse cx="406" cy="406" rx="42" ry="10" fill="#38bdf8" stroke="#0284c7" stroke-width="2.5" />
          <path d="M 380 416 Q 384 446 394 426 Q 402 454 414 420" fill="#38bdf8" />
        </g>

        <!-- 23. WORK GLOVES (Under Workbench Right) -->
        <g ${itemAttrs("work-gloves")}>
          <path d="M 526 436 L 526 476 L 574 476 L 574 442 L 564 428 L 556 442 L 548 424 L 540 442 L 534 428 Z"
            fill="#f59e0b" stroke="#92400e" stroke-width="2.5" />
          <rect x="524" y="466" width="52" height="14" rx="3" fill="#1e293b" />
        </g>
      </svg>
    `;
  }

  window.LinguaVelaScene.mount({
    rootId: "workshop-interactive-root",
    badgeId: "workshop-total-badge",
    sceneNameEn: "Workshop & Tools",
    sceneNameEs: "Taller y Herramientas",
    itemNounEn: "tool",
    itemNounPluralEn: "tools",
    itemNounEs: "herramienta",
    itemNounPluralEs: "herramientas",
    inSceneEn: "in the workshop",
    inSceneEs: "en el taller",
    listPlaceholderEn: "e.g. Hammer, Wrench, Power Drill, Toolbox, Ladder...",
    listPlaceholderEs: "Ej. Hammer, Wrench, Power Drill, Toolbox, Ladder...",
    exploreTitleEn: "Explore the Workshop & Tools",
    exploreTitleEs: "Explora el Taller y Herramientas",
    explorePromptEn:
      "Click any tool or safety item — such as the hammer, wrench, pliers, power drill, tape measure, ladder, or hard hat — to learn practical DIY English.",
    explorePromptEs:
      "Haz clic en cualquier herramienta o equipo de seguridad —como el martillo, la llave, las pinzas, el taladro, la cinta métrica o el casco— para aprender inglés práctico.",
    items: ITEMS,
    buildSvg,
  });
})();
