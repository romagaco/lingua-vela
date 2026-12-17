/**
 * LinguaVela — Interactive Vocabulary Scene: Baby's Room / Nursery (24 Items)
 * Category under Lessons -> Vocabulary -> Baby's Room
 * Cozy pastel nursery filled with essential baby furniture, feeding, care, and toys.
 */

(() => {
  "use strict";

  const ITEMS = [
    {
      id: "crib",
      word: "Crib",
      alt: "Baby Cot",
      aliases: ["cot", "baby bed"],
      es: "Cuna",
      ipa: "/krɪb/",
      icon: "🛏️",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "The baby fell asleep peacefully in her wooden crib.",
        es: "La bebé se quedó dormida tranquilamente en su cuna de madera.",
      },
    },
    {
      id: "crib-mobile",
      word: "Crib Mobile",
      alt: "Baby Mobile",
      aliases: ["mobile"],
      es: "Móvil de Cuna",
      ipa: "/krɪb ˈmoʊ.biːl/",
      icon: "🌙",
      category: { en: "Sleep & Comfort", es: "Sueño y Confort" },
      example: {
        en: "The spinning stars on the crib mobile play a soft lullaby.",
        es: "Las estrellas giratorias del móvil de cuna tocan una canción de cuna suave.",
      },
    },
    {
      id: "baby-blanket",
      word: "Baby Blanket",
      alt: "Swaddle Blanket",
      aliases: ["blanket", "swaddle"],
      es: "Cobija / Mantita de Bebé",
      ipa: "/ˈbeɪ.bi ˈblæŋ.kɪt/",
      icon: "🧶",
      category: { en: "Sleep & Comfort", es: "Sueño y Confort" },
      example: {
        en: "She wrapped the newborn snugly in a soft cotton baby blanket.",
        es: "Ella envolvió al recién nacido cómodamente en una suave cobija de algodón.",
      },
    },
    {
      id: "baby-monitor",
      word: "Baby Monitor",
      aliases: ["monitor", "video monitor"],
      es: "Monitor de Bebé",
      ipa: "/ˈbeɪ.bi ˈmɒn.ɪ.tər/",
      icon: "📹",
      category: { en: "Safety & Care", es: "Seguridad y Cuidado" },
      example: {
        en: "We can hear the baby wake up from the kitchen using the baby monitor.",
        es: "Podemos escuchar cuando el bebé despierta desde la cocina con el monitor de bebé.",
      },
    },
    {
      id: "nightlight",
      word: "Nightlight",
      alt: "Night Light",
      aliases: ["night lamp"],
      es: "Luz Nocturna / Quitamedos",
      ipa: "/ˈnaɪt.laɪt/",
      icon: "💡",
      category: { en: "Sleep & Comfort", es: "Sueño y Confort" },
      example: {
        en: "The warm star-shaped nightlight helps parents see during midnight feedings.",
        es: "La luz nocturna en forma de estrella ayuda a los padres a ver durante las tomas nocturnas.",
      },
    },
    {
      id: "humidifier",
      word: "Humidifier",
      aliases: ["cool mist humidifier"],
      es: "Humidificador",
      ipa: "/hjuːˈmɪd.ɪ.faɪ.ər/",
      icon: "💨",
      category: { en: "Safety & Care", es: "Seguridad y Cuidado" },
      example: {
        en: "Turn on the humidifier at night to keep the nursery air comfortable.",
        es: "Enciende el humidificador por la noche para mantener cómodo el aire del cuarto.",
      },
    },
    {
      id: "changing-table",
      word: "Changing Table",
      alt: "Changing Pad",
      aliases: ["dresser", "changing station"],
      es: "Cambiador",
      ipa: "/ˈtʃeɪn.dʒɪŋ ˈteɪ.bəl/",
      icon: "🧷",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "Always keep one hand on the baby while using the changing table.",
        es: "Mantén siempre una mano sobre el bebé mientras usas el cambiador.",
      },
    },
    {
      id: "diaper",
      word: "Diaper",
      alt: "Nappy (UK)",
      aliases: ["nappy", "diapers"],
      es: "Pañal",
      ipa: "/ˈdaɪ.pər/",
      icon: "🧷",
      category: { en: "Baby Care", es: "Cuidado del Bebé" },
      example: {
        en: "Let's change his diaper before we head out for a walk.",
        es: "Cambiémosle el pañal antes de salir a caminar.",
      },
    },
    {
      id: "wet-wipes",
      word: "Baby Wipes",
      alt: "Wet Wipes",
      aliases: ["wipes"],
      es: "Toallitas Húmedas",
      ipa: "/ˈbeɪ.bi waɪps/",
      icon: "🧻",
      category: { en: "Baby Care", es: "Cuidado del Bebé" },
      example: {
        en: "Keep a fresh pack of gentle baby wipes right next to the changing pad.",
        es: "Ten un paquete nuevo de toallitas húmedas suaves justo al lado del cambiador.",
      },
    },
    {
      id: "diaper-pail",
      word: "Diaper Pail",
      alt: "Diaper Bin",
      aliases: ["diaper trash", "nappy bin"],
      es: "Bote para Pañales",
      ipa: "/ˈdaɪ.pər peɪl/",
      icon: "🗑️",
      category: { en: "Baby Care", es: "Cuidado del Bebé" },
      example: {
        en: "The sealed diaper pail locks away odors inside the nursery.",
        es: "El bote sellado para pañales evita los malos olores dentro del cuarto.",
      },
    },
    {
      id: "rocking-chair",
      word: "Rocking Chair",
      alt: "Nursery Glider",
      aliases: ["glider", "rocker"],
      es: "Mecedora",
      ipa: "/ˈrɒk.ɪŋ tʃer/",
      icon: "🪑",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "Dad sits in the rocking chair every evening to read bedtime stories.",
        es: "Papá se sienta en la mecedora cada noche para leer cuentos antes de dormir.",
      },
    },
    {
      id: "nursing-pillow",
      word: "Nursing Pillow",
      alt: "Feeding Pillow",
      aliases: ["baby pillow", "boppy"],
      es: "Almohada de Lactancia",
      ipa: "/ˈnɜːr.sɪŋ ˈpɪl.oʊ/",
      icon: "🥐",
      category: { en: "Feeding", es: "Alimentación" },
      example: {
        en: "A curved nursing pillow supports your arms while feeding the baby.",
        es: "Una almohada de lactancia curva sostiene tus brazos al alimentar al bebé.",
      },
    },
    {
      id: "baby-bottle",
      word: "Baby Bottle",
      alt: "Feeding Bottle",
      aliases: ["bottle"],
      es: "Biberón / Mamila",
      ipa: "/ˈbeɪ.bi ˈbɒt.əl/",
      icon: "🍼",
      category: { en: "Feeding", es: "Alimentación" },
      example: {
        en: "Check that the milk in the baby bottle is warm, not too hot.",
        es: "Revisa que la leche en el biberón esté tibia, no demasiado caliente.",
      },
    },
    {
      id: "pacifier",
      word: "Pacifier",
      alt: "Dummy (UK) / Binky",
      aliases: ["dummy", "binky", "soother"],
      es: "Chupón / Chupete",
      ipa: "/ˈpæs.ɪ.faɪ.ər/",
      icon: "👶",
      category: { en: "Sleep & Comfort", es: "Sueño y Confort" },
      example: {
        en: "The pacifier helped calm the baby down during the car ride.",
        es: "El chupón ayudó a calmar al bebé durante el viaje en auto.",
      },
    },
    {
      id: "bib",
      word: "Bib",
      alt: "Baby Bib",
      aliases: ["baby bib"],
      es: "Babero",
      ipa: "/bɪb/",
      icon: "👕",
      category: { en: "Feeding", es: "Alimentación" },
      example: {
        en: "Put a clean bib on the baby before serving mashed bananas.",
        es: "Ponle un babero limpio al bebé antes de darle puré de plátano.",
      },
    },
    {
      id: "onesie",
      word: "Onesie",
      alt: "Bodysuit / Romper",
      aliases: ["bodysuit", "romper", "baby clothes"],
      es: "Pañalero / Body de Bebé",
      ipa: "/ˈwʌn.zi/",
      icon: "👶",
      category: { en: "Clothing", es: "Ropa" },
      example: {
        en: "Snap buttons at the bottom of the onesie make diaper changes much easier.",
        es: "Los broches en la parte inferior del pañalero facilitan mucho cambiar el pañal.",
      },
    },
    {
      id: "rattle",
      word: "Rattle",
      alt: "Baby Rattle",
      aliases: ["baby rattle"],
      es: "Sonaja / Sonajero",
      ipa: "/ˈræt.əl/",
      icon: "🪅",
      category: { en: "Toys", es: "Juguetes" },
      example: {
        en: "The baby giggled every time she shook the colorful rattle.",
        es: "La bebé se reía cada vez que agitaba la sonaja de colores.",
      },
    },
    {
      id: "teddy-bear",
      word: "Teddy Bear",
      alt: "Plush Toy",
      aliases: ["teddy", "stuffed animal", "plushie"],
      es: "Osito de Peluche",
      ipa: "/ˈted.i ber/",
      icon: "🧸",
      category: { en: "Toys", es: "Juguetes" },
      example: {
        en: "A cuddly teddy bear sits on the shelf watching over the nursery.",
        es: "Un tierno osito de peluche está sentado en la repisa cuidando el cuarto.",
      },
    },
    {
      id: "building-blocks",
      word: "Building Blocks",
      alt: "ABC Blocks",
      aliases: ["blocks", "wooden blocks", "abc blocks"],
      es: "Cubos / Bloques de Madera",
      ipa: "/ˈbɪl.dɪŋ blɒks/",
      icon: "🧱",
      category: { en: "Toys", es: "Juguetes" },
      example: {
        en: "Toddlers love stacking wooden building blocks and knocking them down.",
        es: "A los niños pequeños les encanta apilar cubos de madera y derribarlos.",
      },
    },
    {
      id: "play-mat",
      word: "Play Mat",
      alt: "Activity Gym",
      aliases: ["activity mat", "baby gym", "rug"],
      es: "Tapete de Juegos / Gimnasio de Bebé",
      ipa: "/pleɪ mæt/",
      icon: "🌈",
      category: { en: "Toys", es: "Juguetes" },
      example: {
        en: "Tummy time on the padded play mat helps strengthen the baby's neck.",
        es: "El tiempo boca abajo en el tapete acolchado ayuda a fortalecer el cuello del bebé.",
      },
    },
    {
      id: "stroller",
      word: "Stroller",
      alt: "Pram (UK) / Buggy",
      aliases: ["pram", "buggy", "pushchair"],
      es: "Carriola / Cochecito",
      ipa: "/ˈstroʊ.lər/",
      icon: "🚼",
      category: { en: "Out & About", es: "Paseo" },
      example: {
        en: "We folded the lightweight stroller and placed it in the trunk of the car.",
        es: "Doblamos la carriola ligera y la guardamos en la cajuela del auto.",
      },
    },
    {
      id: "high-chair",
      word: "High Chair",
      aliases: ["baby chair", "feeding chair"],
      es: "Periquera / Silla Alta",
      ipa: "/haɪ tʃer/",
      icon: "🪑",
      category: { en: "Feeding", es: "Alimentación" },
      example: {
        en: "Buckle the safety strap once the baby is seated in the high chair.",
        es: "Abrocha el cinturón de seguridad cuando el bebé esté sentado en la silla alta.",
      },
    },
    {
      id: "diaper-bag",
      word: "Diaper Bag",
      alt: "Changing Bag",
      aliases: ["baby bag"],
      es: "Pañalera",
      ipa: "/ˈdaɪ.pər bæɡ/",
      icon: "👜",
      category: { en: "Out & About", es: "Paseo" },
      example: {
        en: "Pack extra diapers, wipes, and a spare onesie inside the diaper bag.",
        es: "Empaca pañales extra, toallitas y un pañalero de repuesto en la pañalera.",
      },
    },
    {
      id: "storybook",
      word: "Picture Book",
      alt: "Board Book",
      aliases: ["storybook", "baby book", "book"],
      es: "Cuento Ilustrado / Libro de Cartón",
      ipa: "/ˈpɪk.tʃər bʊk/",
      icon: "📖",
      category: { en: "Toys", es: "Juguetes" },
      example: {
        en: "Reading a short picture book every night builds early language skills.",
        es: "Leer un cuento ilustrado corto cada noche desarrolla el lenguaje temprano.",
      },
    },
  ];

  function buildSvg(itemAttrs, isEs) {
    return `
      <svg class="kitchen-svg" viewBox="0 0 1000 560" xmlns="http://www.w3.org/2000/svg" role="img"
        aria-label="${isEs ? "Cuarto de bebé interactivo con 24 objetos" : "Interactive baby's room nursery with 24 items"}">
        <defs>
          <linearGradient id="baby-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fef9c3" />
            <stop offset="100%" stop-color="#fef3c7" />
          </linearGradient>
          <linearGradient id="baby-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fde68a" />
            <stop offset="100%" stop-color="#f5d08a" />
          </linearGradient>
          <linearGradient id="baby-wood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f8fafc" />
            <stop offset="100%" stop-color="#e2e8f0" />
          </linearGradient>
        </defs>

        <!-- Nursery Wall & Wainscoting -->
        <rect x="0" y="0" width="1000" height="392" fill="url(#baby-wall)" />
        <!-- Soft Pastel Polka Dots on Wall -->
        <g fill="#f9a8d4" opacity="0.28">
          <circle cx="80" cy="70" r="7" /><circle cx="210" cy="48" r="6" /><circle cx="380" cy="76" r="7" />
          <circle cx="560" cy="52" r="6" /><circle cx="740" cy="72" r="7" /><circle cx="910" cy="58" r="6" />
        </g>
        <rect x="0" y="392" width="1000" height="168" fill="url(#baby-floor)" />
        <line x1="0" y1="392" x2="1000" y2="392" stroke="#d97706" stroke-width="3" opacity="0.35" />

        <!-- Decorative Sunny Window (Background) -->
        <rect x="332" y="34" width="144" height="132" rx="10" fill="#bae6fd" stroke="#ffffff" stroke-width="8" />
        <line x1="404" y1="34" x2="404" y2="166" stroke="#ffffff" stroke-width="6" />
        <line x1="332" y1="100" x2="476" y2="100" stroke="#ffffff" stroke-width="6" />
        <circle cx="368" cy="68" r="14" fill="#fde047" />

        <!-- Wall Shelf (Decorative) -->
        <rect x="526" y="138" width="236" height="12" rx="4" fill="#d97706" opacity="0.7" />
        <!-- Decorative Rainbow Art on Wall -->
        <path d="M 800 130 A 48 48 0 0 1 896 130" fill="none" stroke="#f472b6" stroke-width="8" stroke-linecap="round" />
        <path d="M 812 130 A 36 36 0 0 1 884 130" fill="none" stroke="#fbbf24" stroke-width="8" stroke-linecap="round" />
        <path d="M 824 130 A 24 24 0 0 1 872 130" fill="none" stroke="#38bdf8" stroke-width="8" stroke-linecap="round" />

        <!-- 20. PLAY MAT (Center-Bottom Activity Gym Rug) -->
        <g ${itemAttrs("play-mat")}>
          <ellipse cx="478" cy="496" rx="162" ry="44" fill="#a7f3d0" stroke="#10b981" stroke-width="3" />
          <ellipse cx="478" cy="496" rx="126" ry="30" fill="#d1fae5" />
          <!-- Activity Gym Arch -->
          <path d="M 358 492 Q 478 386 598 492" fill="none" stroke="#34d399" stroke-width="7" stroke-linecap="round" />
          <circle cx="440" cy="452" r="8" fill="#fbbf24" />
          <circle cx="478" cy="442" r="9" fill="#f472b6" />
          <circle cx="516" cy="452" r="8" fill="#38bdf8" />
        </g>

        <!-- 2. CRIB MOBILE (Hanging above Crib) -->
        <g ${itemAttrs("crib-mobile")}>
          <path d="M 164 210 L 164 118 Q 164 96 196 96 L 234 96" fill="none" stroke="#94a3b8" stroke-width="5" stroke-linecap="round" />
          <ellipse cx="234" cy="112" rx="44" ry="8" fill="#38bdf8" stroke="#0284c7" stroke-width="2" />
          <line x1="202" y1="116" x2="202" y2="146" stroke="#64748b" stroke-width="1.5" />
          <line x1="234" y1="118" x2="234" y2="154" stroke="#64748b" stroke-width="1.5" />
          <line x1="266" y1="116" x2="266" y2="144" stroke="#64748b" stroke-width="1.5" />
          <circle cx="202" cy="150" r="10" fill="#fde047" stroke="#ca8a04" stroke-width="1.5" />
          <path d="M 230 148 Q 242 154 230 166 Q 246 164 244 152 Z" fill="#f472b6" />
          <circle cx="266" cy="148" r="9" fill="#a78bfa" stroke="#6d28d9" stroke-width="1.5" />
        </g>

        <!-- 1. CRIB (Left Side) -->
        <g ${itemAttrs("crib")}>
          <rect x="64" y="218" width="244" height="156" rx="10" fill="url(#baby-wood)" stroke="#94a3b8" stroke-width="3" />
          <!-- Mattress inside -->
          <rect x="74" y="286" width="224" height="44" rx="6" fill="#e0f2fe" />
          <!-- Vertical Slats -->
          <g stroke="#cbd5e1" stroke-width="5">
            <line x1="94" y1="226" x2="94" y2="366" /><line x1="124" y1="226" x2="124" y2="366" />
            <line x1="154" y1="226" x2="154" y2="366" /><line x1="184" y1="226" x2="184" y2="366" />
            <line x1="214" y1="226" x2="214" y2="366" /><line x1="244" y1="226" x2="244" y2="366" />
            <line x1="274" y1="226" x2="274" y2="366" />
          </g>
          <!-- Top Rail & Legs -->
          <rect x="60" y="212" width="252" height="14" rx="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
          <rect x="68" y="370" width="14" height="32" rx="4" fill="#cbd5e1" />
          <rect x="290" y="370" width="14" height="32" rx="4" fill="#cbd5e1" />
        </g>

        <!-- 3. BABY BLANKET (Draped neatly over Crib Rail) -->
        <g ${itemAttrs("baby-blanket")}>
          <path d="M 102 212 Q 144 204 186 212 L 190 296 Q 144 306 98 296 Z" fill="#f9a8d4" stroke="#db2777" stroke-width="2.5" />
          <line x1="104" y1="240" x2="186" y2="240" stroke="#fce7f3" stroke-width="4" stroke-dasharray="8 6" />
          <line x1="102" y1="268" x2="188" y2="268" stroke="#fce7f3" stroke-width="4" stroke-dasharray="8 6" />
        </g>

        <!-- 4. BABY MONITOR (On Wall Shelf Left) -->
        <g ${itemAttrs("baby-monitor")}>
          <rect x="542" y="92" width="38" height="44" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="2.5" />
          <circle cx="561" cy="110" r="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2" />
          <circle cx="561" cy="110" r="4" fill="#38bdf8" />
          <line x1="572" y1="92" x2="578" y2="74" stroke="#0284c7" stroke-width="3" stroke-linecap="round" />
        </g>

        <!-- 5. NIGHTLIGHT (Glowing Star on Shelf) -->
        <g ${itemAttrs("nightlight")}>
          <polygon points="616,80 623,100 644,100 627,112 634,132 616,120 598,132 605,112 588,100 609,100"
            fill="#fde047" stroke="#eab308" stroke-width="2.5" />
        </g>

        <!-- 18. TEDDY BEAR (Sitting on Shelf) -->
        <g ${itemAttrs("teddy-bear")}>
          <circle cx="672" cy="86" r="10" fill="#b45309" />
          <circle cx="700" cy="86" r="10" fill="#b45309" />
          <circle cx="686" cy="98" r="18" fill="#d97706" stroke="#78350f" stroke-width="2" />
          <ellipse cx="686" cy="124" rx="18" ry="16" fill="#d97706" stroke="#78350f" stroke-width="2" />
          <ellipse cx="686" cy="102" rx="7" ry="5" fill="#fef3c7" />
          <circle cx="680" cy="95" r="2.2" fill="#1e293b" />
          <circle cx="692" cy="95" r="2.2" fill="#1e293b" />
          <circle cx="686" cy="100" r="2.5" fill="#451a03" />
        </g>

        <!-- 24. PICTURE BOOK (Standing on Shelf Right) -->
        <g ${itemAttrs("storybook")}>
          <rect x="722" y="92" width="34" height="44" rx="4" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5" />
          <rect x="729" y="100" width="20" height="14" rx="2" fill="#fef08a" />
          <line x1="728" y1="122" x2="748" y2="122" stroke="#ffffff" stroke-width="2.5" />
        </g>

        <!-- 7. CHANGING TABLE (Center-Right Dresser with Pad) -->
        <g ${itemAttrs("changing-table")}>
          <rect x="520" y="232" width="194" height="162" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5" />
          <!-- Soft Contoured Changing Pad on Top -->
          <rect x="530" y="212" width="112" height="24" rx="10" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2" />
          <!-- Drawers -->
          <rect x="534" y="250" width="166" height="38" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" />
          <rect x="534" y="296" width="166" height="38" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" />
          <rect x="534" y="342" width="166" height="38" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" />
          <circle cx="617" cy="269" r="5" fill="#f472b6" />
          <circle cx="617" cy="315" r="5" fill="#38bdf8" />
          <circle cx="617" cy="361" r="5" fill="#fbbf24" />
        </g>

        <!-- 8. DIAPER (Stacked on Changing Table) -->
        <g ${itemAttrs("diaper")}>
          <path d="M 650 206 L 696 206 L 692 232 Q 673 240 654 232 Z" fill="#ffffff" stroke="#64748b" stroke-width="2.2" />
          <rect x="652" y="210" width="42" height="6" rx="2" fill="#bae6fd" />
        </g>

        <!-- 9. BABY WIPES (Pack on Changing Table) -->
        <g ${itemAttrs("wet-wipes")}>
          <rect x="546" y="196" width="56" height="22" rx="6" fill="#a7f3d0" stroke="#059669" stroke-width="2" />
          <ellipse cx="574" cy="202" rx="14" ry="5" fill="#ffffff" stroke="#059669" stroke-width="1.5" />
          <path d="M 570 200 Q 576 186 584 194" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" />
        </g>

        <!-- 10. DIAPER PAIL (Next to Changing Table) -->
        <g ${itemAttrs("diaper-pail")}>
          <path d="M 726 306 L 774 306 L 768 394 L 732 394 Z" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5" />
          <ellipse cx="750" cy="306" rx="26" ry="9" fill="#38bdf8" stroke="#0284c7" stroke-width="2" />
          <rect x="738" y="388" width="24" height="8" rx="3" fill="#475569" />
        </g>

        <!-- 6. HUMIDIFIER (On Small Stand Left of Changing Table) -->
        <g ${itemAttrs("humidifier")}>
          <path d="M 464 334 Q 486 300 508 334 L 504 388 L 468 388 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5" />
          <path d="M 482 300 Q 478 286 486 278 M 492 298 Q 498 286 492 276" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" />
        </g>

        <!-- 11. ROCKING CHAIR (Right Side) -->
        <g ${itemAttrs("rocking-chair")}>
          <path d="M 812 224 L 926 224 Q 940 224 940 244 L 932 356 L 806 356 L 800 244 Q 800 224 812 224 Z"
            fill="#fbcfe8" stroke="#db2777" stroke-width="2.5" />
          <rect x="794" y="340" width="146" height="32" rx="12" fill="#f9a8d4" stroke="#db2777" stroke-width="2.5" />
          <!-- Curved Wooden Rocker Runners -->
          <path d="M 786 410 Q 868 432 952 410" fill="none" stroke="#92400e" stroke-width="8" stroke-linecap="round" />
          <line x1="822" y1="372" x2="822" y2="416" stroke="#92400e" stroke-width="6" />
          <line x1="916" y1="372" x2="916" y2="416" stroke="#92400e" stroke-width="6" />
        </g>

        <!-- 12. NURSING PILLOW (C-shaped pillow resting on Rocking Chair) -->
        <g ${itemAttrs("nursing-pillow")}>
          <path d="M 822 332 Q 868 294 914 332 Q 896 350 868 338 Q 840 350 822 332 Z"
            fill="#fde68a" stroke="#d97706" stroke-width="2.5" />
        </g>

        <!-- 16. ONESIE (Hanging on Wall Hook Left-Center) -->
        <g ${itemAttrs("onesie")}>
          <path d="M 342 204 L 364 196 L 386 196 L 408 204 L 418 228 L 400 236 L 396 222 L 396 268 Q 375 284 354 268 L 354 222 L 350 236 L 332 228 Z"
            fill="#c4b5fd" stroke="#7c3aed" stroke-width="2.5" />
          <circle cx="375" cy="236" r="7" fill="#fde047" />
        </g>

        <!-- 15. BIB (Hanging next to Onesie) -->
        <g ${itemAttrs("bib")}>
          <path d="M 432 204 Q 448 214 464 204 L 470 248 Q 448 268 426 248 Z"
            fill="#fef08a" stroke="#ca8a04" stroke-width="2.5" />
          <circle cx="448" cy="236" r="8" fill="#fb7185" />
        </g>

        <!-- 22. HIGH CHAIR (Left-Center Floor) -->
        <g ${itemAttrs("high-chair")}>
          <!-- Legs -->
          <line x1="348" y1="358" x2="328" y2="452" stroke="#94a3b8" stroke-width="6" stroke-linecap="round" />
          <line x1="414" y1="358" x2="434" y2="452" stroke="#94a3b8" stroke-width="6" stroke-linecap="round" />
          <!-- Seat & Backrest -->
          <rect x="344" y="294" width="74" height="68" rx="14" fill="#fed7aa" stroke="#ea580c" stroke-width="2.5" />
          <!-- Tray -->
          <rect x="334" y="336" width="94" height="14" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="2.5" />
        </g>

        <!-- 13. BABY BOTTLE (Sitting on High Chair Tray) -->
        <g ${itemAttrs("baby-bottle")}>
          <rect x="368" y="302" width="24" height="36" rx="6" fill="#ffffff" stroke="#0284c7" stroke-width="2.2" />
          <rect x="370" y="314" width="20" height="22" rx="4" fill="#fef9c3" />
          <rect x="366" y="294" width="28" height="9" rx="3" fill="#38bdf8" />
          <path d="M 374 294 Q 380 280 386 294 Z" fill="#fbbf24" stroke="#b45309" stroke-width="1.5" />
        </g>

        <!-- 21. STROLLER (Bottom-Left Foreground) -->
        <g ${itemAttrs("stroller")}>
          <!-- Hood / Canopy -->
          <path d="M 74 440 Q 74 388 134 394 L 134 446 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5" />
          <!-- Bassinet Body -->
          <path d="M 72 440 L 186 440 Q 180 486 128 486 Q 78 486 72 440 Z" fill="#0284c7" stroke="#0c4a6e" stroke-width="2.5" />
          <!-- Handlebar -->
          <path d="M 76 444 L 46 394 L 34 394" fill="none" stroke="#334155" stroke-width="6" stroke-linecap="round" />
          <!-- Wheels -->
          <circle cx="94" cy="512" r="20" fill="#1e293b" stroke="#94a3b8" stroke-width="4" />
          <circle cx="166" cy="512" r="20" fill="#1e293b" stroke="#94a3b8" stroke-width="4" />
          <line x1="94" y1="484" x2="94" y2="508" stroke="#64748b" stroke-width="4" />
          <line x1="166" y1="484" x2="166" y2="508" stroke="#64748b" stroke-width="4" />
        </g>

        <!-- 23. DIAPER BAG (Sitting on Floor Right) -->
        <g ${itemAttrs("diaper-bag")}>
          <rect x="810" y="446" width="98" height="78" rx="16" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.5" />
          <path d="M 836 446 Q 859 418 882 446" fill="none" stroke="#1d4ed8" stroke-width="6" stroke-linecap="round" />
          <rect x="826" y="476" width="66" height="34" rx="8" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.8" />
        </g>

        <!-- 14. PACIFIER (On Play Mat Left) -->
        <g ${itemAttrs("pacifier")}>
          <circle cx="386" cy="496" r="14" fill="none" stroke="#ec4899" stroke-width="4.5" />
          <ellipse cx="402" cy="496" rx="11" ry="15" fill="#f472b6" stroke="#be185d" stroke-width="2" />
          <ellipse cx="416" cy="496" rx="8" ry="6" fill="#fde047" stroke="#ca8a04" stroke-width="1.8" />
        </g>

        <!-- 17. RATTLE (On Play Mat Center) -->
        <g ${itemAttrs("rattle")}>
          <line x1="468" y1="504" x2="500" y2="486" stroke="#38bdf8" stroke-width="8" stroke-linecap="round" />
          <circle cx="508" cy="480" r="16" fill="#fbbf24" stroke="#d97706" stroke-width="2.5" />
          <circle cx="503" cy="476" r="3" fill="#ef4444" />
          <circle cx="513" cy="484" r="3" fill="#10b981" />
        </g>

        <!-- 19. BUILDING BLOCKS (Stacked on Floor Right-Center) -->
        <g ${itemAttrs("building-blocks")}>
          <rect x="652" y="478" width="38" height="38" rx="6" fill="#f87171" stroke="#b91c1c" stroke-width="2.5" />
          <rect x="694" y="478" width="38" height="38" rx="6" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.5" />
          <rect x="673" y="438" width="38" height="38" rx="6" fill="#fde047" stroke="#ca8a04" stroke-width="2.5" />
          <text x="671" y="503" text-anchor="middle" fill="#ffffff" font-family="Outfit, sans-serif" font-weight="700" font-size="18">A</text>
          <text x="713" y="503" text-anchor="middle" fill="#ffffff" font-family="Outfit, sans-serif" font-weight="700" font-size="18">B</text>
          <text x="692" y="463" text-anchor="middle" fill="#92400e" font-family="Outfit, sans-serif" font-weight="700" font-size="18">C</text>
        </g>
      </svg>
    `;
  }

  window.LinguaVelaScene.mount({
    rootId: "baby-room-interactive-root",
    badgeId: "baby-room-total-badge",
    sceneNameEn: "Baby's Room",
    sceneNameEs: "Cuarto del Bebé",
    itemNounEn: "item",
    itemNounPluralEn: "items",
    itemNounEs: "objeto",
    itemNounPluralEs: "objetos",
    inSceneEn: "in the baby's room",
    inSceneEs: "en el cuarto del bebé",
    listPlaceholderEn: "e.g. Crib, Pacifier, Diaper, Stroller, Baby Bottle...",
    listPlaceholderEs: "Ej. Crib, Pacifier, Diaper, Stroller, Baby Bottle...",
    exploreTitleEn: "Explore the Baby's Room",
    exploreTitleEs: "Explora el Cuarto del Bebé",
    explorePromptEn:
      "Click any baby item in the nursery — such as the crib, changing table, stroller, pacifier, baby bottle, or rattle — to learn its English name, pronunciation, and example.",
    explorePromptEs:
      "Haz clic en cualquier objeto del cuarto del bebé —como la cuna, el cambiador, la carriola, el chupón, el biberón o la sonaja— para aprender su nombre en inglés y pronunciación.",
    items: ITEMS,
    buildSvg,
  });
})();
