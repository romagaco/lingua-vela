/**
 * LinguaVela — Interactive Vocabulary Scene: Bedroom (26 Objects)
 * Category under Lessons -> Vocabulary -> Interactive Bedroom
 */

(() => {
  "use strict";

  const ITEMS = [
    {
      id: "wardrobe",
      word: "Wardrobe",
      alt: "Closet",
      es: "Armario / Clóset",
      ipa: "/ˈwɔːr.droʊb/",
      icon: "🚪",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "Hang your winter coat inside the wooden wardrobe.",
        es: "Cuelga tu abrigo de invierno dentro del armario de madera.",
      },
    },
    {
      id: "hanger",
      word: "Clothes Hanger",
      es: "Gancho de Ropa",
      ipa: "/kloʊðz ˈhæŋ.ər/",
      icon: "🧥",
      category: { en: "Storage", es: "Organización" },
      example: {
        en: "Put your ironed shirt on a clothes hanger so it stays neat.",
        es: "Pon tu camisa planchada en un gancho de ropa para que no se arrugue.",
      },
    },
    {
      id: "mirror",
      word: "Full-Length Mirror",
      es: "Espejo de Cuerpo Completo",
      ipa: "/fʊl leŋθ ˈmɪr.ər/",
      icon: "🪞",
      category: { en: "Decor", es: "Decoración" },
      example: {
        en: "She checked her outfit in the full-length mirror before leaving.",
        es: "Revisó su atuendo en el espejo de cuerpo completo antes de salir.",
      },
    },
    {
      id: "nightstand",
      word: "Nightstand",
      alt: "Bedside Table",
      es: "Mesa de Noche / Buró",
      ipa: "/ˈnaɪt.stænd/",
      icon: "🪵",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "I always leave my glasses and a book on the nightstand.",
        es: "Siempre dejo mis lentes y un libro sobre la mesa de noche.",
      },
    },
    {
      id: "table-lamp",
      word: "Bedside Lamp",
      es: "Lámpara de Noche",
      ipa: "/ˈbed.saɪd læmp/",
      icon: "💡",
      category: { en: "Lighting", es: "Iluminación" },
      example: {
        en: "Turn off the bedside lamp when you are ready to sleep.",
        es: "Apaga la lámpara de noche cuando estés listo para dormir.",
      },
    },
    {
      id: "alarm-clock",
      word: "Alarm Clock",
      es: "Despertador",
      ipa: "/əˈlɑːrm klɒk/",
      icon: "⏰",
      category: { en: "Electronics", es: "Electrónica" },
      example: {
        en: "Set the alarm clock for 6:30 a.m. so we don't miss the train.",
        es: "Pon el despertador a las 6:30 a. m. para no perder el tren.",
      },
    },
    {
      id: "poster",
      word: "Wall Poster",
      es: "Póster de Pared",
      ipa: "/wɔːl ˈpoʊ.stər/",
      icon: "🖼️",
      category: { en: "Decor", es: "Decoración" },
      example: {
        en: "A framed space poster hangs right above the bed.",
        es: "Un póster enmarcado del espacio cuelga justo sobre la cama.",
      },
    },
    {
      id: "headboard",
      word: "Headboard",
      es: "Cabecera",
      ipa: "/ˈhed.bɔːrd/",
      icon: "🛏️",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "Lean against the padded headboard while reading in bed.",
        es: "Apóyate contra la cabecera mientras lees en la cama.",
      },
    },
    {
      id: "pillow",
      word: "Pillow",
      es: "Almohada",
      ipa: "/ˈpɪl.oʊ/",
      icon: "☁️",
      category: { en: "Bedding", es: "Ropa de Cama" },
      example: {
        en: "A soft cotton pillow helps you sleep much better.",
        es: "Una almohada suave de algodón te ayuda a dormir mucho mejor.",
      },
    },
    {
      id: "bed",
      word: "Bed",
      alt: "Mattress",
      es: "Cama / Colchón",
      ipa: "/bed/",
      icon: "🛏️",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "Making your bed every morning starts the day on the right foot.",
        es: "Tender tu cama cada mañana te ayuda a empezar el día con buen pie.",
      },
    },
    {
      id: "duvet",
      word: "Duvet",
      alt: "Comforter",
      es: "Edredón",
      ipa: "/duːˈveɪ/",
      icon: "🧶",
      category: { en: "Bedding", es: "Ropa de Cama" },
      example: {
        en: "Pull the warm duvet up on cold winter nights.",
        es: "Sube el edredón cálido en las noches frías de invierno.",
      },
    },
    {
      id: "teddy-bear",
      word: "Teddy Bear",
      alt: "Plush Toy",
      es: "Osito de Peluche",
      ipa: "/ˈted.i ber/",
      icon: "🧸",
      category: { en: "Decor", es: "Decoración" },
      example: {
        en: "A cute brown teddy bear sits next to the pillows.",
        es: "Un lindo osito de peluche café descansa junto a las almohadas.",
      },
    },
    {
      id: "rug",
      word: "Bedroom Rug",
      es: "Tapete / Alfombra",
      ipa: "/ˈbed.ruːm rʌɡ/",
      icon: "🧶",
      category: { en: "Textiles", es: "Textiles" },
      example: {
        en: "The round bedroom rug keeps your feet warm when you wake up.",
        es: "El tapete redondo mantiene tus pies calientitos al despertar.",
      },
    },
    {
      id: "slippers",
      word: "Slippers",
      es: "Pantuflas",
      ipa: "/ˈslɪp.ərz/",
      icon: "🩴",
      category: { en: "Clothing", es: "Ropa" },
      example: {
        en: "Slide into your cozy slippers before walking downstairs.",
        es: "Ponte tus pantuflas cómodas antes de bajar las escaleras.",
      },
    },
    {
      id: "window",
      word: "Window",
      es: "Ventana",
      ipa: "/ˈwɪn.doʊ/",
      icon: "🪟",
      category: { en: "Fixture", es: "Estructura" },
      example: {
        en: "The bedroom window overlooks a quiet garden.",
        es: "La ventana del dormitorio da hacia un jardín tranquilo.",
      },
    },
    {
      id: "blinds",
      word: "Window Blinds",
      es: "Persianas",
      ipa: "/ˈwɪn.doʊ blaɪndz/",
      icon: "🪟",
      category: { en: "Fixture", es: "Estructura" },
      example: {
        en: "Lower the window blinds to block out the bright streetlamp.",
        es: "Baja las persianas para bloquear la luz brillante del poste.",
      },
    },
    {
      id: "shelf",
      word: "Wall Shelf",
      es: "Repisa de Pared",
      ipa: "/wɔːl ʃelf/",
      icon: "🪵",
      category: { en: "Storage", es: "Organización" },
      example: {
        en: "We mounted a floating wall shelf above the study desk.",
        es: "Instalamos una repisa flotante sobre el escritorio de estudio.",
      },
    },
    {
      id: "plant",
      word: "Small Plant",
      es: "Planta Pequeña",
      ipa: "/smɔːl plænt/",
      icon: "🪴",
      category: { en: "Decor", es: "Decoración" },
      example: {
        en: "A small succulent plant adds a touch of nature to the shelf.",
        es: "Una pequeña suculenta añade un toque natural a la repisa.",
      },
    },
    {
      id: "desk",
      word: "Desk",
      es: "Escritorio",
      ipa: "/desk/",
      icon: "🖥️",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "Keep your study desk tidy so you can focus on English lessons.",
        es: "Mantén tu escritorio ordenado para concentrarte en tus clases de inglés.",
      },
    },
    {
      id: "desk-chair",
      word: "Desk Chair",
      es: "Silla de Escritorio",
      ipa: "/desk tʃer/",
      icon: "🪑",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "Adjust the height of your desk chair for good posture.",
        es: "Ajusta la altura de tu silla de escritorio para tener buena postura.",
      },
    },
    {
      id: "laptop",
      word: "Laptop",
      es: "Computadora Portátil",
      ipa: "/ˈlæp.tɒp/",
      icon: "💻",
      category: { en: "Electronics", es: "Electrónica" },
      example: {
        en: "Open your laptop to practice vocabulary every evening.",
        es: "Abre tu computadora portátil para practicar vocabulario cada tarde.",
      },
    },
    {
      id: "headphones",
      word: "Headphones",
      es: "Audífonos",
      ipa: "/ˈhed.foʊnz/",
      icon: "🎧",
      category: { en: "Electronics", es: "Electrónica" },
      example: {
        en: "Put on your headphones to listen to English podcasts clearly.",
        es: "Ponte los audífonos para escuchar podcasts en inglés con claridad.",
      },
    },
    {
      id: "notebook",
      word: "Notebook",
      es: "Cuaderno / Libreta",
      ipa: "/ˈnoʊt.bʊk/",
      icon: "📓",
      category: { en: "Study", es: "Estudio" },
      example: {
        en: "Write down five new words in your notebook every day.",
        es: "Anota cinco palabras nuevas en tu cuaderno cada día.",
      },
    },
    {
      id: "backpack",
      word: "Backpack",
      es: "Mochila",
      ipa: "/ˈbæk.pæk/",
      icon: "🎒",
      category: { en: "Personal", es: "Personal" },
      example: {
        en: "Pack your backpack tonight so you are ready for school tomorrow.",
        es: "Prepara tu mochila esta noche para estar listo mañana.",
      },
    },
    {
      id: "dresser",
      word: "Dresser",
      alt: "Chest of Drawers",
      es: "Cómoda / Cajonera",
      ipa: "/ˈdres.ər/",
      icon: "🗄️",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "Socks and T-shirts are folded neatly inside the dresser.",
        es: "Los calcetines y camisetas están doblados dentro de la cómoda.",
      },
    },
    {
      id: "laundry-hamper",
      word: "Laundry Hamper",
      es: "Cesto de Ropa",
      ipa: "/ˈlɔːn.dri ˈhæm.pər/",
      icon: "🧺",
      category: { en: "Storage", es: "Organización" },
      example: {
        en: "The laundry hamper in the corner is full—it's time to wash clothes.",
        es: "El cesto de ropa de la esquina está lleno: toca lavar ropa.",
      },
    },
  ];

  function buildSvg(itemAttrs, isEs) {
    return `
      <svg class="kitchen-svg" viewBox="0 0 1000 540" xmlns="http://www.w3.org/2000/svg" role="img"
        aria-label="${isEs ? "Dormitorio interactivo con 26 objetos" : "Interactive bedroom with 26 objects"}">
        <defs>
          <linearGradient id="bd-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f5f3ff" />
            <stop offset="100%" stop-color="#ede9fe" />
          </linearGradient>
          <linearGradient id="bd-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#38bdf8" />
            <stop offset="100%" stop-color="#e0f2fe" />
          </linearGradient>
        </defs>

        <!-- Wall & Floor -->
        <rect x="0" y="0" width="1000" height="412" fill="url(#bd-wall)" />
        <rect x="0" y="402" width="1000" height="10" fill="#ddd6fe" />
        <rect x="0" y="412" width="1000" height="128" fill="#d4a373" />
        <line x1="0" y1="454" x2="1000" y2="454" stroke="#bc8a5f" stroke-width="1.5" />
        <line x1="0" y1="498" x2="1000" y2="498" stroke="#bc8a5f" stroke-width="1.5" />

        <!-- 1. WARDROBE -->
        <g ${itemAttrs("wardrobe")}>
          <rect x="18" y="88" width="128" height="324" rx="6" fill="#9c6644" stroke="#582f0e" stroke-width="2.5" />
          <rect x="26" y="98" width="54" height="304" rx="3" fill="#b08968" stroke="#582f0e" stroke-width="1.5" />
          <rect x="84" y="98" width="54" height="304" rx="3" fill="#b08968" stroke="#582f0e" stroke-width="1.5" />
          <circle cx="72" cy="252" r="4" fill="#582f0e" />
          <circle cx="92" cy="252" r="4" fill="#582f0e" />
        </g>

        <!-- 2. CLOTHES HANGER (hanging on side hook of wardrobe) -->
        <g ${itemAttrs("hanger")}>
          <rect x="144" y="138" width="38" height="46" fill="transparent" />
          <path d="M 162 142 C 162 136 170 136 170 144 L 166 150" fill="none" stroke="#475569" stroke-width="2.5" />
          <path d="M 166 150 L 148 168 L 182 168 Z" fill="none" stroke="#475569" stroke-width="3" stroke-linejoin="round" />
        </g>

        <!-- 3. FULL-LENGTH MIRROR -->
        <g ${itemAttrs("mirror")}>
          <rect x="160" y="206" width="52" height="204" rx="8" fill="#e0f2fe" stroke="#7f5539" stroke-width="5" />
          <line x1="170" y1="234" x2="196" y2="262" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.85" />
          <line x1="176" y1="254" x2="194" y2="274" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.7" />
        </g>

        <!-- 4. NIGHTSTAND -->
        <g ${itemAttrs("nightstand")}>
          <rect x="228" y="330" width="76" height="82" rx="5" fill="#b08968" stroke="#582f0e" stroke-width="2" />
          <rect x="236" y="340" width="60" height="28" rx="3" fill="#ede0d4" stroke="#7f5539" stroke-width="1.5" />
          <circle cx="266" cy="354" r="3" fill="#582f0e" />
          <rect x="236" y="374" width="60" height="28" rx="3" fill="#ede0d4" stroke="#7f5539" stroke-width="1.5" />
          <circle cx="266" cy="388" r="3" fill="#582f0e" />
        </g>

        <!-- 5. BEDSIDE LAMP -->
        <g ${itemAttrs("table-lamp")}>
          <rect x="234" y="264" width="38" height="66" fill="transparent" />
          <path d="M 238 302 L 245 270 L 263 270 L 270 302 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="2" />
          <rect x="251" y="302" width="6" height="20" fill="#64748b" />
          <ellipse cx="254" cy="326" rx="14" ry="5" fill="#475569" />
        </g>

        <!-- 6. ALARM CLOCK -->
        <g ${itemAttrs("alarm-clock")}>
          <circle cx="288" cy="316" r="13" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
          <circle cx="288" cy="316" r="9.5" fill="#ffffff" />
          <circle cx="278" cy="304" r="4" fill="#b91c1c" />
          <circle cx="298" cy="304" r="4" fill="#b91c1c" />
          <line x1="288" y1="316" x2="288" y2="310" stroke="#1e293b" stroke-width="1.8" />
          <line x1="288" y1="316" x2="293" y2="318" stroke="#1e293b" stroke-width="1.5" />
        </g>

        <!-- 7. WALL POSTER -->
        <g ${itemAttrs("poster")}>
          <rect x="358" y="80" width="128" height="148" rx="4" fill="#1e1b4b" stroke="#4338ca" stroke-width="5" />
          <circle cx="422" cy="144" r="28" fill="#f59e0b" />
          <ellipse cx="422" cy="144" rx="46" ry="11" transform="rotate(-18 422 144)" fill="none" stroke="#fde047" stroke-width="4" />
          <circle cx="384" cy="108" r="3" fill="#ffffff" />
          <circle cx="460" cy="116" r="2.5" fill="#ffffff" />
          <circle cx="394" cy="196" r="2" fill="#ffffff" />
        </g>

        <!-- 8. BEDROOM RUG -->
        <g ${itemAttrs("rug")}>
          <ellipse cx="436" cy="480" rx="145" ry="38" fill="#c4b5fd" stroke="#7c3aed" stroke-width="3" />
          <ellipse cx="436" cy="480" rx="112" ry="26" fill="none" stroke="#ede9fe" stroke-width="2" stroke-dasharray="8 6" />
        </g>

        <!-- 9. HEADBOARD -->
        <g ${itemAttrs("headboard")}>
          <rect x="316" y="256" width="228" height="72" rx="12" fill="#7f5539" stroke="#582f0e" stroke-width="2.5" />
          <rect x="328" y="268" width="204" height="46" rx="8" fill="#9c6644" />
        </g>

        <!-- 10. BED / MATTRESS -->
        <g ${itemAttrs("bed")}>
          <rect x="314" y="324" width="232" height="92" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="2.5" />
          <rect x="310" y="396" width="240" height="24" rx="4" fill="#7f5539" stroke="#582f0e" stroke-width="2" />
          <rect x="318" y="420" width="12" height="22" rx="2" fill="#582f0e" />
          <rect x="530" y="420" width="12" height="22" rx="2" fill="#582f0e" />
        </g>

        <!-- 11. PILLOW -->
        <g ${itemAttrs("pillow")}>
          <rect x="330" y="302" width="84" height="34" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
          <rect x="424" y="302" width="84" height="34" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
        </g>

        <!-- 12. DUVET -->
        <g ${itemAttrs("duvet")}>
          <rect x="314" y="344" width="232" height="62" rx="10" fill="#6366f1" stroke="#3730a3" stroke-width="2" />
          <rect x="314" y="336" width="232" height="16" rx="6" fill="#a5b4fc" stroke="#4f46e5" stroke-width="1.5" />
        </g>

        <!-- 13. TEDDY BEAR -->
        <g ${itemAttrs("teddy-bear")}>
          <circle cx="514" cy="306" r="6" fill="#b45309" />
          <circle cx="532" cy="306" r="6" fill="#b45309" />
          <circle cx="523" cy="316" r="12" fill="#d97706" stroke="#92400e" stroke-width="1.5" />
          <ellipse cx="523" cy="336" rx="13" ry="14" fill="#d97706" stroke="#92400e" stroke-width="1.5" />
          <circle cx="519" cy="314" r="1.5" fill="#1e293b" />
          <circle cx="527" cy="314" r="1.5" fill="#1e293b" />
          <circle cx="523" cy="319" r="2.2" fill="#451a03" />
        </g>

        <!-- 14. SLIPPERS -->
        <g ${itemAttrs("slippers")}>
          <rect x="378" y="458" width="66" height="34" fill="transparent" />
          <ellipse cx="396" cy="476" rx="13" ry="20" transform="rotate(-14 396 476)" fill="#ec4899" stroke="#be185d" stroke-width="2" />
          <ellipse cx="428" cy="476" rx="13" ry="20" transform="rotate(12 428 476)" fill="#ec4899" stroke="#be185d" stroke-width="2" />
        </g>

        <!-- 15. WINDOW -->
        <g ${itemAttrs("window")}>
          <rect x="568" y="72" width="136" height="148" rx="4" fill="url(#bd-sky)" stroke="#64748b" stroke-width="5" />
          <circle cx="670" cy="110" r="13" fill="#fde047" />
          <line x1="636" y1="72" x2="636" y2="220" stroke="#64748b" stroke-width="3.5" />
          <line x1="568" y1="146" x2="704" y2="146" stroke="#64748b" stroke-width="3.5" />
        </g>

        <!-- 16. WINDOW BLINDS -->
        <g ${itemAttrs("blinds")}>
          <rect x="566" y="70" width="140" height="44" rx="3" fill="#f8fafc" stroke="#64748b" stroke-width="2" />
          <line x1="568" y1="81" x2="704" y2="81" stroke="#cbd5e1" stroke-width="2" />
          <line x1="568" y1="92" x2="704" y2="92" stroke="#cbd5e1" stroke-width="2" />
          <line x1="568" y1="103" x2="704" y2="103" stroke="#cbd5e1" stroke-width="2" />
        </g>

        <!-- 17. WALL SHELF -->
        <g ${itemAttrs("shelf")}>
          <rect x="730" y="156" width="146" height="12" rx="4" fill="#9c6644" stroke="#582f0e" stroke-width="2" />
          <rect x="748" y="168" width="8" height="14" fill="#582f0e" />
          <rect x="850" y="168" width="8" height="14" fill="#582f0e" />
        </g>

        <!-- 18. SMALL PLANT (on shelf) -->
        <g ${itemAttrs("plant")}>
          <path d="M 786 130 L 818 130 L 813 156 L 791 156 Z" fill="#ea580c" stroke="#9a3412" stroke-width="1.8" />
          <path d="M 802 130 Q 786 108 784 96 Q 800 104 802 130 Z" fill="#22c55e" stroke="#166534" stroke-width="1.5" />
          <path d="M 802 130 Q 818 106 822 94 Q 804 104 802 130 Z" fill="#16a34a" stroke="#166534" stroke-width="1.5" />
          <path d="M 802 130 Q 800 100 804 88 Q 812 104 802 130 Z" fill="#4ade80" stroke="#166534" stroke-width="1.5" />
        </g>

        <!-- 19. DESK -->
        <g ${itemAttrs("desk")}>
          <rect x="646" y="316" width="184" height="14" rx="4" fill="#9c6644" stroke="#582f0e" stroke-width="2" />
          <rect x="654" y="330" width="10" height="84" fill="#7f5539" />
          <rect x="774" y="330" width="48" height="84" rx="3" fill="#b08968" stroke="#582f0e" stroke-width="1.8" />
          <line x1="776" y1="358" x2="820" y2="358" stroke="#582f0e" stroke-width="1.5" />
          <line x1="776" y1="386" x2="820" y2="386" stroke="#582f0e" stroke-width="1.5" />
        </g>

        <!-- 20. DESK CHAIR -->
        <g ${itemAttrs("desk-chair")}>
          <rect x="688" y="334" width="56" height="44" rx="10" fill="#0f766e" stroke="#115e59" stroke-width="2" />
          <rect x="684" y="378" width="64" height="14" rx="6" fill="#14b8a6" stroke="#115e59" stroke-width="2" />
          <line x1="716" y1="392" x2="716" y2="424" stroke="#334155" stroke-width="5" />
          <line x1="692" y1="426" x2="740" y2="426" stroke="#334155" stroke-width="5" stroke-linecap="round" />
        </g>

        <!-- 21. LAPTOP -->
        <g ${itemAttrs("laptop")}>
          <rect x="684" y="274" width="64" height="40" rx="4" fill="#334155" stroke="#0f172a" stroke-width="2" />
          <rect x="689" y="279" width="54" height="30" rx="2" fill="#38bdf8" opacity="0.85" />
          <rect x="676" y="312" width="80" height="6" rx="2" fill="#94a3b8" stroke="#475569" stroke-width="1.2" />
        </g>

        <!-- 22. HEADPHONES -->
        <g ${itemAttrs("headphones")}>
          <rect x="650" y="286" width="30" height="30" fill="transparent" />
          <path d="M 656 306 C 656 290 674 290 674 306" fill="none" stroke="#1e293b" stroke-width="4" />
          <rect x="652" y="303" width="7" height="12" rx="3" fill="#ef4444" />
          <rect x="671" y="303" width="7" height="12" rx="3" fill="#ef4444" />
        </g>

        <!-- 23. NOTEBOOK -->
        <g ${itemAttrs("notebook")}>
          <rect x="768" y="302" width="46" height="14" rx="2" fill="#facc15" stroke="#ca8a04" stroke-width="1.8" />
          <line x1="776" y1="302" x2="776" y2="316" stroke="#92400e" stroke-width="2" />
        </g>

        <!-- 24. BACKPACK -->
        <g ${itemAttrs("backpack")}>
          <rect x="596" y="356" width="46" height="62" rx="14" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.2" />
          <path d="M 610 356 C 610 344 628 344 628 356" fill="none" stroke="#1e3a8a" stroke-width="3" />
          <rect x="604" y="384" width="30" height="24" rx="6" fill="#60a5fa" stroke="#1e3a8a" stroke-width="1.5" />
        </g>

        <!-- 25. DRESSER -->
        <g ${itemAttrs("dresser")}>
          <rect x="844" y="280" width="96" height="134" rx="5" fill="#b08968" stroke="#582f0e" stroke-width="2.5" />
          <rect x="852" y="290" width="80" height="26" rx="3" fill="#ede0d4" stroke="#7f5539" stroke-width="1.5" />
          <rect x="852" y="322" width="80" height="26" rx="3" fill="#ede0d4" stroke="#7f5539" stroke-width="1.5" />
          <rect x="852" y="354" width="80" height="26" rx="3" fill="#ede0d4" stroke="#7f5539" stroke-width="1.5" />
          <rect x="852" y="386" width="80" height="22" rx="3" fill="#ede0d4" stroke="#7f5539" stroke-width="1.5" />
          <circle cx="892" cy="303" r="3" fill="#582f0e" />
          <circle cx="892" cy="335" r="3" fill="#582f0e" />
          <circle cx="892" cy="367" r="3" fill="#582f0e" />
        </g>

        <!-- 26. LAUNDRY HAMPER -->
        <g ${itemAttrs("laundry-hamper")}>
          <path d="M 946 350 L 990 350 L 984 422 L 952 422 Z" fill="#e2e8f0" stroke="#64748b" stroke-width="2" />
          <ellipse cx="968" cy="350" rx="22" ry="6" fill="#f8fafc" stroke="#64748b" stroke-width="2" />
          <line x1="950" y1="376" x2="986" y2="376" stroke="#94a3b8" stroke-width="2" />
          <line x1="952" y1="400" x2="984" y2="400" stroke="#94a3b8" stroke-width="2" />
        </g>
      </svg>
    `;
  }

  window.LinguaVelaScene.mount({
    rootId: "bedroom-interactive-root",
    badgeId: "bedroom-total-badge",
    sceneNameEn: "Bedroom",
    sceneNameEs: "Dormitorio",
    exploreTitleEn: "Explore the Bedroom",
    exploreTitleEs: "Explora el Dormitorio",
    explorePromptEn:
      "Click any object in the bedroom — such as the bed, pillow, nightstand, laptop, or wardrobe — to learn its English word, pronunciation, and example sentence.",
    explorePromptEs:
      "Haz clic en cualquier objeto del dormitorio —como la cama, la almohada, la mesa de noche, la laptop o el armario— para ver su palabra en inglés, pronunciación y ejemplo.",
    items: ITEMS,
    buildSvg,
  });
})();
