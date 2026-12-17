/**
 * LinguaVela — Interactive Vocabulary Scene: Airport & Airplane (22 Items)
 * Category under Lessons -> Vocabulary -> Airport
 * Panoramic airport terminal window overlooking the runway & plane, plus check-in, security & gate.
 */

(() => {
  "use strict";

  const ITEMS = [
    {
      id: "airplane",
      word: "Airplane",
      alt: "Aeroplane (UK) / Plane",
      aliases: ["plane", "jet", "aircraft"],
      es: "Avión",
      ipa: "/ˈer.pleɪn/",
      icon: "✈️",
      category: { en: "Tarmac & Flight", es: "Pista y Vuelo" },
      example: {
        en: "Our airplane is parked right outside the boarding gate.",
        es: "Nuestro avión está estacionado justo afuera de la puerta de embarque.",
      },
    },
    {
      id: "control-tower",
      word: "Control Tower",
      alt: "Air Traffic Control",
      aliases: ["tower", "atc"],
      es: "Torre de Control",
      ipa: "/kənˈtroʊl ˈtaʊ.ər/",
      icon: "🗼",
      category: { en: "Tarmac & Flight", es: "Pista y Vuelo" },
      example: {
        en: "Air traffic controllers in the control tower guide every takeoff and landing.",
        es: "Los controladores en la torre de control guían cada despegue y aterrizaje.",
      },
    },
    {
      id: "runway",
      word: "Runway",
      aliases: ["tarmac", "airstrip"],
      es: "Pista de Aterrizaje",
      ipa: "/ˈrʌn.weɪ/",
      icon: "🛫",
      category: { en: "Tarmac & Flight", es: "Pista y Vuelo" },
      example: {
        en: "The jet accelerated smoothly down the runway before lifting off.",
        es: "El avión aceleró suavemente por la pista antes de despegar.",
      },
    },
    {
      id: "jet-bridge",
      word: "Jet Bridge",
      alt: "Boarding Bridge",
      aliases: ["airbridge", "gangway"],
      es: "Pasillo Telescópico / Gusano",
      ipa: "/dʒet brɪdʒ/",
      icon: "🌉",
      category: { en: "Boarding Gate", es: "Puerta de Embarque" },
      example: {
        en: "Passengers walked straight through the covered jet bridge onto the plane.",
        es: "Los pasajeros caminaron directo por el pasillo telescópico hacia el avión.",
      },
    },
    {
      id: "departure-board",
      word: "Departure Board",
      alt: "Flight Information Display",
      aliases: ["flight board", "arrivals board", "screen"],
      es: "Pantalla de Salidas / Vuelos",
      ipa: "/dɪˈpɑːr.tʃər bɔːrd/",
      icon: "📺",
      category: { en: "Terminal", es: "Terminal" },
      example: {
        en: "Check the departure board to see if our flight is on time or delayed.",
        es: "Revisa la pantalla de salidas para ver si nuestro vuelo está a tiempo o retrasado.",
      },
    },
    {
      id: "boarding-gate",
      word: "Boarding Gate",
      aliases: ["gate"],
      es: "Puerta de Embarque",
      ipa: "/ˈbɔːr.dɪŋ ɡeɪt/",
      icon: "🚪",
      category: { en: "Boarding Gate", es: "Puerta de Embarque" },
      example: {
        en: "Please proceed to boarding gate B12 at least thirty minutes before departure.",
        es: "Por favor diríjase a la puerta de embarque B12 al menos treinta minutos antes.",
      },
    },
    {
      id: "checkin-counter",
      word: "Check-in Counter",
      alt: "Check-in Desk",
      aliases: ["check in", "desk"],
      es: "Mostrador de Documentación (Check-in)",
      ipa: "/ˈtʃek.ɪn ˈkaʊn.tər/",
      icon: "🛎️",
      category: { en: "Check-in", es: "Documentación" },
      example: {
        en: "Drop off your heavy suitcase at the airline check-in counter.",
        es: "Entrega tu maleta pesada en el mostrador de documentación de la aerolínea.",
      },
    },
    {
      id: "luggage-scale",
      word: "Luggage Scale",
      alt: "Baggage Scale",
      aliases: ["scale"],
      es: "Báscula de Equipaje",
      ipa: "/ˈlʌɡ.ɪdʒ skeɪl/",
      icon: "⚖️",
      category: { en: "Check-in", es: "Documentación" },
      example: {
        en: "Place your bag on the luggage scale to make sure it is under fifty pounds.",
        es: "Coloca tu maleta en la báscula de equipaje para verificar que no exceda el peso.",
      },
    },
    {
      id: "suitcase",
      word: "Suitcase",
      alt: "Checked Luggage",
      aliases: ["luggage", "baggage"],
      es: "Maleta",
      ipa: "/ˈsuːt.keɪs/",
      icon: "🧳",
      category: { en: "Luggage", es: "Equipaje" },
      example: {
        en: "Tie a bright ribbon to your suitcase so you can spot it easily at baggage claim.",
        es: "Ata un listón llamativo a tu maleta para identificarla rápido en el reclamo.",
      },
    },
    {
      id: "carry-on",
      word: "Carry-on Bag",
      alt: "Hand Luggage",
      aliases: ["carry on", "cabin bag"],
      es: "Equipaje de Mano",
      ipa: "/ˈkær.i.ɒn bæɡ/",
      icon: "🎒",
      category: { en: "Luggage", es: "Equipaje" },
      example: {
        en: "Keep your passport, charger, and medications inside your carry-on bag.",
        es: "Guarda tu pasaporte, cargador y medicinas dentro de tu equipaje de mano.",
      },
    },
    {
      id: "luggage-cart",
      word: "Luggage Cart",
      alt: "Baggage Trolley",
      aliases: ["trolley", "baggage cart"],
      es: "Carrito Portaequipaje",
      ipa: "/ˈlʌɡ.ɪdʒ kɑːrt/",
      icon: "🛒",
      category: { en: "Luggage", es: "Equipaje" },
      example: {
        en: "He loaded three large suitcases onto a luggage cart outside arrivals.",
        es: "Él cargó tres maletas grandes en un carrito portaequipaje afuera de llegadas.",
      },
    },
    {
      id: "passport",
      word: "Passport",
      es: "Pasaporte",
      ipa: "/ˈpæs.pɔːrt/",
      icon: "🛂",
      category: { en: "Travel Documents", es: "Documentos de Viaje" },
      example: {
        en: "Have your passport open to the photo page when you reach customs.",
        es: "Ten tu pasaporte abierto en la página de la foto al llegar a migración.",
      },
    },
    {
      id: "boarding-pass",
      word: "Boarding Pass",
      alt: "Flight Ticket",
      aliases: ["ticket", "pass"],
      es: "Pase de Abordar",
      ipa: "/ˈbɔːr.dɪŋ pæs/",
      icon: "🎫",
      category: { en: "Travel Documents", es: "Documentos de Viaje" },
      example: {
        en: "Scan the barcode on your boarding pass before walking onto the plane.",
        es: "Escanea el código de barras de tu pase de abordar antes de subir al avión.",
      },
    },
    {
      id: "security-scanner",
      word: "X-Ray Security Scanner",
      alt: "Baggage Scanner",
      aliases: ["scanner", "security belt"],
      es: "Escáner de Seguridad",
      ipa: "/sɪˈkjʊr.ə.ti ˈskæn.ər/",
      icon: "🔍",
      category: { en: "Security", es: "Seguridad" },
      example: {
        en: "Put your laptop in a separate bin before it goes through the security scanner.",
        es: "Pon tu laptop en una bandeja aparte antes de pasar por el escáner de seguridad.",
      },
    },
    {
      id: "metal-detector",
      word: "Metal Detector",
      alt: "Security Arch",
      aliases: ["security gate", "body scanner"],
      es: "Detector de Metales",
      ipa: "/ˈmet.əl dɪˈtek.tər/",
      icon: "🚨",
      category: { en: "Security", es: "Seguridad" },
      example: {
        en: "Empty your pockets of coins and keys before walking through the metal detector.",
        es: "Vacía tus bolsillos de monedas y llaves antes de pasar por el detector de metales.",
      },
    },
    {
      id: "security-tray",
      word: "Security Bin",
      alt: "Security Tray",
      aliases: ["tray", "plastic bin"],
      es: "Bandeja de Seguridad",
      ipa: "/sɪˈkjʊr.ə.ti bɪn/",
      icon: "📥",
      category: { en: "Security", es: "Seguridad" },
      example: {
        en: "Place your jacket, belt, and phone inside the gray security bin.",
        es: "Coloca tu chamarra, cinturón y teléfono dentro de la bandeja de seguridad.",
      },
    },
    {
      id: "baggage-claim",
      word: "Baggage Claim",
      alt: "Luggage Carousel",
      aliases: ["carousel", "conveyor"],
      es: "Reclamo de Equipaje / Banda",
      ipa: "/ˈbæɡ.ɪdʒ kleɪm/",
      icon: "🔄",
      category: { en: "Arrivals", es: "Llegadas" },
      example: {
        en: "Follow the signs to baggage claim carousel four to collect your suitcase.",
        es: "Sigue los letreros hasta la banda cuatro de reclamo de equipaje.",
      },
    },
    {
      id: "waiting-seats",
      word: "Waiting Area",
      alt: "Gate Seats",
      aliases: ["seats", "chairs", "lounge"],
      es: "Sala de Espera / Asientos",
      ipa: "/ˈweɪ.tɪŋ ˈer.i.ə/",
      icon: "💺",
      category: { en: "Boarding Gate", es: "Puerta de Embarque" },
      example: {
        en: "We found two empty seats near a charging outlet in the waiting area.",
        es: "Encontramos dos asientos vacíos cerca de un enchufe en la sala de espera.",
      },
    },
    {
      id: "neck-pillow",
      word: "Neck Pillow",
      alt: "Travel Pillow",
      aliases: ["travel pillow", "pillow"],
      es: "Almohada de Viaje / Cuello",
      ipa: "/nek ˈpɪl.oʊ/",
      icon: "🌙",
      category: { en: "Flight Comfort", es: "Comodidad de Vuelo" },
      example: {
        en: "A soft memory-foam neck pillow makes overnight flights much more comfortable.",
        es: "Una almohada de cuello suave hace mucho más cómodos los vuelos nocturnos.",
      },
    },
    {
      id: "headphones",
      word: "Headphones",
      alt: "Noise-Canceling Headphones",
      aliases: ["earphones"],
      es: "Audífonos",
      ipa: "/ˈhed.foʊnz/",
      icon: "🎧",
      category: { en: "Flight Comfort", es: "Comodidad de Vuelo" },
      example: {
        en: "Noise-canceling headphones block out engine noise while you watch a movie.",
        es: "Los audífonos con cancelación de ruido bloquean el sonido del motor.",
      },
    },
    {
      id: "luggage-tag",
      word: "Luggage Tag",
      alt: "Bag Tag",
      aliases: ["tag", "name tag"],
      es: "Etiqueta de Equipaje",
      ipa: "/ˈlʌɡ.ɪdʒ tæɡ/",
      icon: "🏷️",
      category: { en: "Luggage", es: "Equipaje" },
      example: {
        en: "Write your email and phone number on your luggage tag in case your bag is lost.",
        es: "Escribe tu correo y teléfono en la etiqueta de equipaje por si se extravía.",
      },
    },
    {
      id: "seatbelt",
      word: "Seatbelt",
      alt: "Safety Belt",
      aliases: ["seat belt", "belt"],
      es: "Cinturón de Seguridad",
      ipa: "/ˈsiːt.belt/",
      icon: "🔒",
      category: { en: "Flight Comfort", es: "Comodidad de Vuelo" },
      example: {
        en: "Please fasten your seatbelt whenever the seatbelt sign is illuminated.",
        es: "Por favor abróchese el cinturón de seguridad cuando la señal esté encendida.",
      },
    },
  ];

  function buildSvg(itemAttrs, isEs) {
    return `
      <svg class="kitchen-svg" viewBox="0 0 1000 560" xmlns="http://www.w3.org/2000/svg" role="img"
        aria-label="${isEs ? "Terminal de aeropuerto interactiva con 22 elementos" : "Interactive airport terminal scene with 22 items"}">
        <defs>
          <linearGradient id="air-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#38bdf8" />
            <stop offset="100%" stop-color="#bae6fd" />
          </linearGradient>
          <linearGradient id="air-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f1f5f9" />
            <stop offset="100%" stop-color="#cbd5e1" />
          </linearGradient>
        </defs>

        <!-- Panoramic Terminal Window Backdrop -->
        <rect x="0" y="0" width="1000" height="260" fill="url(#air-sky)" />
        <!-- Clouds -->
        <g fill="#ffffff" opacity="0.8">
          <ellipse cx="160" cy="64" rx="46" ry="18" /><ellipse cx="192" cy="68" rx="34" ry="15" />
          <ellipse cx="640" cy="54" rx="52" ry="18" /><ellipse cx="678" cy="58" rx="36" ry="14" />
        </g>

        <!-- 3. RUNWAY (Outside Window) -->
        <g ${itemAttrs("runway")}>
          <rect x="0" y="196" width="1000" height="66" fill="#475569" />
          <line x1="20" y1="228" x2="980" y2="228" stroke="#f8fafc" stroke-width="5" stroke-dasharray="28 22" />
        </g>

        <!-- 2. CONTROL TOWER (Far Left Horizon) -->
        <g ${itemAttrs("control-tower")}>
          <polygon points="94,196 106,96 130,96 142,196" fill="#e2e8f0" stroke="#475569" stroke-width="2.5" />
          <polygon points="82,96 154,96 144,64 92,64" fill="#0f172a" stroke="#334155" stroke-width="2.5" />
          <rect x="94" y="72" width="48" height="16" fill="#38bdf8" />
          <line x1="118" y1="64" x2="118" y2="42" stroke="#64748b" stroke-width="3" />
          <circle cx="118" cy="40" r="4" fill="#ef4444" />
        </g>

        <!-- 1. AIRPLANE (Parked on Runway) -->
        <g ${itemAttrs("airplane")}>
          <!-- Tail fin -->
          <polygon points="484,148 526,148 516,96 492,96" fill="#0284c7" stroke="#075985" stroke-width="2.5" />
          <!-- Fuselage -->
          <path d="M 332 162 Q 334 140 378 140 L 520 140 Q 542 144 536 168 L 368 172 Q 332 172 332 162 Z"
            fill="#ffffff" stroke="#475569" stroke-width="2.5" />
          <!-- Cockpit & Windows -->
          <path d="M 340 154 Q 348 144 364 146 L 364 156 Z" fill="#0f172a" />
          <g fill="#38bdf8">
            <rect x="380" y="148" width="9" height="8" rx="2" /><rect x="396" y="148" width="9" height="8" rx="2" />
            <rect x="412" y="148" width="9" height="8" rx="2" /><rect x="428" y="148" width="9" height="8" rx="2" />
            <rect x="444" y="148" width="9" height="8" rx="2" /><rect x="460" y="148" width="9" height="8" rx="2" />
          </g>
          <!-- Wing & Turbine -->
          <polygon points="402,164 474,164 452,190 416,190" fill="#cbd5e1" stroke="#475569" stroke-width="2" />
          <ellipse cx="434" cy="184" rx="14" ry="8" fill="#64748b" stroke="#1e293b" stroke-width="2" />
        </g>

        <!-- 4. JET BRIDGE (Connecting Terminal to Airplane) -->
        <g ${itemAttrs("jet-bridge")}>
          <polygon points="536,154 676,174 676,204 536,176" fill="#e2e8f0" stroke="#475569" stroke-width="2.5" />
          <rect x="576" y="168" width="14" height="12" fill="#38bdf8" />
          <rect x="606" y="172" width="14" height="12" fill="#38bdf8" />
          <rect x="636" y="176" width="14" height="12" fill="#38bdf8" />
          <line x1="620" y1="194" x2="620" y2="230" stroke="#334155" stroke-width="6" />
        </g>

        <!-- Terminal Window Mullions & Interior Floor -->
        <line x1="250" y1="0" x2="250" y2="260" stroke="#64748b" stroke-width="5" opacity="0.5" />
        <line x1="560" y1="0" x2="560" y2="260" stroke="#64748b" stroke-width="5" opacity="0.5" />
        <line x1="780" y1="0" x2="780" y2="260" stroke="#64748b" stroke-width="5" opacity="0.5" />
        <rect x="0" y="258" width="1000" height="302" fill="url(#air-floor)" />
        <line x1="0" y1="258" x2="1000" y2="258" stroke="#64748b" stroke-width="4" />

        <!-- 5. DEPARTURE BOARD (Top Right Hanging Display) -->
        <g ${itemAttrs("departure-board")}>
          <rect x="752" y="28" width="218" height="110" rx="10" fill="#0f172a" stroke="#475569" stroke-width="3.5" />
          <rect x="764" y="40" width="194" height="18" rx="3" fill="#1e293b" />
          <text x="774" y="54" fill="#fde047" font-family="JetBrains Mono, monospace" font-weight="700" font-size="11">10:30  NYC   B12</text>
          <text x="774" y="78" fill="#4ade80" font-family="JetBrains Mono, monospace" font-weight="700" font-size="11">11:15  LON   A04</text>
          <text x="774" y="102" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-weight="700" font-size="11">12:00  MAD   C08</text>
          <text x="774" y="124" fill="#f87171" font-family="JetBrains Mono, monospace" font-weight="700" font-size="11">12:45  TOK   D02</text>
        </g>

        <!-- 6. BOARDING GATE (Right Wall Arch & Sign) -->
        <g ${itemAttrs("boarding-gate")}>
          <rect x="810" y="220" width="144" height="122" rx="8" fill="#ffffff" stroke="#0369a1" stroke-width="3" />
          <rect x="822" y="228" width="120" height="32" rx="5" fill="#0284c7" />
          <text x="882" y="250" text-anchor="middle" fill="#ffffff" font-family="Outfit, sans-serif" font-weight="700" font-size="18">B12</text>
          <rect x="836" y="270" width="92" height="70" rx="4" fill="#e0f2fe" stroke="#94a3b8" stroke-width="2" />
        </g>

        <!-- 7. CHECK-IN COUNTER (Left Midground) -->
        <g ${itemAttrs("checkin-counter")}>
          <rect x="34" y="284" width="176" height="92" rx="8" fill="#0369a1" stroke="#0c4a6e" stroke-width="2.5" />
          <rect x="28" y="276" width="188" height="18" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="2" />
          <!-- Monitor on counter -->
          <rect x="86" y="242" width="44" height="30" rx="4" fill="#1e293b" />
          <rect x="92" y="247" width="32" height="20" rx="2" fill="#38bdf8" />
        </g>

        <!-- 8. LUGGAGE SCALE (Next to Check-in Counter) -->
        <g ${itemAttrs("luggage-scale")}>
          <rect x="218" y="346" width="84" height="28" rx="5" fill="#334155" stroke="#0f172a" stroke-width="2.5" />
          <rect x="228" y="338" width="64" height="12" rx="3" fill="#94a3b8" />
          <rect x="240" y="308" width="40" height="22" rx="4" fill="#0f172a" />
          <text x="260" y="323" text-anchor="middle" fill="#4ade80" font-family="JetBrains Mono, monospace" font-weight="700" font-size="11">18kg</text>
        </g>

        <!-- 14. SECURITY SCANNER (Center Midground) -->
        <g ${itemAttrs("security-scanner")}>
          <rect x="358" y="286" width="144" height="82" rx="8" fill="#cbd5e1" stroke="#475569" stroke-width="2.5" />
          <rect x="382" y="302" width="96" height="54" rx="4" fill="#1e293b" />
          <!-- Rubber curtain strips -->
          <line x1="398" y1="304" x2="398" y2="354" stroke="#475569" stroke-width="3" />
          <line x1="418" y1="304" x2="418" y2="354" stroke="#475569" stroke-width="3" />
          <line x1="438" y1="304" x2="438" y2="354" stroke="#475569" stroke-width="3" />
          <line x1="458" y1="304" x2="458" y2="354" stroke="#475569" stroke-width="3" />
          <!-- Roller extensions -->
          <rect x="322" y="340" width="38" height="14" rx="3" fill="#64748b" />
          <rect x="500" y="340" width="38" height="14" rx="3" fill="#64748b" />
        </g>

        <!-- 16. SECURITY BIN (On Security Rollers) -->
        <g ${itemAttrs("security-tray")}>
          <polygon points="324,322 362,322 358,340 328,340" fill="#64748b" stroke="#1e293b" stroke-width="2" />
        </g>

        <!-- 15. METAL DETECTOR (Next to Security Scanner) -->
        <g ${itemAttrs("metal-detector")}>
          <path d="M 556 374 V 256 H 632 V 374" fill="none" stroke="#334155" stroke-width="14" stroke-linejoin="round" />
          <rect x="576" y="250" width="36" height="12" rx="4" fill="#22c55e" />
        </g>

        <!-- 18. WAITING AREA SEATS (Right Midground) -->
        <g ${itemAttrs("waiting-seats")}>
          <rect x="664" y="316" width="128" height="14" rx="4" fill="#475569" />
          <rect x="670" y="286" width="34" height="44" rx="6" fill="#0ea5e9" stroke="#0369a1" stroke-width="2" />
          <rect x="711" y="286" width="34" height="44" rx="6" fill="#0ea5e9" stroke="#0369a1" stroke-width="2" />
          <rect x="752" y="286" width="34" height="44" rx="6" fill="#0ea5e9" stroke="#0369a1" stroke-width="2" />
          <line x1="680" y1="330" x2="680" y2="366" stroke="#334155" stroke-width="5" />
          <line x1="774" y1="330" x2="774" y2="366" stroke="#334155" stroke-width="5" />
        </g>

        <!-- ==================== FOREGROUND: LUGGAGE, CAROUSEL & TRAVEL ITEMS ==================== -->
        <!-- 11. LUGGAGE CART (Bottom Left) -->
        <g ${itemAttrs("luggage-cart")}>
          <path d="M 46 416 L 66 516 L 194 516" fill="none" stroke="#475569" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
          <rect x="34" y="408" width="28" height="12" rx="4" fill="#ef4444" />
          <circle cx="80" cy="532" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="3.5" />
          <circle cx="176" cy="532" r="14" fill="#1e293b" stroke="#94a3b8" stroke-width="3.5" />
        </g>

        <!-- 9. SUITCASE (On Luggage Cart) -->
        <g ${itemAttrs("suitcase")}>
          <rect x="82" y="424" width="76" height="88" rx="10" fill="#ef4444" stroke="#991b1b" stroke-width="2.5" />
          <path d="M 104 424 V 398 H 136 V 424" fill="none" stroke="#334155" stroke-width="5" />
          <line x1="100" y1="438" x2="100" y2="498" stroke="#fca5a5" stroke-width="4" stroke-linecap="round" />
          <line x1="120" y1="438" x2="120" y2="498" stroke="#fca5a5" stroke-width="4" stroke-linecap="round" />
          <line x1="140" y1="438" x2="140" y2="498" stroke="#fca5a5" stroke-width="4" stroke-linecap="round" />
        </g>

        <!-- 21. LUGGAGE TAG (Attached to Suitcase Handle) -->
        <g ${itemAttrs("luggage-tag")}>
          <rect x="148" y="404" width="34" height="22" rx="4" fill="#fde047" stroke="#b45309" stroke-width="2" />
          <line x1="154" y1="412" x2="174" y2="412" stroke="#78350f" stroke-width="2" />
          <line x1="154" y1="418" x2="168" y2="418" stroke="#78350f" stroke-width="2" />
        </g>

        <!-- 10. CARRY-ON BAG (Next to Cart) -->
        <g ${itemAttrs("carry-on")}>
          <rect x="220" y="438" width="66" height="82" rx="14" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.5" />
          <rect x="234" y="476" width="38" height="32" rx="6" fill="#1d4ed8" stroke="#93c5fd" stroke-width="1.5" />
          <path d="M 240 438 V 418 H 266 V 438" fill="none" stroke="#334155" stroke-width="4.5" />
        </g>

        <!-- 17. BAGGAGE CLAIM CAROUSEL (Bottom Right Oval) -->
        <g ${itemAttrs("baggage-claim")}>
          <ellipse cx="818" cy="472" rx="146" ry="52" fill="#334155" stroke="#0f172a" stroke-width="3" />
          <ellipse cx="818" cy="472" rx="100" ry="28" fill="#cbd5e1" stroke="#64748b" stroke-width="2" />
          <rect x="734" y="434" width="44" height="28" rx="5" fill="#f59e0b" stroke="#92400e" stroke-width="2" />
          <rect x="854" y="482" width="48" height="28" rx="5" fill="#10b981" stroke="#065f46" stroke-width="2" />
        </g>

        <!-- Travel Essentials Tray (Bottom Center Foreground) -->
        <rect x="316" y="416" width="330" height="122" rx="14" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5" />

        <!-- 12. PASSPORT -->
        <g ${itemAttrs("passport")}>
          <rect x="336" y="434" width="54" height="76" rx="5" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.5" />
          <circle cx="363" cy="468" r="14" fill="none" stroke="#fde047" stroke-width="2" />
          <line x1="349" y1="468" x2="377" y2="468" stroke="#fde047" stroke-width="1.5" />
          <line x1="363" y1="454" x2="363" y2="482" stroke="#fde047" stroke-width="1.5" />
        </g>

        <!-- 13. BOARDING PASS -->
        <g ${itemAttrs("boarding-pass")}>
          <rect x="406" y="446" width="82" height="52" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2" />
          <rect x="406" y="446" width="82" height="14" rx="4" fill="#0284c7" />
          <line x1="466" y1="460" x2="466" y2="498" stroke="#0284c7" stroke-width="2" stroke-dasharray="3 3" />
          <line x1="416" y1="472" x2="454" y2="472" stroke="#334155" stroke-width="3" />
          <line x1="416" y1="484" x2="446" y2="484" stroke="#64748b" stroke-width="2.5" />
        </g>

        <!-- 19. NECK PILLOW -->
        <g ${itemAttrs("neck-pillow")}>
          <path d="M 508 492 Q 502 442 536 442 Q 570 442 564 492 Q 554 504 548 486 Q 548 462 536 462 Q 524 462 524 486 Q 518 504 508 492 Z"
            fill="#a78bfa" stroke="#6d28d9" stroke-width="2.5" />
        </g>

        <!-- 20. HEADPHONES -->
        <g ${itemAttrs("headphones")}>
          <path d="M 588 474 A 24 24 0 0 1 632 474" fill="none" stroke="#1e293b" stroke-width="6" stroke-linecap="round" />
          <rect x="580" y="472" width="14" height="24" rx="5" fill="#0f172a" stroke="#38bdf8" stroke-width="2" />
          <rect x="626" y="472" width="14" height="24" rx="5" fill="#0f172a" stroke="#38bdf8" stroke-width="2" />
        </g>

        <!-- 22. SEATBELT (Bottom Edge of Tray) -->
        <g ${itemAttrs("seatbelt")}>
          <rect x="414" y="510" width="134" height="16" rx="3" fill="#334155" />
          <rect x="464" y="505" width="34" height="26" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="2" />
          <line x1="478" y1="507" x2="478" y2="529" stroke="#475569" stroke-width="2" />
        </g>
      </svg>
    `;
  }

  window.LinguaVelaScene.mount({
    rootId: "airport-interactive-root",
    badgeId: "airport-total-badge",
    sceneNameEn: "Airport",
    sceneNameEs: "Aeropuerto",
    itemNounEn: "item",
    itemNounPluralEn: "items",
    itemNounEs: "elemento",
    itemNounPluralEs: "elementos",
    inSceneEn: "at the airport",
    inSceneEs: "en el aeropuerto",
    listPlaceholderEn: "e.g. Passport, Boarding Pass, Airplane, Suitcase, Runway...",
    listPlaceholderEs: "Ej. Passport, Boarding Pass, Airplane, Suitcase, Runway...",
    exploreTitleEn: "Explore the Airport Terminal",
    exploreTitleEs: "Explora el Aeropuerto",
    explorePromptEn:
      "Click any travel object or zone — such as the airplane, control tower, departure board, check-in counter, security scanner, passport, or boarding pass — to master travel English.",
    explorePromptEs:
      "Haz clic en cualquier zona u objeto de viaje —como el avión, la torre de control, la pantalla de salidas, el mostrador, el pasaporte o el pase de abordar— para dominar el inglés de viajes.",
    items: ITEMS,
    buildSvg,
  });
})();
