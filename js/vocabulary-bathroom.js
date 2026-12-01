/**
 * LinguaVela — Interactive Vocabulary Scene: Bathroom (26 Objects)
 * Category under Lessons -> Vocabulary -> Interactive Bathroom
 */

(() => {
  "use strict";

  const ITEMS = [
    {
      id: "showerhead",
      word: "Showerhead",
      es: "Regadera / Ducha",
      ipa: "/ˈʃaʊ.ər.hed/",
      icon: "🚿",
      category: { en: "Fixture", es: "Estructura" },
      example: {
        en: "Adjust the showerhead angle before stepping into the shower.",
        es: "Ajusta el ángulo de la regadera antes de entrar a bañarte.",
      },
    },
    {
      id: "shower-curtain",
      word: "Shower Curtain",
      es: "Cortina de Baño",
      ipa: "/ˈʃaʊ.ər ˈkɜːr.tən/",
      icon: "🪟",
      category: { en: "Textiles", es: "Textiles" },
      example: {
        en: "Keep the shower curtain inside the tub so water doesn't splash out.",
        es: "Mantén la cortina de baño dentro de la tina para que no salpique el agua.",
      },
    },
    {
      id: "bathtub",
      word: "Bathtub",
      alt: "Tub",
      es: "Bañera / Tina",
      ipa: "/ˈbæθ.tʌb/",
      icon: "🛁",
      category: { en: "Fixture", es: "Estructura" },
      example: {
        en: "Fill the bathtub with warm water and bubbles after a long day.",
        es: "Llena la bañera con agua tibia y espuma después de un día largo.",
      },
    },
    {
      id: "rubber-duck",
      word: "Rubber Duck",
      es: "Patito de Hule",
      ipa: "/ˈrʌb.ər dʌk/",
      icon: "🦆",
      category: { en: "Bath", es: "Baño" },
      example: {
        en: "A cheerful yellow rubber duck sits on the edge of the bathtub.",
        es: "Un alegre patito de hule amarillo descansa en el borde de la bañera.",
      },
    },
    {
      id: "shampoo",
      word: "Shampoo",
      es: "Champú",
      ipa: "/ʃæmˈpuː/",
      icon: "🧴",
      category: { en: "Toiletries", es: "Artículos de Aseo" },
      example: {
        en: "We are almost out of shampoo; let's buy a new bottle.",
        es: "Casi nos quedamos sin champú; compremos una botella nueva.",
      },
    },
    {
      id: "sponge",
      word: "Bath Sponge",
      alt: "Loofah",
      es: "Esponja de Baño",
      ipa: "/bæθ spʌndʒ/",
      icon: "🧽",
      category: { en: "Toiletries", es: "Artículos de Aseo" },
      example: {
        en: "Rinse the bath sponge well and hang it up to dry.",
        es: "Enjuaga bien la esponja de baño y cuélgala para que se seque.",
      },
    },
    {
      id: "bath-mat",
      word: "Bath Mat",
      es: "Tapete de Baño",
      ipa: "/bæθ mæt/",
      icon: "🧶",
      category: { en: "Textiles", es: "Textiles" },
      example: {
        en: "Step onto the soft bath mat so you don't slip on the tile.",
        es: "Pisa el tapete de baño suave para no resbalarte en el azulejo.",
      },
    },
    {
      id: "toilet",
      word: "Toilet",
      es: "Inodoro / Retrete",
      ipa: "/ˈtɔɪ.lət/",
      icon: "🚽",
      category: { en: "Fixture", es: "Estructura" },
      example: {
        en: "Remember to close the lid and flush the toilet.",
        es: "Recuerda cerrar la tapa y jalar la palanca del inodoro.",
      },
    },
    {
      id: "toilet-paper",
      word: "Toilet Paper",
      es: "Papel Higiénico",
      ipa: "/ˈtɔɪ.lət ˈpeɪ.pər/",
      icon: "🧻",
      category: { en: "Essentials", es: "Esenciales" },
      example: {
        en: "Please put a fresh roll of toilet paper on the holder.",
        es: "Por favor coloca un rollo nuevo de papel higiénico en el soporte.",
      },
    },
    {
      id: "plunger",
      word: "Plunger",
      es: "Destapacaños",
      ipa: "/ˈplʌn.dʒər/",
      icon: "🪠",
      category: { en: "Cleaning", es: "Limpieza" },
      example: {
        en: "Keep a plunger tucked neatly beside the toilet just in case.",
        es: "Guarda un destapacaños junto al inodoro por si acaso.",
      },
    },
    {
      id: "trash-bin",
      word: "Waste Basket",
      alt: "Trash Bin",
      es: "Cesto de Basura",
      ipa: "/weɪst ˈbæs.kɪt/",
      icon: "🗑️",
      category: { en: "Storage", es: "Organización" },
      example: {
        en: "Throw used cotton swabs into the small waste basket.",
        es: "Tira los hisopos usados en el pequeño cesto de basura.",
      },
    },
    {
      id: "vanity-light",
      word: "Vanity Light",
      es: "Luz de Espejo",
      ipa: "/ˈvæn.ə.ti laɪt/",
      icon: "💡",
      category: { en: "Lighting", es: "Iluminación" },
      example: {
        en: "The bright vanity light makes it easy to shave or apply makeup.",
        es: "La luz del espejo facilita afeitarse o maquillarse.",
      },
    },
    {
      id: "mirror",
      word: "Mirror",
      es: "Espejo",
      ipa: "/ˈmɪr.ər/",
      icon: "🪞",
      category: { en: "Fixture", es: "Estructura" },
      example: {
        en: "The bathroom mirror fogged up after my hot shower.",
        es: "El espejo del baño se empañó después de mi ducha caliente.",
      },
    },
    {
      id: "vanity",
      word: "Vanity",
      alt: "Bathroom Cabinet",
      es: "Mueble de Lavabo",
      ipa: "/ˈvæn.ə.ti/",
      icon: "🗄️",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "Extra towels and soap bars are stored inside the vanity.",
        es: "Las toallas extra y los jabones se guardan dentro del mueble de lavabo.",
      },
    },
    {
      id: "sink",
      word: "Sink",
      alt: "Washbasin",
      es: "Lavabo",
      ipa: "/sɪŋk/",
      icon: "🫧",
      category: { en: "Fixture", es: "Estructura" },
      example: {
        en: "Wash your face with cool water at the sink every morning.",
        es: "Lávate la cara con agua fresca en el lavabo cada mañana.",
      },
    },
    {
      id: "faucet",
      word: "Faucet",
      alt: "Tap",
      es: "Grifo / Llave",
      ipa: "/ˈfɔː.sɪt/",
      icon: "🚰",
      category: { en: "Fixture", es: "Estructura" },
      example: {
        en: "Turn off the faucet while brushing your teeth to save water.",
        es: "Cierra el grifo mientras te cepillas los dientes para ahorrar agua.",
      },
    },
    {
      id: "soap-dispenser",
      word: "Soap Dispenser",
      es: "Dispensador de Jabón",
      ipa: "/soʊp dɪˈspen.sər/",
      icon: "🧼",
      category: { en: "Toiletries", es: "Artículos de Aseo" },
      example: {
        en: "Press the soap dispenser to wash your hands thoroughly.",
        es: "Presiona el dispensador de jabón para lavarte bien las manos.",
      },
    },
    {
      id: "toothbrush",
      word: "Toothbrush",
      es: "Cepillo de Dientes",
      ipa: "/ˈtuːθ.brʌʃ/",
      icon: "🪥",
      category: { en: "Hygiene", es: "Higiene" },
      example: {
        en: "Dentists recommend replacing your toothbrush every three months.",
        es: "Los dentistas recomiendan cambiar tu cepillo de dientes cada tres meses.",
      },
    },
    {
      id: "toothpaste",
      word: "Toothpaste",
      es: "Pasta Dental",
      ipa: "/ˈtuːθ.peɪst/",
      icon: "😁",
      category: { en: "Hygiene", es: "Higiene" },
      example: {
        en: "Squeeze a pea-sized amount of toothpaste onto your brush.",
        es: "Pon una pequeña cantidad de pasta dental sobre tu cepillo.",
      },
    },
    {
      id: "comb",
      word: "Comb",
      alt: "Hairbrush",
      es: "Peine / Cepillo",
      ipa: "/koʊm/",
      icon: "🪮",
      category: { en: "Grooming", es: "Cuidado Personal" },
      example: {
        en: "Use a wide-tooth comb to detangle wet hair gently.",
        es: "Usa un peine de dientes anchos para desenredar el cabello húmedo.",
      },
    },
    {
      id: "hair-dryer",
      word: "Hair Dryer",
      alt: "Blow Dryer",
      es: "Secadora de Cabello",
      ipa: "/her ˈdraɪ.ər/",
      icon: "💨",
      category: { en: "Appliance", es: "Electrodoméstico" },
      example: {
        en: "She used the hair dryer for five minutes before leaving.",
        es: "Usó la secadora de cabello durante cinco minutos antes de salir.",
      },
    },
    {
      id: "scale",
      word: "Bathroom Scale",
      es: "Báscula de Baño",
      ipa: "/ˈbæθ.ruːm skeɪl/",
      icon: "⚖️",
      category: { en: "Health", es: "Salud" },
      example: {
        en: "He stepped onto the digital bathroom scale in the morning.",
        es: "Se subió a la báscula digital de baño por la mañana.",
      },
    },
    {
      id: "towel-rack",
      word: "Towel Rack",
      alt: "Towel Bar",
      es: "Toallero",
      ipa: "/ˈtaʊ.əl ræk/",
      icon: "➖",
      category: { en: "Fixture", es: "Estructura" },
      example: {
        en: "Hang your wet towel flat on the towel rack so it dries fast.",
        es: "Cuelga tu toalla húmeda extendida en el toallero para que se seque rápido.",
      },
    },
    {
      id: "bath-towel",
      word: "Bath Towel",
      es: "Toalla de Baño",
      ipa: "/bæθ ˈtaʊ.əl/",
      icon: "🧖",
      category: { en: "Textiles", es: "Textiles" },
      example: {
        en: "There is a clean fluffy bath towel waiting for you on the rack.",
        es: "Hay una toalla de baño limpia y esponjosa esperándote en el toallero.",
      },
    },
    {
      id: "medicine-cabinet",
      word: "Medicine Cabinet",
      es: "Botiquín",
      ipa: "/ˈmed.ɪ.sən ˈkæb.ɪ.nət/",
      icon: "🩹",
      category: { en: "Storage", es: "Organización" },
      example: {
        en: "Bandages and pain relievers are kept in the medicine cabinet.",
        es: "Las curitas y los analgésicos se guardan en el botiquín.",
      },
    },
    {
      id: "laundry-basket",
      word: "Laundry Basket",
      alt: "Hamper",
      es: "Cesto de Ropa Sucia",
      ipa: "/ˈlɔːn.dri ˈbæs.kɪt/",
      icon: "🧺",
      category: { en: "Storage", es: "Organización" },
      example: {
        en: "Drop your dirty gym clothes into the laundry basket.",
        es: "Deja tu ropa sucia del gimnasio en el cesto de ropa sucia.",
      },
    },
  ];

  function buildSvg(itemAttrs, isEs) {
    return `
      <svg class="kitchen-svg" viewBox="0 0 1000 540" xmlns="http://www.w3.org/2000/svg" role="img"
        aria-label="${isEs ? "Baño interactivo con 26 objetos" : "Interactive bathroom with 26 objects"}">
        <defs>
          <pattern id="br-tile" width="36" height="36" patternUnits="userSpaceOnUse">
            <rect width="36" height="36" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1" />
          </pattern>
          <linearGradient id="br-mirror" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#e0f2fe" />
            <stop offset="50%" stop-color="#ffffff" />
            <stop offset="100%" stop-color="#bae6fd" />
          </linearGradient>
        </defs>

        <!-- Tiled Wall & Floor -->
        <rect x="0" y="0" width="1000" height="430" fill="url(#br-tile)" />
        <rect x="0" y="430" width="1000" height="110" fill="#cbd5e1" />
        <line x1="0" y1="430" x2="1000" y2="430" stroke="#64748b" stroke-width="3" />
        <line x1="0" y1="485" x2="1000" y2="485" stroke="#94a3b8" stroke-width="1.5" />

        <!-- Shower Curtain Rod -->
        <line x1="16" y1="74" x2="318" y2="74" stroke="#64748b" stroke-width="5" stroke-linecap="round" />

        <!-- 1. SHOWERHEAD -->
        <g ${itemAttrs("showerhead")}>
          <rect x="20" y="92" width="76" height="72" fill="transparent" />
          <path d="M 20 116 L 54 116 L 70 132" fill="none" stroke="#64748b" stroke-width="6" stroke-linecap="round" />
          <ellipse cx="74" cy="136" rx="14" ry="7" transform="rotate(42 74 136)" fill="#94a3b8" stroke="#475569" stroke-width="2" />
          <line x1="78" y1="146" x2="86" y2="160" stroke="#38bdf8" stroke-width="2" stroke-dasharray="3 3" />
          <line x1="68" y1="150" x2="74" y2="164" stroke="#38bdf8" stroke-width="2" stroke-dasharray="3 3" />
        </g>

        <!-- Tub Shelf (decorative) -->
        <rect x="112" y="216" width="96" height="8" rx="3" fill="#94a3b8" />

        <!-- 2. SHAMPOO -->
        <g ${itemAttrs("shampoo")}>
          <rect x="122" y="168" width="28" height="48" rx="6" fill="#0ea5e9" stroke="#0369a1" stroke-width="2" />
          <rect x="130" y="158" width="12" height="10" rx="2" fill="#e2e8f0" stroke="#475569" stroke-width="1.5" />
          <rect x="126" y="182" width="20" height="18" rx="2" fill="#ffffff" opacity="0.85" />
        </g>

        <!-- 3. BATH SPONGE -->
        <g ${itemAttrs("sponge")}>
          <ellipse cx="182" cy="198" rx="20" ry="16" fill="#fde047" stroke="#ca8a04" stroke-width="2" />
          <circle cx="174" cy="194" r="2.5" fill="#ca8a04" opacity="0.6" />
          <circle cx="188" cy="192" r="2.5" fill="#ca8a04" opacity="0.6" />
          <circle cx="182" cy="204" r="2.5" fill="#ca8a04" opacity="0.6" />
        </g>

        <!-- 4. SHOWER CURTAIN (pulled to right side of tub) -->
        <g ${itemAttrs("shower-curtain")}>
          <path d="M 234 76 L 310 76 L 316 322 L 244 322 Q 230 200 234 76 Z" fill="#5eead4" stroke="#0f766e" stroke-width="2" />
          <line x1="258" y1="76" x2="262" y2="320" stroke="#14b8a6" stroke-width="2" />
          <line x1="284" y1="76" x2="288" y2="320" stroke="#14b8a6" stroke-width="2" />
        </g>

        <!-- 5. BATHTUB -->
        <g ${itemAttrs("bathtub")}>
          <path d="M 24 322 L 306 322 L 292 426 Q 290 434 278 434 L 52 434 Q 40 434 38 426 Z" fill="#ffffff" stroke="#64748b" stroke-width="3" />
          <rect x="18" y="314" width="294" height="12" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="2" />
          <!-- Tub faucet spout -->
          <path d="M 24 294 L 52 294 L 52 306" fill="none" stroke="#64748b" stroke-width="6" stroke-linecap="round" />
        </g>

        <!-- 6. RUBBER DUCK -->
        <g ${itemAttrs("rubber-duck")}>
          <ellipse cx="144" cy="306" rx="16" ry="10" fill="#facc15" stroke="#ca8a04" stroke-width="1.5" />
          <circle cx="154" cy="294" r="9" fill="#facc15" stroke="#ca8a04" stroke-width="1.5" />
          <polygon points="162,293 170,296 162,299" fill="#f97316" />
          <circle cx="156" cy="292" r="1.5" fill="#1e293b" />
        </g>

        <!-- 7. BATH MAT -->
        <g ${itemAttrs("bath-mat")}>
          <rect x="54" y="456" width="210" height="44" rx="10" fill="#0d9488" stroke="#115e59" stroke-width="2" />
          <rect x="66" y="466" width="186" height="24" rx="5" fill="none" stroke="#99f6e4" stroke-width="2" stroke-dasharray="8 6" />
        </g>

        <!-- 8. TOILET PAPER -->
        <g ${itemAttrs("toilet-paper")}>
          <rect x="326" y="264" width="44" height="50" fill="transparent" />
          <rect x="334" y="274" width="28" height="26" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="2" />
          <path d="M 334 288 L 334 314 L 352 314 L 352 300" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5" />
          <circle cx="362" cy="287" r="4" fill="#cbd5e1" />
        </g>

        <!-- 9. TOILET -->
        <g ${itemAttrs("toilet")}>
          <!-- Tank -->
          <rect x="382" y="246" width="76" height="84" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="2.5" />
          <rect x="378" y="240" width="84" height="10" rx="4" fill="#f8fafc" stroke="#64748b" stroke-width="2" />
          <rect x="388" y="260" width="14" height="5" rx="2" fill="#94a3b8" />
          <!-- Bowl -->
          <path d="M 380 330 L 462 330 L 452 378 L 390 378 Z" fill="#ffffff" stroke="#64748b" stroke-width="2.5" />
          <rect x="378" y="324" width="86" height="9" rx="4" fill="#e2e8f0" stroke="#64748b" stroke-width="2" />
          <!-- Base -->
          <path d="M 400 378 L 442 378 L 448 432 L 394 432 Z" fill="#f8fafc" stroke="#64748b" stroke-width="2.5" />
        </g>

        <!-- 10. PLUNGER -->
        <g ${itemAttrs("plunger")}>
          <rect x="336" y="346" width="38" height="88" fill="transparent" />
          <line x1="355" y1="352" x2="355" y2="412" stroke="#a47148" stroke-width="5" stroke-linecap="round" />
          <path d="M 340 432 Q 340 408 355 408 Q 370 408 370 432 Z" fill="#dc2626" stroke="#991b1b" stroke-width="2" />
        </g>

        <!-- 11. WASTE BASKET -->
        <g ${itemAttrs("trash-bin")}>
          <path d="M 476 376 L 520 376 L 514 432 L 482 432 Z" fill="#94a3b8" stroke="#475569" stroke-width="2" />
          <line x1="488" y1="384" x2="490" y2="424" stroke="#64748b" stroke-width="2" />
          <line x1="508" y1="384" x2="506" y2="424" stroke="#64748b" stroke-width="2" />
        </g>

        <!-- 12. VANITY LIGHT -->
        <g ${itemAttrs("vanity-light")}>
          <rect x="572" y="42" width="166" height="36" fill="transparent" />
          <rect x="582" y="52" width="146" height="8" rx="4" fill="#475569" />
          <circle cx="606" cy="64" r="10" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5" />
          <circle cx="655" cy="64" r="10" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5" />
          <circle cx="704" cy="64" r="10" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5" />
        </g>

        <!-- 13. MIRROR -->
        <g ${itemAttrs("mirror")}>
          <rect x="568" y="88" width="174" height="148" rx="14" fill="url(#br-mirror)" stroke="#64748b" stroke-width="5" />
          <line x1="596" y1="112" x2="626" y2="142" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.8" />
          <line x1="612" y1="108" x2="632" y2="128" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.7" />
        </g>

        <!-- 14. VANITY (Cabinet under sink) -->
        <g ${itemAttrs("vanity")}>
          <rect x="536" y="302" width="244" height="130" rx="5" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5" />
          <rect x="530" y="294" width="256" height="14" rx="4" fill="#f8fafc" stroke="#64748b" stroke-width="2" />
          <rect x="548" y="318" width="104" height="102" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5" />
          <rect x="664" y="318" width="104" height="102" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5" />
          <circle cx="640" cy="368" r="4" fill="#475569" />
          <circle cx="676" cy="368" r="4" fill="#475569" />
        </g>

        <!-- 15. SINK -->
        <g ${itemAttrs("sink")}>
          <ellipse cx="655" cy="296" rx="56" ry="12" fill="#e0f2fe" stroke="#64748b" stroke-width="2.5" />
          <circle cx="655" cy="296" r="5" fill="#94a3b8" />
        </g>

        <!-- 16. FAUCET -->
        <g ${itemAttrs("faucet")}>
          <rect x="636" y="250" width="38" height="44" fill="transparent" />
          <path d="M 655 292 L 655 266 C 655 256 668 256 668 268" fill="none" stroke="#64748b" stroke-width="6" stroke-linecap="round" />
          <rect x="647" y="284" width="16" height="8" rx="2" fill="#475569" />
        </g>

        <!-- 17. SOAP DISPENSER -->
        <g ${itemAttrs("soap-dispenser")}>
          <rect x="548" y="264" width="22" height="30" rx="5" fill="#ec4899" stroke="#be185d" stroke-width="1.8" />
          <line x1="559" y1="264" x2="559" y2="254" stroke="#475569" stroke-width="3" />
          <line x1="559" y1="254" x2="569" y2="256" stroke="#475569" stroke-width="3" stroke-linecap="round" />
        </g>

        <!-- 18. TOOTHBRUSH (in cup) -->
        <g ${itemAttrs("toothbrush")}>
          <rect x="580" y="250" width="24" height="44" fill="transparent" />
          <line x1="590" y1="274" x2="585" y2="254" stroke="#22c55e" stroke-width="4" stroke-linecap="round" />
          <rect x="581" y="252" width="7" height="6" rx="1" fill="#ffffff" />
          <rect x="582" y="272" width="20" height="22" rx="3" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5" />
        </g>

        <!-- 19. TOOTHPASTE -->
        <g ${itemAttrs("toothpaste")}>
          <rect x="714" y="276" width="34" height="18" fill="transparent" />
          <polygon points="716,292 742,292 746,282 718,284" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.5" />
          <rect x="744" y="284" width="6" height="6" rx="1" fill="#ffffff" stroke="#64748b" stroke-width="1" />
        </g>

        <!-- 20. COMB -->
        <g ${itemAttrs("comb")}>
          <rect x="752" y="272" width="30" height="22" fill="transparent" />
          <rect x="754" y="282" width="26" height="6" rx="2" fill="#8b5cf6" />
          <line x1="757" y1="288" x2="757" y2="294" stroke="#8b5cf6" stroke-width="2" />
          <line x1="762" y1="288" x2="762" y2="294" stroke="#8b5cf6" stroke-width="2" />
          <line x1="767" y1="288" x2="767" y2="294" stroke="#8b5cf6" stroke-width="2" />
          <line x1="772" y1="288" x2="772" y2="294" stroke="#8b5cf6" stroke-width="2" />
          <line x1="777" y1="288" x2="777" y2="294" stroke="#8b5cf6" stroke-width="2" />
        </g>

        <!-- 21. HAIR DRYER (mounted on side of vanity) -->
        <g ${itemAttrs("hair-dryer")}>
          <rect x="778" y="316" width="44" height="44" fill="transparent" />
          <rect x="784" y="322" width="30" height="16" rx="7" fill="#334155" stroke="#0f172a" stroke-width="1.8" />
          <rect x="794" y="336" width="10" height="22" rx="3" fill="#475569" stroke="#0f172a" stroke-width="1.5" />
          <rect x="814" y="325" width="6" height="10" rx="1" fill="#64748b" />
        </g>

        <!-- 22. BATHROOM SCALE -->
        <g ${itemAttrs("scale")}>
          <rect x="606" y="458" width="96" height="52" rx="10" fill="#f8fafc" stroke="#475569" stroke-width="2.5" />
          <rect x="634" y="466" width="40" height="16" rx="3" fill="#1e293b" />
          <text x="654" y="478" text-anchor="middle" fill="#4ade80" font-family="monospace" font-size="10">00.0</text>
        </g>

        <!-- 23. MEDICINE CABINET -->
        <g ${itemAttrs("medicine-cabinet")}>
          <rect x="822" y="62" width="144" height="114" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="2.5" />
          <rect x="886" y="96" width="16" height="46" rx="3" fill="#ef4444" />
          <rect x="871" y="111" width="46" height="16" rx="3" fill="#ef4444" />
        </g>

        <!-- 24. TOWEL RACK -->
        <g ${itemAttrs("towel-rack")}>
          <rect x="816" y="212" width="156" height="22" fill="transparent" />
          <line x1="824" y1="222" x2="964" y2="222" stroke="#475569" stroke-width="6" stroke-linecap="round" />
          <circle cx="824" cy="222" r="6" fill="#64748b" />
          <circle cx="964" cy="222" r="6" fill="#64748b" />
        </g>

        <!-- 25. BATH TOWEL -->
        <g ${itemAttrs("bath-towel")}>
          <rect x="846" y="222" width="96" height="108" rx="6" fill="#fb7185" stroke="#be123c" stroke-width="2" />
          <line x1="850" y1="304" x2="938" y2="304" stroke="#ffe4e6" stroke-width="5" />
          <line x1="850" y1="316" x2="938" y2="316" stroke="#ffe4e6" stroke-width="3" />
        </g>

        <!-- 26. LAUNDRY BASKET -->
        <g ${itemAttrs("laundry-basket")}>
          <path d="M 852 362 L 956 362 L 944 452 L 864 452 Z" fill="#d99b66" stroke="#8d5524" stroke-width="2.5" />
          <ellipse cx="904" cy="362" rx="52" ry="9" fill="#f3d5b5" stroke="#8d5524" stroke-width="2" />
          <line x1="864" y1="390" x2="948" y2="390" stroke="#a47148" stroke-width="2" />
          <line x1="868" y1="418" x2="944" y2="418" stroke="#a47148" stroke-width="2" />
        </g>
      </svg>
    `;
  }

  window.LinguaVelaScene.mount({
    rootId: "bathroom-interactive-root",
    badgeId: "bathroom-total-badge",
    sceneNameEn: "Bathroom",
    sceneNameEs: "Baño",
    exploreTitleEn: "Explore the Bathroom",
    exploreTitleEs: "Explora el Baño",
    explorePromptEn:
      "Click any object in the bathroom — such as the bathtub, mirror, toothbrush, or hair dryer — to learn its English word, pronunciation, and example sentence.",
    explorePromptEs:
      "Haz clic en cualquier objeto del baño —como la bañera, el espejo, el cepillo de dientes o la secadora— para ver su palabra en inglés, pronunciación y ejemplo.",
    items: ITEMS,
    buildSvg,
  });
})();
