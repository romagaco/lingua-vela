/**
 * LinguaVela — Interactive Vocabulary Scene: Living Room (26 Objects)
 * Category under Lessons -> Vocabulary -> Interactive Living Room
 */

(() => {
  "use strict";

  const ITEMS = [
    {
      id: "ceiling-fan",
      word: "Ceiling Fan",
      es: "Ventilador de Techo",
      ipa: "/ˈsiː.lɪŋ fæn/",
      icon: "🌀",
      category: { en: "Fixture", es: "Estructura" },
      example: {
        en: "Turn on the ceiling fan to cool down the living room.",
        es: "Enciende el ventilador de techo para refrescar la sala.",
      },
    },
    {
      id: "bookshelf",
      word: "Bookshelf",
      alt: "Bookcase",
      es: "Librero / Estantería",
      ipa: "/ˈbʊk.ʃelf/",
      icon: "🗄️",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "The wooden bookshelf is full of novels and photo albums.",
        es: "El librero de madera está lleno de novelas y álbumes de fotos.",
      },
    },
    {
      id: "books",
      word: "Books",
      es: "Libros",
      ipa: "/bʊks/",
      icon: "📚",
      category: { en: "Decor", es: "Decoración" },
      example: {
        en: "She keeps her favorite travel books on the top shelf.",
        es: "Ella guarda sus libros de viaje favoritos en el estante superior.",
      },
    },
    {
      id: "floor-lamp",
      word: "Floor Lamp",
      es: "Lámpara de Pie",
      ipa: "/flɔːr læmp/",
      icon: "🛋️",
      category: { en: "Lighting", es: "Iluminación" },
      example: {
        en: "Switch on the floor lamp beside the armchair before reading.",
        es: "Enciende la lámpara de pie junto al sillón antes de leer.",
      },
    },
    {
      id: "armchair",
      word: "Armchair",
      es: "Sillón Individual",
      ipa: "/ˈɑːrm.tʃer/",
      icon: "🪑",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "My grandfather loves sitting in the green armchair by the lamp.",
        es: "A mi abuelo le encanta sentarse en el sillón verde junto a la lámpara.",
      },
    },
    {
      id: "ottoman",
      word: "Ottoman",
      alt: "Footstool",
      es: "Otomana / Reposapiés",
      ipa: "/ˈɒt.ə.mən/",
      icon: "🦶",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "Put your feet up on the ottoman and relax after work.",
        es: "Pon los pies sobre el reposapiés y relájate después del trabajo.",
      },
    },
    {
      id: "wall-clock",
      word: "Wall Clock",
      es: "Reloj de Pared",
      ipa: "/wɔːl klɒk/",
      icon: "🕰️",
      category: { en: "Decor", es: "Decoración" },
      example: {
        en: "The wall clock shows it is almost seven o'clock.",
        es: "El reloj de pared marca que son casi las siete.",
      },
    },
    {
      id: "painting",
      word: "Painting",
      alt: "Framed Art",
      es: "Cuadro / Pintura",
      ipa: "/ˈpeɪn.tɪŋ/",
      icon: "🖼️",
      category: { en: "Decor", es: "Decoración" },
      example: {
        en: "They hung a colorful landscape painting above the sofa.",
        es: "Colgaron una pintura colorida de un paisaje sobre el sofá.",
      },
    },
    {
      id: "side-table",
      word: "Side Table",
      alt: "End Table",
      es: "Mesa Auxiliar",
      ipa: "/saɪd ˈteɪ.bəl/",
      icon: "🪵",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "Set your glass of water down on the side table.",
        es: "Deja tu vaso de agua sobre la mesa auxiliar.",
      },
    },
    {
      id: "vase",
      word: "Vase",
      es: "Florero / Jarrón",
      ipa: "/veɪs/",
      icon: "🏺",
      category: { en: "Decor", es: "Decoración" },
      example: {
        en: "Fresh yellow tulips brighten the room inside a ceramic vase.",
        es: "Los tulipanes amarillos frescos alegran la sala en un florero de cerámica.",
      },
    },
    {
      id: "sofa",
      word: "Sofa",
      alt: "Couch",
      es: "Sofá / Sillón",
      ipa: "/ˈsoʊ.fə/",
      icon: "🛋️",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "The whole family gathered on the sofa for movie night.",
        es: "Toda la familia se reunió en el sofá para la noche de película.",
      },
    },
    {
      id: "throw-pillow",
      word: "Throw Pillow",
      alt: "Cushion",
      es: "Cojín",
      ipa: "/θroʊ ˈpɪl.oʊ/",
      icon: "🛏️",
      category: { en: "Textiles", es: "Textiles" },
      example: {
        en: "Fluff the soft throw pillow before resting your back.",
        es: "Acomoda el cojín suave antes de apoyar la espalda.",
      },
    },
    {
      id: "blanket",
      word: "Blanket",
      alt: "Throw",
      es: "Manta / Cobija",
      ipa: "/ˈblæŋ.kɪt/",
      icon: "🧶",
      category: { en: "Textiles", es: "Textiles" },
      example: {
        en: "Wrap yourself in the warm blanket when it gets chilly.",
        es: "Envuélvete en la manta cálida cuando haga fresco.",
      },
    },
    {
      id: "coffee-table",
      word: "Coffee Table",
      es: "Mesa de Centro",
      ipa: "/ˈkɒf.i ˈteɪ.bəl/",
      icon: "☕",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "We placed snacks and drinks on the coffee table.",
        es: "Colocamos bocadillos y bebidas sobre la mesa de centro.",
      },
    },
    {
      id: "remote-control",
      word: "Remote Control",
      es: "Control Remoto",
      ipa: "/rɪˈmoʊt kənˈtroʊl/",
      icon: "📺",
      category: { en: "Electronics", es: "Electrónica" },
      example: {
        en: "Could you pass me the remote control to lower the volume?",
        es: "¿Podrías pasarme el control remoto para bajar el volumen?",
      },
    },
    {
      id: "candle",
      word: "Candle",
      es: "Vela",
      ipa: "/ˈkæn.dəl/",
      icon: "🕯️",
      category: { en: "Decor", es: "Decoración" },
      example: {
        en: "Light the vanilla-scented candle to make the room cozy.",
        es: "Enciende la vela con aroma a vainilla para hacer acogedora la sala.",
      },
    },
    {
      id: "magazine",
      word: "Magazine",
      es: "Revista",
      ipa: "/ˌmæɡ.əˈziːn/",
      icon: "📰",
      category: { en: "Reading", es: "Lectura" },
      example: {
        en: "I flipped through a design magazine while waiting.",
        es: "Hojeé una revista de diseño mientras esperaba.",
      },
    },
    {
      id: "rug",
      word: "Rug",
      alt: "Carpet",
      es: "Alfombra / Tapete",
      ipa: "/rʌɡ/",
      icon: "🧶",
      category: { en: "Textiles", es: "Textiles" },
      example: {
        en: "The woven rug feels warm under bare feet.",
        es: "La alfombra tejida se siente cálida bajo los pies descalzos.",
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
        en: "Afternoon sunlight pours through the large living room window.",
        es: "La luz de la tarde entra por la gran ventana de la sala.",
      },
    },
    {
      id: "curtains",
      word: "Curtains",
      alt: "Drapes",
      es: "Cortinas",
      ipa: "/ˈkɜːr.tənz/",
      icon: "🪟",
      category: { en: "Textiles", es: "Textiles" },
      example: {
        en: "Close the curtains at dusk for extra privacy.",
        es: "Cierra las cortinas al anochecer para mayor privacidad.",
      },
    },
    {
      id: "potted-plant",
      word: "Potted Plant",
      alt: "Houseplant",
      es: "Planta en Maceta",
      ipa: "/ˈpɒt.ɪd plænt/",
      icon: "🪴",
      category: { en: "Decor", es: "Decoración" },
      example: {
        en: "Water the potted plant once a week so its leaves stay green.",
        es: "Riega la planta en maceta una vez por semana para que siga verde.",
      },
    },
    {
      id: "television",
      word: "Television",
      alt: "TV",
      es: "Televisor / Televisión",
      ipa: "/ˈtel.ɪ.vɪʒ.ən/",
      icon: "📺",
      category: { en: "Electronics", es: "Electrónica" },
      example: {
        en: "We watched a nature documentary on the television.",
        es: "Vimos un documental de naturaleza en el televisor.",
      },
    },
    {
      id: "tv-stand",
      word: "TV Stand",
      alt: "Media Console",
      es: "Mueble de TV",
      ipa: "/ˌtiːˈviː stænd/",
      icon: "🗄️",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "All the cables are tucked neatly behind the TV stand.",
        es: "Todos los cables están ocultos ordenadamente detrás del mueble de TV.",
      },
    },
    {
      id: "speaker",
      word: "Speaker",
      es: "Altavoz / Bocina",
      ipa: "/ˈspiː.kər/",
      icon: "🔊",
      category: { en: "Electronics", es: "Electrónica" },
      example: {
        en: "Connect your phone to the wireless speaker to play jazz.",
        es: "Conecta tu teléfono a la bocina inalámbrica para escuchar jazz.",
      },
    },
    {
      id: "game-controller",
      word: "Game Controller",
      es: "Control de Videojuegos",
      ipa: "/ɡeɪm kənˈtroʊ.lər/",
      icon: "🎮",
      category: { en: "Electronics", es: "Electrónica" },
      example: {
        en: "Plug in the game controller to charge it before playing.",
        es: "Conecta el control de videojuegos para cargarlo antes de jugar.",
      },
    },
    {
      id: "wifi-router",
      word: "Wi-Fi Router",
      es: "Router Wi-Fi",
      ipa: "/ˈwaɪ.faɪ ˈraʊ.tər/",
      icon: "📡",
      category: { en: "Electronics", es: "Electrónica" },
      example: {
        en: "Restart the Wi-Fi router if the internet connection slows down.",
        es: "Reinicia el router Wi-Fi si la conexión a internet se vuelve lenta.",
      },
    },
  ];

  function buildSvg(itemAttrs, isEs) {
    return `
      <svg class="kitchen-svg" viewBox="0 0 1000 540" xmlns="http://www.w3.org/2000/svg" role="img"
        aria-label="${isEs ? "Sala de estar interactiva con 26 objetos" : "Interactive living room with 26 objects"}">
        <defs>
          <linearGradient id="lr-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f8f4ed" />
            <stop offset="100%" stop-color="#ece2d2" />
          </linearGradient>
          <linearGradient id="lr-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#60a5fa" />
            <stop offset="100%" stop-color="#dbeafe" />
          </linearGradient>
        </defs>

        <!-- Wall & Floor -->
        <rect x="0" y="0" width="1000" height="405" fill="url(#lr-wall)" />
        <rect x="0" y="395" width="1000" height="10" fill="#d6c5ae" />
        <rect x="0" y="405" width="1000" height="135" fill="#c99b6d" />
        <line x1="0" y1="448" x2="1000" y2="448" stroke="#b08256" stroke-width="1.5" />
        <line x1="0" y1="494" x2="1000" y2="494" stroke="#b08256" stroke-width="1.5" />

        <!-- 1. CEILING FAN -->
        <g ${itemAttrs("ceiling-fan")}>
          <rect x="370" y="6" width="240" height="58" fill="transparent" />
          <rect x="484" y="0" width="12" height="24" fill="#475569" />
          <ellipse cx="425" cy="28" rx="54" ry="8" fill="#7f5539" stroke="#582f0e" stroke-width="1.5" />
          <ellipse cx="555" cy="28" rx="54" ry="8" fill="#7f5539" stroke="#582f0e" stroke-width="1.5" />
          <circle cx="490" cy="30" r="14" fill="#334155" />
          <path d="M 476 34 Q 490 54 504 34 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5" />
        </g>

        <!-- 2. BOOKSHELF -->
        <g ${itemAttrs("bookshelf")}>
          <rect x="20" y="88" width="112" height="296" rx="5" fill="#8d5524" stroke="#582f0e" stroke-width="2.5" />
          <rect x="28" y="98" width="96" height="58" fill="#6f3e19" />
          <rect x="28" y="166" width="96" height="58" fill="#6f3e19" />
          <rect x="28" y="234" width="96" height="58" fill="#6f3e19" />
          <rect x="28" y="302" width="96" height="72" fill="#6f3e19" />
        </g>

        <!-- 3. BOOKS (on top two shelves) -->
        <g ${itemAttrs("books")}>
          <rect x="32" y="106" width="88" height="114" fill="transparent" />
          <rect x="34" y="114" width="14" height="42" rx="2" fill="#ef4444" />
          <rect x="50" y="108" width="12" height="48" rx="2" fill="#3b82f6" />
          <rect x="64" y="118" width="16" height="38" rx="2" fill="#22c55e" />
          <rect x="82" y="112" width="12" height="44" rx="2" fill="#f59e0b" />
          <rect x="96" y="120" width="18" height="36" rx="2" fill="#a855f7" />
          <rect x="36" y="182" width="16" height="42" rx="2" fill="#0ea5e9" />
          <rect x="54" y="176" width="14" height="48" rx="2" fill="#f97316" />
          <rect x="70" y="186" width="12" height="38" rx="2" fill="#ec4899" />
          <rect x="86" y="196" width="32" height="10" rx="2" fill="#eab308" />
          <rect x="86" y="210" width="32" height="12" rx="2" fill="#14b8a6" />
        </g>

        <!-- 4. FLOOR LAMP -->
        <g ${itemAttrs("floor-lamp")}>
          <rect x="136" y="132" width="60" height="256" fill="transparent" />
          <line x1="166" y1="186" x2="166" y2="380" stroke="#334155" stroke-width="5" />
          <ellipse cx="166" cy="382" rx="24" ry="7" fill="#334155" />
          <path d="M 142 186 L 152 138 L 180 138 L 190 186 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2" />
        </g>

        <!-- 5. WALL CLOCK -->
        <g ${itemAttrs("wall-clock")}>
          <circle cx="242" cy="112" r="32" fill="#ffffff" stroke="#334155" stroke-width="4" />
          <line x1="242" y1="112" x2="242" y2="92" stroke="#1e293b" stroke-width="3" stroke-linecap="round" />
          <line x1="242" y1="112" x2="258" y2="118" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round" />
          <circle cx="242" cy="112" r="3.5" fill="#1e293b" />
        </g>

        <!-- 6. PAINTING -->
        <g ${itemAttrs("painting")}>
          <rect x="336" y="88" width="186" height="114" rx="4" fill="#7f5539" stroke="#582f0e" stroke-width="2.5" />
          <rect x="348" y="100" width="162" height="90" fill="#bae6fd" />
          <circle cx="476" cy="124" r="14" fill="#fde047" />
          <path d="M 348 190 L 396 138 L 436 172 L 466 146 L 510 190 Z" fill="#15803d" />
          <path d="M 348 190 L 386 158 L 424 190 Z" fill="#22c55e" />
        </g>

        <!-- 7. WINDOW -->
        <g ${itemAttrs("window")}>
          <rect x="574" y="76" width="144" height="160" fill="url(#lr-sky)" stroke="#7f5539" stroke-width="5" />
          <ellipse cx="622" cy="116" rx="22" ry="10" fill="#ffffff" opacity="0.9" />
          <circle cx="688" cy="108" r="14" fill="#fef08a" />
          <line x1="646" y1="76" x2="646" y2="236" stroke="#7f5539" stroke-width="4" />
          <line x1="574" y1="156" x2="718" y2="156" stroke="#7f5539" stroke-width="4" />
          <rect x="564" y="234" width="164" height="10" rx="3" fill="#9c6644" />
        </g>

        <!-- 8. CURTAINS -->
        <g ${itemAttrs("curtains")}>
          <line x1="544" y1="68" x2="748" y2="68" stroke="#334155" stroke-width="5" stroke-linecap="round" />
          <path d="M 550 70 L 588 70 L 580 258 L 546 258 Z" fill="#0f766e" stroke="#115e59" stroke-width="2" />
          <path d="M 704 70 L 742 70 L 746 258 L 712 258 Z" fill="#0f766e" stroke="#115e59" stroke-width="2" />
        </g>

        <!-- 9. RUG (under coffee table) -->
        <g ${itemAttrs("rug")}>
          <ellipse cx="445" cy="476" rx="210" ry="48" fill="#fef3c7" stroke="#d97706" stroke-width="4" />
          <ellipse cx="445" cy="476" rx="172" ry="34" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="10 6" />
        </g>

        <!-- 10. ARMCHAIR -->
        <g ${itemAttrs("armchair")}>
          <rect x="114" y="294" width="98" height="86" rx="14" fill="#15803d" stroke="#14532d" stroke-width="2.5" />
          <rect x="104" y="336" width="22" height="58" rx="8" fill="#166534" stroke="#14532d" stroke-width="2" />
          <rect x="200" y="336" width="22" height="58" rx="8" fill="#166534" stroke="#14532d" stroke-width="2" />
          <rect x="122" y="352" width="82" height="42" rx="8" fill="#22c55e" stroke="#14532d" stroke-width="2" />
          <line x1="120" y1="394" x2="116" y2="418" stroke="#582f0e" stroke-width="6" stroke-linecap="round" />
          <line x1="206" y1="394" x2="210" y2="418" stroke="#582f0e" stroke-width="6" stroke-linecap="round" />
        </g>

        <!-- 11. OTTOMAN -->
        <g ${itemAttrs("ottoman")}>
          <rect x="128" y="438" width="84" height="36" rx="10" fill="#16a34a" stroke="#14532d" stroke-width="2" />
          <line x1="142" y1="474" x2="138" y2="494" stroke="#582f0e" stroke-width="5" stroke-linecap="round" />
          <line x1="198" y1="474" x2="202" y2="494" stroke="#582f0e" stroke-width="5" stroke-linecap="round" />
        </g>

        <!-- 12. SIDE TABLE -->
        <g ${itemAttrs("side-table")}>
          <rect x="234" y="328" width="66" height="12" rx="4" fill="#9c6644" stroke="#582f0e" stroke-width="2" />
          <line x1="244" y1="340" x2="240" y2="412" stroke="#7f5539" stroke-width="5" />
          <line x1="290" y1="340" x2="294" y2="412" stroke="#7f5539" stroke-width="5" />
          <line x1="242" y1="382" x2="292" y2="382" stroke="#7f5539" stroke-width="4" />
        </g>

        <!-- 13. VASE -->
        <g ${itemAttrs("vase")}>
          <path d="M 256 328 C 246 310 250 294 260 288 L 274 288 C 284 294 288 310 278 328 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2" />
          <line x1="264" y1="288" x2="256" y2="262" stroke="#16a34a" stroke-width="2.5" />
          <line x1="270" y1="288" x2="278" y2="260" stroke="#16a34a" stroke-width="2.5" />
          <circle cx="255" cy="258" r="7" fill="#facc15" />
          <circle cx="279" cy="256" r="7" fill="#fb7185" />
        </g>

        <!-- 14. SOFA -->
        <g ${itemAttrs("sofa")}>
          <!-- Backrest -->
          <rect x="322" y="264" width="246" height="92" rx="16" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.5" />
          <!-- Arms -->
          <rect x="308" y="314" width="26" height="84" rx="10" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2" />
          <rect x="556" y="314" width="26" height="84" rx="10" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2" />
          <!-- Seat cushions -->
          <rect x="334" y="342" width="110" height="44" rx="8" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2" />
          <rect x="446" y="342" width="110" height="44" rx="8" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2" />
          <!-- Legs -->
          <rect x="326" y="396" width="10" height="22" rx="3" fill="#582f0e" />
          <rect x="554" y="396" width="10" height="22" rx="3" fill="#582f0e" />
        </g>

        <!-- 15. THROW PILLOW -->
        <g ${itemAttrs("throw-pillow")}>
          <rect x="342" y="294" width="50" height="48" rx="12" transform="rotate(-10 367 318)" fill="#fbbf24" stroke="#b45309" stroke-width="2" />
          <circle cx="367" cy="318" r="4" fill="#b45309" />
        </g>

        <!-- 16. BLANKET -->
        <g ${itemAttrs("blanket")}>
          <path d="M 526 306 Q 556 300 578 318 L 574 388 L 534 384 Q 520 344 526 306 Z" fill="#f43f5e" stroke="#9f1239" stroke-width="2" />
          <line x1="532" y1="336" x2="574" y2="338" stroke="#ffe4e6" stroke-width="3" />
          <line x1="534" y1="358" x2="574" y2="360" stroke="#ffe4e6" stroke-width="3" />
        </g>

        <!-- 17. COFFEE TABLE -->
        <g ${itemAttrs("coffee-table")}>
          <rect x="330" y="428" width="230" height="18" rx="5" fill="#9c6644" stroke="#582f0e" stroke-width="2" />
          <rect x="346" y="446" width="10" height="46" rx="2" fill="#7f5539" />
          <rect x="534" y="446" width="10" height="46" rx="2" fill="#7f5539" />
          <rect x="356" y="472" width="178" height="8" rx="2" fill="#b08968" />
        </g>

        <!-- 18. REMOTE CONTROL -->
        <g ${itemAttrs("remote-control")}>
          <rect x="346" y="410" width="44" height="22" fill="transparent" />
          <rect x="350" y="416" width="38" height="12" rx="4" fill="#1e293b" stroke="#0f172a" stroke-width="1.5" />
          <circle cx="358" cy="422" r="2.2" fill="#ef4444" />
          <circle cx="368" cy="422" r="2" fill="#cbd5e1" />
          <circle cx="378" cy="422" r="2" fill="#cbd5e1" />
        </g>

        <!-- 19. CANDLE -->
        <g ${itemAttrs("candle")}>
          <rect x="428" y="392" width="30" height="36" fill="transparent" />
          <rect x="434" y="406" width="18" height="22" rx="3" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5" />
          <path d="M 443 392 Q 448 400 443 405 Q 438 400 443 392 Z" fill="#f97316" />
        </g>

        <!-- 20. MAGAZINE -->
        <g ${itemAttrs("magazine")}>
          <polygon points="484,428 538,428 546,416 492,416" fill="#ffffff" stroke="#64748b" stroke-width="1.5" />
          <line x1="498" y1="421" x2="534" y2="421" stroke="#3b82f6" stroke-width="2.5" />
        </g>

        <!-- 21. POTTED PLANT -->
        <g ${itemAttrs("potted-plant")}>
          <path d="M 656 364 L 704 364 L 696 426 L 664 426 Z" fill="#c2410c" stroke="#7c2d12" stroke-width="2" />
          <ellipse cx="680" cy="364" rx="24" ry="5" fill="#7c2d12" />
          <path d="M 680 362 Q 652 320 644 294 Q 674 306 680 362 Z" fill="#16a34a" stroke="#14532d" stroke-width="1.5" />
          <path d="M 680 362 Q 708 318 718 292 Q 686 306 680 362 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.5" />
          <path d="M 680 362 Q 676 300 682 268 Q 696 304 680 362 Z" fill="#15803d" stroke="#14532d" stroke-width="1.5" />
        </g>

        <!-- 22. TELEVISION -->
        <g ${itemAttrs("television")}>
          <rect x="762" y="168" width="214" height="132" rx="8" fill="#0f172a" stroke="#334155" stroke-width="3" />
          <rect x="772" y="178" width="194" height="110" rx="3" fill="#1e293b" />
          <!-- Screen glow -->
          <polygon points="784,274 834,218 874,254 912,210 954,274" fill="#38bdf8" opacity="0.35" />
          <rect x="854" y="300" width="30" height="14" fill="#334155" />
          <rect x="832" y="312" width="74" height="6" rx="3" fill="#475569" />
        </g>

        <!-- 23. TV STAND -->
        <g ${itemAttrs("tv-stand")}>
          <rect x="748" y="318" width="236" height="94" rx="6" fill="#7f5539" stroke="#582f0e" stroke-width="2.5" />
          <rect x="760" y="330" width="66" height="68" rx="4" fill="#9c6644" stroke="#582f0e" stroke-width="1.5" />
          <rect x="834" y="330" width="64" height="30" rx="4" fill="#451a03" />
          <rect x="834" y="368" width="64" height="30" rx="4" fill="#451a03" />
          <rect x="906" y="330" width="66" height="68" rx="4" fill="#9c6644" stroke="#582f0e" stroke-width="1.5" />
          <rect x="764" y="412" width="10" height="18" fill="#451a03" />
          <rect x="958" y="412" width="10" height="18" fill="#451a03" />
        </g>

        <!-- 24. SPEAKER -->
        <g ${itemAttrs("speaker")}>
          <rect x="756" y="274" width="26" height="44" rx="5" fill="#334155" stroke="#0f172a" stroke-width="1.8" />
          <circle cx="769" cy="288" r="5" fill="#94a3b8" />
          <circle cx="769" cy="304" r="7" fill="#64748b" />
        </g>

        <!-- 25. GAME CONTROLLER -->
        <g ${itemAttrs("game-controller")}>
          <rect x="842" y="334" width="48" height="24" fill="transparent" />
          <rect x="848" y="339" width="36" height="14" rx="7" fill="#e2e8f0" stroke="#475569" stroke-width="1.5" />
          <circle cx="856" cy="346" r="2.5" fill="#1e293b" />
          <circle cx="874" cy="344" r="2" fill="#ef4444" />
          <circle cx="878" cy="348" r="2" fill="#3b82f6" />
        </g>

        <!-- 26. WI-FI ROUTER -->
        <g ${itemAttrs("wifi-router")}>
          <rect x="932" y="286" width="48" height="32" fill="transparent" />
          <line x1="944" y1="306" x2="940" y2="288" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round" />
          <line x1="968" y1="306" x2="972" y2="288" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round" />
          <rect x="936" y="306" width="40" height="12" rx="3" fill="#0f172a" />
          <circle cx="944" cy="312" r="2" fill="#22c55e" />
          <circle cx="952" cy="312" r="2" fill="#38bdf8" />
        </g>
      </svg>
    `;
  }

  window.LinguaVelaScene.mount({
    rootId: "living-room-interactive-root",
    badgeId: "living-room-total-badge",
    sceneNameEn: "Living Room",
    sceneNameEs: "Sala de Estar",
    exploreTitleEn: "Explore the Living Room",
    exploreTitleEs: "Explora la Sala de Estar",
    explorePromptEn:
      "Click any object in the living room — such as the sofa, coffee table, bookshelf, or TV — to learn its English word, pronunciation, and example sentence.",
    explorePromptEs:
      "Haz clic en cualquier objeto de la sala —como el sofá, la mesa de centro, el librero o el televisor— para ver su palabra en inglés, pronunciación y ejemplo.",
    items: ITEMS,
    buildSvg,
  });
})();
