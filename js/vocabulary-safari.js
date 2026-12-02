/**
 * LinguaVela — Interactive Vocabulary Scene: African Safari (24 Animals)
 * Category under Lessons -> Vocabulary -> Interactive Safari
 * Learners can point to animals in the savanna or list all the animals they spot!
 */

(() => {
  "use strict";

  const ITEMS = [
    {
      id: "lion",
      word: "Lion",
      es: "León",
      ipa: "/ˈlaɪ.ən/",
      icon: "🦁",
      category: { en: "Big Cat", es: "Gran Felino" },
      example: {
        en: "The male lion rested on top of the warm rock watching over the savanna.",
        es: "El león macho descansaba sobre la roca cálida vigilando la sabana.",
      },
    },
    {
      id: "lioness",
      word: "Lioness",
      aliases: ["female lion"],
      es: "Leona",
      ipa: "/ˈlaɪ.ə.nes/",
      icon: "🦁",
      category: { en: "Big Cat", es: "Gran Felino" },
      example: {
        en: "The agile lioness does most of the hunting for the pride.",
        es: "La ágil leona realiza la mayor parte de la caza para la manada.",
      },
    },
    {
      id: "giraffe",
      word: "Giraffe",
      es: "Jirafa",
      ipa: "/dʒɪˈræf/",
      icon: "🦒",
      category: { en: "Herbivore", es: "Herbívoro" },
      example: {
        en: "A tall giraffe stretched its long neck to eat leaves from the acacia tree.",
        es: "Una jirafa alta estiró su largo cuello para comer hojas de la acacia.",
      },
    },
    {
      id: "elephant",
      word: "Elephant",
      alt: "African Elephant",
      es: "Elefante",
      ipa: "/ˈel.ɪ.fənt/",
      icon: "🐘",
      category: { en: "Herbivore", es: "Herbívoro" },
      example: {
        en: "The elephant sprayed cool water over its back using its trunk.",
        es: "El elefante roció agua fresca sobre su lomo usando su trompa.",
      },
    },
    {
      id: "zebra",
      word: "Zebra",
      es: "Cebra",
      ipa: "/ˈziː.brə/",
      icon: "🦓",
      category: { en: "Herbivore", es: "Herbívoro" },
      example: {
        en: "Every zebra has a unique pattern of black and white stripes.",
        es: "Cada cebra tiene un patrón único de rayas blancas y negras.",
      },
    },
    {
      id: "rhinoceros",
      word: "Rhinoceros",
      alt: "Rhino",
      es: "Rinoceronte",
      ipa: "/raɪˈnɒs.ər.əs/",
      icon: "🦏",
      category: { en: "Herbivore", es: "Herbívoro" },
      example: {
        en: "The heavy rhinoceros has thick gray skin and two sharp horns.",
        es: "El pesado rinoceronte tiene piel gris gruesa y dos cuernos.",
      },
    },
    {
      id: "hippopotamus",
      word: "Hippopotamus",
      alt: "Hippo",
      es: "Hipopótamo",
      ipa: "/ˌhɪp.əˈpɒt.ə.məs/",
      icon: "🦛",
      category: { en: "Water Wildlife", es: "Fauna Acuática" },
      example: {
        en: "The hippopotamus stays submerged in the river all afternoon to keep cool.",
        es: "El hipopótamo permanece sumergido en el agua toda la tarde para mantenerse fresco.",
      },
    },
    {
      id: "crocodile",
      word: "Crocodile",
      alt: "Croc",
      aliases: ["nile crocodile", "alligator"],
      es: "Cocodrilo",
      ipa: "/ˈkrɒk.ə.daɪl/",
      icon: "🐊",
      category: { en: "Reptile", es: "Reptil" },
      example: {
        en: "A large green crocodile sunbathed motionless along the muddy riverbank.",
        es: "Un gran cocodrilo verde tomaba el sol inmóvil en la orilla del agua.",
      },
    },
    {
      id: "flamingo",
      word: "Flamingo",
      es: "Flamenco",
      ipa: "/fləˈmɪŋ.ɡoʊ/",
      icon: "🦩",
      category: { en: "Bird", es: "Ave" },
      example: {
        en: "The pink flamingo balanced gracefully on one leg in the shallow lagoon.",
        es: "El flamenco rosado mantenía el equilibrio sobre una pata en la laguna poco profunda.",
      },
    },
    {
      id: "cheetah",
      word: "Cheetah",
      es: "Guepardo / Chita",
      ipa: "/ˈtʃiː.tə/",
      icon: "🐆",
      category: { en: "Big Cat", es: "Gran Felino" },
      example: {
        en: "The cheetah is the fastest land animal on Earth during short sprints.",
        es: "El guepardo es el animal terrestre más veloz del planeta en carreras cortas.",
      },
    },
    {
      id: "leopard",
      word: "Leopard",
      es: "Leopardo",
      ipa: "/ˈlep.ərd/",
      icon: "🐆",
      category: { en: "Big Cat", es: "Gran Felino" },
      example: {
        en: "Look closely at the tree branch to spot the camouflaged leopard resting above.",
        es: "Mira de cerca la rama del árbol para descubrir al leopardo descansando arriba.",
      },
    },
    {
      id: "monkey",
      word: "Monkey",
      alt: "Vervet Monkey",
      aliases: ["baboon", "ape"],
      es: "Mono",
      ipa: "/ˈmʌŋ.ki/",
      icon: "🐒",
      category: { en: "Primate", es: "Primate" },
      example: {
        en: "A playful monkey swung effortlessly from branch to branch.",
        es: "Un mono juguetón se columpiaba con facilidad de rama en rama.",
      },
    },
    {
      id: "ostrich",
      word: "Ostrich",
      es: "Avestruz",
      ipa: "/ˈɒs.trɪtʃ/",
      icon: "🦤",
      category: { en: "Bird", es: "Ave" },
      example: {
        en: "Although an ostrich cannot fly, its powerful legs let it run very fast.",
        es: "Aunque el avestruz no puede volar, sus fuertes patas le permiten correr muy rápido.",
      },
    },
    {
      id: "gazelle",
      word: "Gazelle",
      alt: "Antelope",
      aliases: ["impala", "springbok"],
      es: "Gacela / Antílope",
      ipa: "/ɡəˈzel/",
      icon: "🦌",
      category: { en: "Herbivore", es: "Herbívoro" },
      example: {
        en: "The alert gazelle leaped high over the tall golden grass.",
        es: "La gacela alerta saltó muy alto sobre el pasto dorado.",
      },
    },
    {
      id: "buffalo",
      word: "Buffalo",
      alt: "Cape Buffalo",
      aliases: ["water buffalo"],
      es: "Búfalo Cafre",
      ipa: "/ˈbʌf.ə.loʊ/",
      icon: "🐃",
      category: { en: "Herbivore", es: "Herbívoro" },
      example: {
        en: "Herds of Cape buffalo gather near watering holes at dusk.",
        es: "Las manadas de búfalos se reúnen cerca de los abrevaderos al atardecer.",
      },
    },
    {
      id: "warthog",
      word: "Warthog",
      aliases: ["wild boar", "hog"],
      es: "Jabalí Verrugoso / Facóquero",
      ipa: "/ˈwɔːrt.hɒɡ/",
      icon: "🐗",
      category: { en: "Mammal", es: "Mamífero" },
      example: {
        en: "When a warthog runs, it holds its tufted tail straight up like an antenna.",
        es: "Cuando el facóquero corre, levanta su cola recta como si fuera una antena.",
      },
    },
    {
      id: "meerkat",
      word: "Meerkat",
      es: "Suricata",
      ipa: "/ˈmɪr.kæt/",
      icon: "🦦",
      category: { en: "Small Mammal", es: "Mamífero Pequeño" },
      example: {
        en: "One meerkat stood upright on a mound scanning the sky for predators.",
        es: "Una suricata se paró erguida sobre un montículo vigilando el cielo.",
      },
    },
    {
      id: "hyena",
      word: "Hyena",
      alt: "Spotted Hyena",
      es: "Hiena",
      ipa: "/haɪˈiː.nə/",
      icon: "🐕",
      category: { en: "Carnivore", es: "Carnívoro" },
      example: {
        en: "You can hear the spotted hyena's distinctive call echoing across the plains.",
        es: "Se puede escuchar el característico llamado de la hiena resonando en la llanura.",
      },
    },
    {
      id: "tortoise",
      word: "Tortoise",
      aliases: ["turtle"],
      es: "Tortuga Terrestre",
      ipa: "/ˈtɔːr.təs/",
      icon: "🐢",
      category: { en: "Reptile", es: "Reptil" },
      example: {
        en: "The African tortoise walked slowly through the clover with its domed shell.",
        es: "La tortuga terrestre caminaba despacio entre la hierba con su caparazón abovedado.",
      },
    },
    {
      id: "python",
      word: "Python",
      alt: "Snake",
      aliases: ["rock python", "serpent"],
      es: "Pitón / Serpiente",
      ipa: "/ˈpaɪ.θɑːn/",
      icon: "🐍",
      category: { en: "Reptile", es: "Reptil" },
      example: {
        en: "A patterned rock python coiled quietly on a warm flat stone.",
        es: "Una pitón con manchas descansaba enrollada sobre una piedra tibia.",
      },
    },
    {
      id: "eagle",
      word: "Eagle",
      alt: "Fish Eagle",
      aliases: ["hawk", "african eagle"],
      es: "Águila Africana",
      ipa: "/ˈiː.ɡəl/",
      icon: "🦅",
      category: { en: "Bird", es: "Ave" },
      example: {
        en: "An eagle soared high above the savanna riding warm air currents.",
        es: "Un águila planeaba en lo alto de la sabana aprovechando las corrientes cálidas.",
      },
    },
    {
      id: "vulture",
      word: "Vulture",
      es: "Buitre",
      ipa: "/ˈvʌl.tʃər/",
      icon: "🦅",
      category: { en: "Bird", es: "Ave" },
      example: {
        en: "A broad-winged vulture circled patiently under the bright afternoon sun.",
        es: "Un buitre de alas anchas volaba en círculos bajo el sol brillante de la tarde.",
      },
    },
    {
      id: "hornbill",
      word: "Hornbill",
      aliases: ["toucan", "yellow billed hornbill"],
      es: "Cálao",
      ipa: "/ˈhɔːrn.bɪl/",
      icon: "🦜",
      category: { en: "Bird", es: "Ave" },
      example: {
        en: "The colorful hornbill perched on the top acacia branch showing its curved yellow beak.",
        es: "El colorido cálao se posó en la rama más alta luciendo su pico amarillo curvo.",
      },
    },
    {
      id: "chameleon",
      word: "Chameleon",
      aliases: ["lizard"],
      es: "Camaleón",
      ipa: "/kəˈmiː.li.ən/",
      icon: "🦎",
      category: { en: "Reptile", es: "Reptil" },
      example: {
        en: "The green chameleon curled its spiral tail tightly around a leafy twig.",
        es: "El camaleón verde enrolló su cola en espiral alrededor de una ramita.",
      },
    },
  ];

  function buildSvg(itemAttrs, isEs) {
    return `
      <svg class="kitchen-svg" viewBox="0 0 1000 560" xmlns="http://www.w3.org/2000/svg" role="img"
        aria-label="${isEs ? "Escena interactiva de safari con 24 animales" : "Interactive African safari scene with 24 animals"}">
        <defs>
          <linearGradient id="saf-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fef3c7" />
            <stop offset="55%" stop-color="#fde68a" />
            <stop offset="100%" stop-color="#fed7aa" />
          </linearGradient>
          <linearGradient id="saf-ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#eab308" stop-opacity="0.32" />
            <stop offset="45%" stop-color="#fef08a" stop-opacity="0.55" />
            <stop offset="100%" stop-color="#d97706" stop-opacity="0.38" />
          </linearGradient>
          <linearGradient id="saf-water" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#38bdf8" />
            <stop offset="60%" stop-color="#0ea5e9" />
            <stop offset="100%" stop-color="#0284c7" />
          </linearGradient>
        </defs>

        <!-- Golden Savanna Sky & Warm Sun -->
        <rect x="0" y="0" width="1000" height="236" fill="url(#saf-sky)" />
        <circle cx="596" cy="84" r="46" fill="#fef9c3" opacity="0.85" />
        <circle cx="596" cy="84" r="32" fill="#facc15" opacity="0.7" />

        <!-- Distant Kilimanjaro-style Silhouette Mountains -->
        <polygon points="0,236 128,158 264,236" fill="#fed7aa" />
        <polygon points="220,236 392,142 548,236" fill="#fdba74" opacity="0.75" />
        <polygon points="366,162 392,142 418,162 404,166 382,164" fill="#ffffff" opacity="0.85" />
        <polygon points="510,236 690,166 860,236" fill="#fed7aa" />

        <!-- Savanna Plains Background -->
        <rect x="0" y="230" width="1000" height="330" fill="#f5deb3" />
        <rect x="0" y="230" width="1000" height="330" fill="url(#saf-ground)" />
        <!-- Rolling Savanna Hills -->
        <path d="M 0 242 Q 260 218 520 240 T 1000 234 L 1000 320 L 0 320 Z" fill="#e9c46a" opacity="0.55" />

        <!-- Left Acacia Tree (Background Structure) -->
        <path d="M 142 260 L 148 156 M 145 184 L 96 140 M 146 176 L 204 128" stroke="#78350f" stroke-width="11" stroke-linecap="round" />
        <ellipse cx="152" cy="118" rx="112" ry="26" fill="#15803d" />
        <ellipse cx="94" cy="134" rx="58" ry="16" fill="#16a34a" />
        <ellipse cx="212" cy="126" rx="64" ry="16" fill="#166534" />

        <!-- Right Acacia Tree (With Sturdy Branch for Leopard & Hornbill) -->
        <path d="M 854 274 L 848 148 M 850 186 L 762 182 M 850 166 L 916 138" stroke="#78350f" stroke-width="13" stroke-linecap="round" />
        <ellipse cx="838" cy="112" rx="116" ry="26" fill="#15803d" />
        <ellipse cx="764" cy="128" rx="62" ry="16" fill="#16a34a" />
        <ellipse cx="916" cy="124" rx="62" ry="16" fill="#166534" />

        <!-- Left Sandstone Kopje Rock Outcrop (For Lion & Lioness) -->
        <polygon points="10,368 28,298 128,294 218,358 228,394 10,394" fill="#d97706" opacity="0.45" />
        <polygon points="16,368 34,308 134,306 168,368" fill="#c2813d" stroke="#92400e" stroke-width="2" />
        <polygon points="104,392 122,358 214,362 226,392" fill="#d49553" stroke="#92400e" stroke-width="2" />

        <!-- Central Watering Hole / Lagoon -->
        <ellipse cx="526" cy="414" rx="184" ry="52" fill="#d6b37c" />
        <ellipse cx="526" cy="416" rx="172" ry="44" fill="url(#saf-water)" stroke="#0369a1" stroke-width="2" />
        <path d="M 408 408 Q 446 402 484 408" fill="none" stroke="#bae6fd" stroke-width="2" stroke-linecap="round" />
        <path d="M 564 432 Q 604 426 644 432" fill="none" stroke="#bae6fd" stroke-width="2" stroke-linecap="round" />

        <!-- Small Termite Mound (Left Foreground for Meerkat) & Flat Sun Stone + Green Shrub -->
        <path d="M 142 522 Q 168 482 194 522 Z" fill="#b45309" opacity="0.75" />
        <ellipse cx="504" cy="518" rx="48" ry="16" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5" />
        <ellipse cx="674" cy="518" rx="52" ry="20" fill="#15803d" />
        <ellipse cx="654" cy="512" rx="28" ry="14" fill="#22c55e" />

        <!-- ==================== 24 INTERACTIVE SAFARI ANIMALS ==================== -->

        <!-- 21. EAGLE (Soaring in Sky Left of Sun) -->
        <g ${itemAttrs("eagle")}>
          <rect x="442" y="44" width="114" height="58" fill="transparent" />
          <path d="M 448 78 Q 476 48 500 72 Q 524 48 552 78 Q 524 68 500 84 Q 476 68 448 78 Z" fill="#78350f" stroke="#451a03" stroke-width="2" />
          <circle cx="500" cy="73" r="8" fill="#ffffff" />
          <polygon points="500,79 496,86 504,86" fill="#facc15" />
        </g>

        <!-- 22. VULTURE (Circling High Right of Sun) -->
        <g ${itemAttrs("vulture")}>
          <rect x="646" y="48" width="98" height="54" fill="transparent" />
          <path d="M 652 76 Q 674 52 696 74 Q 718 52 740 76 Q 716 70 696 84 Q 676 70 652 76 Z" fill="#334155" stroke="#0f172a" stroke-width="2" />
          <circle cx="696" cy="76" r="6" fill="#fda4af" />
          <polygon points="696,80 693,86 699,86" fill="#cbd5e1" />
        </g>

        <!-- 23. HORNBILL (Perched on Right Acacia Top Branch) -->
        <g ${itemAttrs("hornbill")}>
          <rect x="892" y="92" width="66" height="58" fill="transparent" />
          <ellipse cx="916" cy="126" rx="14" ry="18" fill="#1e293b" stroke="#0f172a" stroke-width="2" />
          <ellipse cx="914" cy="128" rx="8" ry="12" fill="#f8fafc" />
          <circle cx="920" cy="108" r="8" fill="#1e293b" />
          <path d="M 926 104 Q 952 104 948 120 Q 934 116 925 112 Z" fill="#facc15" stroke="#ca8a04" stroke-width="1.5" />
          <circle cx="921" cy="107" r="2" fill="#ffffff" />
          <rect x="908" y="140" width="8" height="14" rx="2" fill="#1e293b" />
        </g>

        <!-- 12. MONKEY (Swinging from Left Acacia Branch) -->
        <g ${itemAttrs("monkey")}>
          <rect x="96" y="136" width="54" height="76" fill="transparent" />
          <!-- Curled Tail & Reaching Arm -->
          <path d="M 114 186 Q 94 176 102 158 Q 108 150 114 158" fill="none" stroke="#92400e" stroke-width="4" stroke-linecap="round" />
          <line x1="124" y1="168" x2="112" y2="142" stroke="#92400e" stroke-width="5" stroke-linecap="round" />
          <ellipse cx="124" cy="184" rx="12" ry="16" fill="#a16207" stroke="#713f12" stroke-width="2" />
          <ellipse cx="124" cy="186" rx="7" ry="10" fill="#fde68a" />
          <circle cx="126" cy="162" r="11" fill="#a16207" stroke="#713f12" stroke-width="2" />
          <circle cx="115" cy="162" r="4" fill="#fde68a" />
          <circle cx="137" cy="162" r="4" fill="#fde68a" />
          <ellipse cx="126" cy="164" rx="7" ry="6" fill="#fde68a" />
          <circle cx="123" cy="162" r="1.8" fill="#0f172a" />
          <circle cx="129" cy="162" r="1.8" fill="#0f172a" />
        </g>

        <!-- 11. LEOPARD (Lounging on Right Acacia Branch) -->
        <g ${itemAttrs("leopard")}>
          <rect x="752" y="148" width="98" height="66" fill="transparent" />
          <!-- Dangling Spotted Tail -->
          <path d="M 764 174 Q 754 198 764 212" fill="none" stroke="#f59e0b" stroke-width="6" stroke-linecap="round" />
          <ellipse cx="796" cy="172" rx="30" ry="13" fill="#fbbf24" stroke="#b45309" stroke-width="2" />
          <circle cx="828" cy="164" r="12" fill="#fbbf24" stroke="#b45309" stroke-width="2" />
          <circle cx="822" cy="153" r="4" fill="#b45309" />
          <circle cx="834" cy="153" r="4" fill="#b45309" />
          <!-- Rosette Spots -->
          <circle cx="782" cy="170" r="3" fill="#78350f" />
          <circle cx="796" cy="167" r="3" fill="#78350f" />
          <circle cx="808" cy="173" r="3" fill="#78350f" />
          <circle cx="790" cy="176" r="2.5" fill="#78350f" />
          <circle cx="831" cy="163" r="2" fill="#0f172a" />
        </g>

        <!-- 15. CAPE BUFFALO (Upper Mid-Savanna) -->
        <g ${itemAttrs("buffalo")}>
          <ellipse cx="586" cy="212" rx="34" ry="20" fill="#334155" stroke="#0f172a" stroke-width="2" />
          <rect x="560" y="226" width="7" height="22" rx="2" fill="#1e293b" />
          <rect x="574" y="228" width="7" height="20" rx="2" fill="#1e293b" />
          <rect x="600" y="228" width="7" height="20" rx="2" fill="#1e293b" />
          <rect x="612" y="226" width="7" height="22" rx="2" fill="#1e293b" />
          <circle cx="548" cy="206" r="14" fill="#1e293b" />
          <!-- Curved Bossed Horns -->
          <path d="M 548 194 Q 530 186 534 204" fill="none" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round" />
          <path d="M 548 194 Q 566 186 562 204" fill="none" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round" />
          <circle cx="544" cy="206" r="2" fill="#ffffff" />
        </g>

        <!-- 3. GIRAFFE (Tall Spotted Neck Reaching Acacia Canopy) -->
        <g ${itemAttrs("giraffe")}>
          <!-- Long Legs -->
          <line x1="220" y1="264" x2="216" y2="336" stroke="#f59e0b" stroke-width="6" stroke-linecap="round" />
          <line x1="234" y1="264" x2="234" y2="336" stroke="#d97706" stroke-width="6" stroke-linecap="round" />
          <line x1="254" y1="268" x2="254" y2="336" stroke="#f59e0b" stroke-width="6" stroke-linecap="round" />
          <line x1="266" y1="268" x2="270" y2="336" stroke="#d97706" stroke-width="6" stroke-linecap="round" />
          <!-- Body & Long Neck -->
          <ellipse cx="244" cy="256" rx="30" ry="20" fill="#fbbf24" stroke="#b45309" stroke-width="2" />
          <polygon points="218,248 236,252 222,138 210,138" fill="#fbbf24" stroke="#b45309" stroke-width="2" />
          <!-- Head & Ossicones -->
          <ellipse cx="208" cy="134" rx="15" ry="9" fill="#fbbf24" stroke="#b45309" stroke-width="2" />
          <line x1="210" y1="125" x2="208" y2="115" stroke="#78350f" stroke-width="3" />
          <circle cx="208" cy="114" r="3" fill="#78350f" />
          <line x1="216" y1="125" x2="216" y2="115" stroke="#78350f" stroke-width="3" />
          <circle cx="216" cy="114" r="3" fill="#78350f" />
          <!-- Giraffe Patches -->
          <circle cx="220" cy="166" r="4" fill="#b45309" />
          <circle cx="223" cy="192" r="4.5" fill="#b45309" />
          <circle cx="225" cy="220" r="5" fill="#b45309" />
          <circle cx="238" cy="252" r="5.5" fill="#b45309" />
          <circle cx="256" cy="258" r="5" fill="#b45309" />
          <circle cx="203" cy="133" r="2" fill="#0f172a" />
        </g>

        <!-- 1. LION (Standing Proudly on Sandstone Kopje) -->
        <g ${itemAttrs("lion")}>
          <rect x="44" y="274" width="8" height="34" rx="3" fill="#d97706" />
          <rect x="58" y="276" width="8" height="32" rx="3" fill="#b45309" />
          <rect x="92" y="274" width="8" height="34" rx="3" fill="#d97706" />
          <rect x="104" y="276" width="8" height="32" rx="3" fill="#b45309" />
          <path d="M 44 264 Q 24 256 28 242" fill="none" stroke="#d97706" stroke-width="4" stroke-linecap="round" />
          <circle cx="28" cy="240" r="4.5" fill="#78350f" />
          <ellipse cx="78" cy="264" rx="36" ry="20" fill="#f59e0b" stroke="#b45309" stroke-width="2" />
          <!-- Full Lion Mane & Face -->
          <circle cx="112" cy="252" r="24" fill="#92400e" stroke="#451a03" stroke-width="2" />
          <circle cx="116" cy="252" r="14" fill="#fbbf24" />
          <circle cx="112" cy="249" r="2.2" fill="#0f172a" />
          <circle cx="121" cy="249" r="2.2" fill="#0f172a" />
          <polygon points="116,254 113,258 119,258" fill="#78350f" />
        </g>

        <!-- 2. LIONESS (Alert on Lower Kopje Ledge) -->
        <g ${itemAttrs("lioness")}>
          <ellipse cx="158" cy="348" rx="30" ry="14" fill="#eab308" stroke="#a16207" stroke-width="2" />
          <rect x="136" y="354" width="20" height="8" rx="4" fill="#eab308" stroke="#a16207" stroke-width="1.5" />
          <rect x="170" y="354" width="22" height="8" rx="4" fill="#eab308" stroke="#a16207" stroke-width="1.5" />
          <path d="M 128 348 Q 112 344 116 332" fill="none" stroke="#ca8a04" stroke-width="3.5" stroke-linecap="round" />
          <circle cx="188" cy="334" r="13" fill="#eab308" stroke="#a16207" stroke-width="2" />
          <circle cx="180" cy="322" r="5" fill="#ca8a04" />
          <circle cx="195" cy="322" r="5" fill="#ca8a04" />
          <circle cx="191" cy="332" r="2" fill="#0f172a" />
          <polygon points="196,336 192,339 196,341" fill="#78350f" />
        </g>

        <!-- 4. ELEPHANT (Large Gray African Elephant with Tusks & Raised Trunk) -->
        <g ${itemAttrs("elephant")}>
          <rect x="326" y="294" width="16" height="44" rx="5" fill="#64748b" stroke="#475569" stroke-width="2" />
          <rect x="348" y="298" width="15" height="40" rx="5" fill="#475569" />
          <rect x="384" y="294" width="16" height="44" rx="5" fill="#64748b" stroke="#475569" stroke-width="2" />
          <rect x="404" y="298" width="15" height="40" rx="5" fill="#475569" />
          <ellipse cx="372" cy="272" rx="54" ry="38" fill="#94a3b8" stroke="#475569" stroke-width="2.5" />
          <!-- Head, Large Ear, Raised Trunk & Ivory Tusks -->
          <circle cx="424" cy="256" r="26" fill="#94a3b8" stroke="#475569" stroke-width="2.5" />
          <ellipse cx="404" cy="256" rx="18" ry="26" fill="#64748b" stroke="#475569" stroke-width="2" />
          <path d="M 444 260 Q 468 262 464 232 Q 462 218 452 222" fill="none" stroke="#94a3b8" stroke-width="12" stroke-linecap="round" />
          <path d="M 438 272 Q 458 278 462 266" fill="none" stroke="#fefce8" stroke-width="5" stroke-linecap="round" />
          <circle cx="432" cy="250" r="2.8" fill="#0f172a" />
        </g>

        <!-- 5. ZEBRA (Black-and-White Striped Grazing on Savanna) -->
        <g ${itemAttrs("zebra")}>
          <rect x="486" y="292" width="7" height="36" rx="3" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5" />
          <rect x="500" y="292" width="7" height="36" rx="3" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5" />
          <rect x="532" y="292" width="7" height="36" rx="3" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5" />
          <rect x="546" y="292" width="7" height="36" rx="3" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5" />
          <ellipse cx="518" cy="280" rx="36" ry="20" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
          <!-- Neck & Head -->
          <polygon points="540,272 554,280 568,248 552,242" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
          <ellipse cx="566" cy="248" rx="14" ry="9" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
          <ellipse cx="576" cy="250" rx="5" ry="6" fill="#1e293b" />
          <!-- Bold Zebra Stripes -->
          <path d="M 494 264 L 492 296 M 506 261 L 506 299 M 518 260 L 518 300 M 530 262 L 530 298 M 542 265 L 544 292 M 548 254 L 560 262 M 553 245 L 564 252"
            stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
          <circle cx="565" cy="246" r="2" fill="#0f172a" />
        </g>

        <!-- 14. GAZELLE / ANTELOPE (Graceful Tan Horned Gazelle) -->
        <g ${itemAttrs("gazelle")}>
          <line x1="634" y1="286" x2="630" y2="328" stroke="#b45309" stroke-width="4" stroke-linecap="round" />
          <line x1="646" y1="286" x2="646" y2="328" stroke="#92400e" stroke-width="4" stroke-linecap="round" />
          <line x1="670" y1="286" x2="672" y2="328" stroke="#b45309" stroke-width="4" stroke-linecap="round" />
          <line x1="680" y1="286" x2="686" y2="328" stroke="#92400e" stroke-width="4" stroke-linecap="round" />
          <ellipse cx="656" cy="278" rx="28" ry="15" fill="#d97706" stroke="#92400e" stroke-width="2" />
          <line x1="632" y1="282" x2="680" y2="282" stroke="#78350f" stroke-width="3.5" />
          <ellipse cx="656" cy="288" rx="20" ry="5" fill="#fef3c7" />
          <line x1="676" y1="272" x2="688" y2="246" stroke="#d97706" stroke-width="9" stroke-linecap="round" />
          <ellipse cx="692" cy="244" rx="11" ry="7" fill="#d97706" stroke="#92400e" stroke-width="1.8" />
          <!-- Curved Ringed Horns -->
          <path d="M 688 238 Q 678 216 668 220" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round" />
          <path d="M 692 238 Q 684 216 675 218" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round" />
          <circle cx="695" cy="243" r="1.8" fill="#0f172a" />
        </g>

        <!-- 6. RHINOCEROS (Armored Gray Rhino with Double Horns) -->
        <g ${itemAttrs("rhinoceros")}>
          <rect x="752" y="294" width="15" height="34" rx="4" fill="#64748b" stroke="#334155" stroke-width="2" />
          <rect x="774" y="296" width="14" height="32" rx="4" fill="#475569" />
          <rect x="810" y="294" width="15" height="34" rx="4" fill="#64748b" stroke="#334155" stroke-width="2" />
          <rect x="828" y="296" width="14" height="32" rx="4" fill="#475569" />
          <ellipse cx="796" cy="280" rx="48" ry="28" fill="#94a3b8" stroke="#475569" stroke-width="2.5" />
          <ellipse cx="744" cy="284" rx="24" ry="18" fill="#94a3b8" stroke="#475569" stroke-width="2.5" />
          <!-- Rhino Horns -->
          <path d="M 722 278 Q 710 264 718 250 Q 724 268 730 276 Z" fill="#e2e8f0" stroke="#475569" stroke-width="1.8" />
          <path d="M 732 276 Q 726 266 731 258 Q 736 268 739 275 Z" fill="#e2e8f0" stroke="#475569" stroke-width="1.5" />
          <circle cx="740" cy="280" r="2.5" fill="#0f172a" />
        </g>

        <!-- 13. OSTRICH (Tall Black-and-White Bird on Far Right) -->
        <g ${itemAttrs("ostrich")}>
          <line x1="912" y1="292" x2="908" y2="352" stroke="#fda4af" stroke-width="4.5" stroke-linecap="round" />
          <line x1="928" y1="292" x2="934" y2="352" stroke="#fb7185" stroke-width="4.5" stroke-linecap="round" />
          <ellipse cx="922" cy="280" rx="28" ry="20" fill="#1e293b" stroke="#0f172a" stroke-width="2" />
          <path d="M 938 272 Q 954 274 952 286 Q 938 290 932 282 Z" fill="#ffffff" />
          <line x1="902" y1="270" x2="898" y2="220" stroke="#fda4af" stroke-width="7" stroke-linecap="round" />
          <circle cx="896" cy="216" r="9" fill="#fda4af" stroke="#e11d48" stroke-width="1.2" />
          <polygon points="888,216 878,219 888,221" fill="#facc15" />
          <circle cx="894" cy="215" r="2" fill="#0f172a" />
        </g>

        <!-- 9. FLAMINGO (Pink Bird Standing on One Leg in Shallow Water) -->
        <g ${itemAttrs("flamingo")}>
          <rect x="378" y="346" width="54" height="102" fill="transparent" />
          <line x1="406" y1="398" x2="406" y2="444" stroke="#fb7185" stroke-width="3.2" />
          <path d="M 406 416 L 420 422 L 404 426" fill="none" stroke="#f43f5e" stroke-width="3" stroke-linejoin="round" />
          <ellipse cx="406" cy="390" rx="20" ry="12" fill="#fb7185" stroke="#e11d48" stroke-width="2" />
          <path d="M 392 386 Q 380 370 390 354 Q 398 346 404 354" fill="none" stroke="#fb7185" stroke-width="6" stroke-linecap="round" />
          <circle cx="404" cy="354" r="6" fill="#fda4af" />
          <polygon points="409,353 416,358 408,359" fill="#1e293b" />
        </g>

        <!-- 7. HIPPOPOTAMUS (Submerged in Turquoise Watering Hole) -->
        <g ${itemAttrs("hippopotamus")}>
          <ellipse cx="508" cy="408" rx="44" ry="20" fill="#7e6b8f" stroke="#4c3d59" stroke-width="2.5" />
          <ellipse cx="548" cy="404" rx="22" ry="16" fill="#8b769e" stroke="#4c3d59" stroke-width="2.5" />
          <ellipse cx="560" cy="408" rx="14" ry="11" fill="#a38eb5" stroke="#4c3d59" stroke-width="2" />
          <circle cx="538" cy="388" r="5" fill="#7e6b8f" stroke="#4c3d59" stroke-width="1.8" />
          <circle cx="550" cy="388" r="5" fill="#7e6b8f" stroke="#4c3d59" stroke-width="1.8" />
          <circle cx="546" cy="398" r="2.3" fill="#0f172a" />
          <circle cx="562" cy="405" r="2.2" fill="#4c3d59" />
          <circle cx="568" cy="405" r="2.2" fill="#4c3d59" />
          <!-- Water Ripple Line -->
          <path d="M 458 422 Q 514 430 576 420" fill="none" stroke="#bae6fd" stroke-width="3" stroke-linecap="round" />
        </g>

        <!-- 8. CROCODILE (Basking Along Right Edge of Watering Hole) -->
        <g ${itemAttrs("crocodile")}>
          <path d="M 594 438 Q 644 422 692 436 L 728 446 L 690 452 Q 642 456 594 446 Z" fill="#15803d" stroke="#14532d" stroke-width="2.2" />
          <!-- Snout & White Teeth -->
          <path d="M 562 440 L 598 434 L 598 448 L 562 446 Z" fill="#16a34a" stroke="#14532d" stroke-width="2" />
          <path d="M 566 443 L 570 446 L 574 443 L 578 446 L 582 443 L 586 446" fill="none" stroke="#ffffff" stroke-width="1.8" />
          <!-- Back Scute Ridges -->
          <polygon points="618,430 624,423 630,430" fill="#14532d" />
          <polygon points="638,429 644,422 650,429" fill="#14532d" />
          <polygon points="658,430 664,423 670,430" fill="#14532d" />
          <circle cx="592" cy="436" r="3.5" fill="#facc15" />
          <circle cx="592" cy="436" r="1.5" fill="#0f172a" />
        </g>

        <!-- 19. TORTOISE (Domed Shell Walking in Lower-Left Foreground) -->
        <g ${itemAttrs("tortoise")}>
          <rect x="48" y="498" width="10" height="14" rx="4" fill="#65a30d" />
          <rect x="84" y="498" width="10" height="14" rx="4" fill="#65a30d" />
          <path d="M 38 502 A 34 28 0 0 1 106 502 Z" fill="#a16207" stroke="#451a03" stroke-width="2.5" />
          <polygon points="60,486 72,478 84,486 80,498 64,498" fill="#ca8a04" stroke="#451a03" stroke-width="1.5" />
          <ellipse cx="112" cy="494" rx="10" ry="7" fill="#65a30d" stroke="#365314" stroke-width="1.8" />
          <circle cx="115" cy="492" r="1.8" fill="#0f172a" />
        </g>

        <!-- 17. MEERKAT (Standing Upright Sentry on Termite Mound) -->
        <g ${itemAttrs("meerkat")}>
          <rect x="148" y="424" width="40" height="82" fill="transparent" />
          <path d="M 162 488 Q 146 496 144 504" fill="none" stroke="#b45309" stroke-width="4" stroke-linecap="round" />
          <rect x="158" y="448" width="20" height="44" rx="10" fill="#eab308" stroke="#92400e" stroke-width="2" />
          <ellipse cx="168" cy="470" rx="6" ry="14" fill="#fef3c7" />
          <circle cx="168" cy="440" r="11" fill="#eab308" stroke="#92400e" stroke-width="2" />
          <!-- Signature Dark Eye Patches -->
          <circle cx="164" cy="439" r="3.5" fill="#451a03" />
          <circle cx="172" cy="439" r="3.5" fill="#451a03" />
          <circle cx="164" cy="439" r="1.3" fill="#ffffff" />
          <circle cx="172" cy="439" r="1.3" fill="#ffffff" />
          <polygon points="168,443 166,446 170,446" fill="#0f172a" />
        </g>

        <!-- 10. CHEETAH (Spotted Sprinter with Tear-Marks in Lower-Left Savanna) -->
        <g ${itemAttrs("cheetah")}>
          <line x1="246" y1="486" x2="232" y2="518" stroke="#f59e0b" stroke-width="5" stroke-linecap="round" />
          <line x1="262" y1="486" x2="256" y2="518" stroke="#d97706" stroke-width="5" stroke-linecap="round" />
          <line x1="306" y1="486" x2="314" y2="518" stroke="#f59e0b" stroke-width="5" stroke-linecap="round" />
          <line x1="318" y1="486" x2="332" y2="518" stroke="#d97706" stroke-width="5" stroke-linecap="round" />
          <path d="M 242 476 Q 214 482 212 468" fill="none" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round" />
          <ellipse cx="282" cy="478" rx="40" ry="14" fill="#fbbf24" stroke="#b45309" stroke-width="2" />
          <circle cx="326" cy="464" r="12" fill="#fbbf24" stroke="#b45309" stroke-width="2" />
          <!-- Black Cheetah Spots & Tear Line -->
          <circle cx="264" cy="475" r="2.5" fill="#0f172a" />
          <circle cx="278" cy="473" r="2.5" fill="#0f172a" />
          <circle cx="292" cy="478" r="2.5" fill="#0f172a" />
          <circle cx="304" cy="474" r="2.5" fill="#0f172a" />
          <circle cx="284" cy="482" r="2.2" fill="#0f172a" />
          <line x1="330" y1="463" x2="333" y2="471" stroke="#0f172a" stroke-width="2" />
          <circle cx="330" cy="462" r="2" fill="#0f172a" />
        </g>

        <!-- 20. PYTHON / SNAKE (Coiled on Sun-Baked Stone) -->
        <g ${itemAttrs("python")}>
          <rect x="466" y="484" width="76" height="44" fill="transparent" />
          <ellipse cx="504" cy="512" rx="28" ry="9" fill="#65a30d" stroke="#365314" stroke-width="2" />
          <ellipse cx="504" cy="504" rx="20" ry="7" fill="#84cc16" stroke="#365314" stroke-width="2" />
          <ellipse cx="506" cy="495" rx="11" ry="6" fill="#65a30d" stroke="#365314" stroke-width="2" />
          <line x1="517" y1="495" x2="525" y2="493" stroke="#ef4444" stroke-width="2" />
          <circle cx="511" cy="494" r="1.8" fill="#0f172a" />
        </g>

        <!-- 24. CHAMELEON (Bright Lime Chameleon with Spiral Tail on Shrub) -->
        <g ${itemAttrs("chameleon")}>
          <rect x="640" y="484" width="68" height="44" fill="transparent" />
          <!-- Spiral Tail -->
          <path d="M 656 506 C 642 506 642 520 652 520 C 658 520 658 512 652 512" fill="none" stroke="#4ade80" stroke-width="4.5" stroke-linecap="round" />
          <path d="M 656 508 Q 674 488 694 504 Z" fill="#22c55e" stroke="#15803d" stroke-width="2" />
          <polygon points="690,496 704,502 694,510" fill="#4ade80" stroke="#15803d" stroke-width="1.8" />
          <circle cx="696" cy="502" r="3.5" fill="#fef08a" stroke="#15803d" stroke-width="1.2" />
          <circle cx="697" cy="502" r="1.5" fill="#0f172a" />
        </g>

        <!-- 16. WARTHOG (Brown Tusked Warthog with Upright Antenna Tail) -->
        <g ${itemAttrs("warthog")}>
          <!-- Upright Tufted Tail -->
          <line x1="762" y1="464" x2="758" y2="436" stroke="#78350f" stroke-width="3.5" stroke-linecap="round" />
          <circle cx="758" cy="434" r="4" fill="#451a03" />
          <rect x="772" y="482" width="7" height="20" rx="2" fill="#78350f" />
          <rect x="784" y="484" width="7" height="18" rx="2" fill="#5c280a" />
          <rect x="808" y="482" width="7" height="20" rx="2" fill="#78350f" />
          <rect x="818" y="484" width="7" height="18" rx="2" fill="#5c280a" />
          <ellipse cx="796" cy="472" rx="30" ry="18" fill="#92400e" stroke="#451a03" stroke-width="2" />
          <ellipse cx="826" cy="472" rx="15" ry="13" fill="#92400e" stroke="#451a03" stroke-width="2" />
          <!-- Curved Ivory Tusks -->
          <path d="M 836 474 Q 848 468 842 458" fill="none" stroke="#fefce8" stroke-width="4" stroke-linecap="round" />
          <circle cx="828" cy="468" r="2.2" fill="#0f172a" />
        </g>

        <!-- 18. HYENA (Sloping-Backed Spotted Hyena on Lower Far-Right) -->
        <g ${itemAttrs("hyena")}>
          <line x1="892" y1="458" x2="888" y2="492" stroke="#a16207" stroke-width="5" stroke-linecap="round" />
          <line x1="904" y1="460" x2="904" y2="492" stroke="#854d0e" stroke-width="5" stroke-linecap="round" />
          <line x1="938" y1="464" x2="940" y2="492" stroke="#a16207" stroke-width="5" stroke-linecap="round" />
          <line x1="948" y1="466" x2="954" y2="492" stroke="#854d0e" stroke-width="5" stroke-linecap="round" />
          <!-- Characteristic Sloping Back -->
          <polygon points="884,444 952,456 950,472 886,466" fill="#ca8a04" stroke="#713f12" stroke-width="2" />
          <circle cx="882" cy="438" r="13" fill="#ca8a04" stroke="#713f12" stroke-width="2" />
          <circle cx="876" cy="426" r="5.5" fill="#713f12" />
          <circle cx="889" cy="426" r="5.5" fill="#713f12" />
          <ellipse cx="870" cy="442" rx="7" ry="5" fill="#451a03" />
          <!-- Spots -->
          <circle cx="906" cy="454" r="2.8" fill="#451a03" />
          <circle cx="920" cy="458" r="2.8" fill="#451a03" />
          <circle cx="934" cy="460" r="2.8" fill="#451a03" />
          <circle cx="878" cy="437" r="2" fill="#0f172a" />
        </g>
      </svg>
    `;
  }

  window.LinguaVelaScene.mount({
    rootId: "safari-interactive-root",
    badgeId: "safari-total-badge",
    sceneNameEn: "Safari",
    sceneNameEs: "Safari",
    itemNounEn: "animal",
    itemNounPluralEn: "animals",
    itemNounEs: "animal",
    itemNounPluralEs: "animales",
    inSceneEn: "on the safari",
    inSceneEs: "en el safari",
    listPlaceholderEn: "e.g. Lion, Giraffe, Elephant, Zebra, Hippo...",
    listPlaceholderEs: "Ej. Lion, Giraffe, Elephant, Zebra, Hippo...",
    exploreTitleEn: "Explore the African Safari",
    exploreTitleEs: "Explora el Safari Africano",
    explorePromptEn:
      "Point to any animal in the savanna to learn its English name and pronunciation, play Point & Find, or switch to List Mode to write down every animal you spot!",
    explorePromptEs:
      "Señala cualquier animal en la sabana para aprender su nombre en inglés y pronunciación, juega al reto de señalar, o cambia a Modo Lista para escribir todos los animales que veas.",
    items: ITEMS,
    buildSvg,
  });
})();
