/**
 * LinguaVela — Interactive Vocabulary Scene: Car Engine Bay / Motor (24 Parts)
 * Category under Lessons -> Vocabulary -> Car Engine (Motor)
 * Overhead "Hood Open View" inspired by technical engine bay diagrams,
 * styled in LinguaVela's clean flat-vector aesthetic.
 */

(() => {
  "use strict";

  const ITEMS = [
    {
      id: "radiator",
      word: "Radiator",
      es: "Radiador",
      ipa: "/ˈreɪ.di.eɪ.tər/",
      icon: "🌡️",
      category: { en: "Cooling System", es: "Sistema de Enfriamiento" },
      example: {
        en: "Coolant flows through the radiator fins to release heat from the engine.",
        es: "El anticongelante circula por las aletas del radiador para disipar el calor del motor.",
      },
    },
    {
      id: "cooling-fan",
      word: "Cooling Fan",
      alt: "Radiator Fan",
      es: "Ventilador de Enfriamiento",
      ipa: "/ˈkuː.lɪŋ fæn/",
      icon: "🌀",
      category: { en: "Cooling System", es: "Sistema de Enfriamiento" },
      example: {
        en: "The electric cooling fan turns on automatically when the car is idling in traffic.",
        es: "El ventilador de enfriamiento se enciende automáticamente cuando el auto está detenido en el tráfico.",
      },
    },
    {
      id: "washer-reservoir",
      word: "Washer Fluid Reservoir",
      alt: "Windshield Washer Tank",
      aliases: ["washer fluid", "windshield washer fluid reservoir", "washer tank"],
      es: "Depósito de Líquido Limpiaparabrisas",
      ipa: "/ˈwɒʃ.ər ˈfluː.ɪd ˈrez.ər.vwɑːr/",
      icon: "💧",
      category: { en: "Fluids & Maintenance", es: "Fluidos y Mantenimiento" },
      example: {
        en: "Top up the washer fluid reservoir with blue cleaning solution before a road trip.",
        es: "Rellena el depósito del limpiaparabrisas con líquido azul antes de salir a carretera.",
      },
    },
    {
      id: "fuse-box",
      word: "Fuse Box",
      alt: "Relay Box",
      aliases: ["fuses", "relays", "fuse and relay box"],
      es: "Caja de Fusibles y Relés",
      ipa: "/fjuːz bɒks/",
      icon: "⚡",
      category: { en: "Electrical System", es: "Sistema Eléctrico" },
      example: {
        en: "If your headlights stop working, check the diagram inside the fuse box cover.",
        es: "Si las luces dejan de funcionar, revisa el diagrama dentro de la tapa de la caja de fusibles.",
      },
    },
    {
      id: "battery",
      word: "Battery",
      alt: "Car Battery",
      es: "Batería / Acumulador",
      ipa: "/ˈbæt.ər.i/",
      icon: "🔋",
      category: { en: "Electrical System", es: "Sistema Eléctrico" },
      example: {
        en: "Cold winter mornings can drain an old car battery.",
        es: "Las mañanas frías de invierno pueden descargar una batería vieja.",
      },
    },
    {
      id: "positive-terminal",
      word: "Positive Terminal",
      aliases: ["positive post", "red terminal"],
      es: "Terminal Positivo (+)",
      ipa: "/ˈpɒz.ə.tɪv ˈtɜːr.mɪ.nəl/",
      icon: "➕",
      category: { en: "Electrical System", es: "Sistema Eléctrico" },
      example: {
        en: "Connect the red jumper cable clamp to the positive terminal first.",
        es: "Conecta primero la pinza roja de los cables pasacorriente al terminal positivo.",
      },
    },
    {
      id: "negative-terminal",
      word: "Negative Terminal",
      aliases: ["negative post", "ground terminal"],
      es: "Terminal Negativo (−)",
      ipa: "/ˈneɡ.ə.tɪv ˈtɜːr.mɪ.nəl/",
      icon: "➖",
      category: { en: "Electrical System", es: "Sistema Eléctrico" },
      example: {
        en: "Always disconnect the black cable from the negative terminal before servicing electronics.",
        es: "Desconecta siempre el cable negro del terminal negativo antes de dar servicio eléctrico.",
      },
    },
    {
      id: "coolant-overflow-hose",
      word: "Coolant Overflow Hose",
      alt: "Overflow Tube",
      aliases: ["overflow hose", "coolant hose"],
      es: "Manguera de Retorno / Rebose",
      ipa: "/ˈkuː.lənt ˈoʊ.vər.floʊ hoʊz/",
      icon: "〰️",
      category: { en: "Cooling System", es: "Sistema de Enfriamiento" },
      example: {
        en: "Inspect the rubber coolant overflow hose for cracks or leaks.",
        es: "Inspecciona la manguera de rebose de anticongelante en busca de grietas o fugas.",
      },
    },
    {
      id: "wiring-harness",
      word: "Wiring Harness",
      alt: "Electrical Harness",
      aliases: ["wires", "cables"],
      es: "Arnés de Cables Eléctricos",
      ipa: "/ˈwaɪə.rɪŋ ˈhɑːr.nəs/",
      icon: "🔌",
      category: { en: "Electrical System", es: "Sistema Eléctrico" },
      example: {
        en: "The wiring harness bundles sensors and power cables neatly around the engine bay.",
        es: "El arnés eléctrico agrupa y protege los cables de sensores y corriente en el compartimento.",
      },
    },
    {
      id: "engine-cover",
      word: "Engine Cover",
      alt: "Inline-4 Engine",
      aliases: ["engine block", "motor", "cylinder head cover"],
      es: "Cubierta del Motor (4 en Línea)",
      ipa: "/ˈen.dʒɪn ˈkʌv.ər/",
      icon: "⚙️",
      category: { en: "Core Engine", es: "Motor Principal" },
      example: {
        en: "The molded black engine cover reduces noise and protects the ignition coils underneath.",
        es: "La cubierta negra del motor reduce el ruido y protege las bobinas de encendido debajo.",
      },
    },
    {
      id: "oil-filler-cap",
      word: "Oil Filler Cap",
      alt: "Oil Cap",
      es: "Tapón de Llenado de Aceite",
      ipa: "/ɔɪl ˈfɪl.ər kæp/",
      icon: "🛢️",
      category: { en: "Lubrication", es: "Lubricación" },
      example: {
        en: "Unscrew the oil filler cap on top of the engine to pour in fresh motor oil.",
        es: "Desenrosca el tapón de llenado de aceite en la parte superior para verter aceite nuevo.",
      },
    },
    {
      id: "alternator",
      word: "Alternator",
      es: "Alternador",
      ipa: "/ˈɔːl.tər.neɪ.tər/",
      icon: "⚡",
      category: { en: "Electrical System", es: "Sistema Eléctrico" },
      example: {
        en: "While you drive, the alternator recharges the battery and powers the electronics.",
        es: "Mientras conduces, el alternador recarga la batería y alimenta el sistema eléctrico.",
      },
    },
    {
      id: "ac-compressor",
      word: "AC Compressor",
      alt: "Air Conditioning Compressor",
      aliases: ["compressor"],
      es: "Compresor del Aire Acondicionado",
      ipa: "/ˌeɪˈsiː kəmˈpres.ər/",
      icon: "❄️",
      category: { en: "Accessory Drive", es: "Accesorios del Motor" },
      example: {
        en: "The AC compressor pressurizes refrigerant to blow cold air into the cabin.",
        es: "El compresor del aire acondicionado presuriza el gas refrigerante para enfriar la cabina.",
      },
    },
    {
      id: "serpentine-belt",
      word: "Serpentine Belt",
      alt: "Drive Belt",
      aliases: ["fan belt", "accessory belt", "belt"],
      es: "Banda Serpentina / Correa de Accesorios",
      ipa: "/ˈsɜːr.pən.tiːn belt/",
      icon: "➰",
      category: { en: "Accessory Drive", es: "Accesorios del Motor" },
      example: {
        en: "A squealing noise under the hood often means the serpentine belt is worn out.",
        es: "Un chillido bajo el cofre suele indicar que la banda serpentina está desgastada.",
      },
    },
    {
      id: "belt-tensioner",
      word: "Belt Tensioner",
      alt: "Tensioner Pulley",
      aliases: ["tensioner", "pulley"],
      es: "Tensor de la Banda",
      ipa: "/belt ˈten.ʃən.ər/",
      icon: "🔩",
      category: { en: "Accessory Drive", es: "Accesorios del Motor" },
      example: {
        en: "Use a wrench on the belt tensioner to release pressure and slide off the belt.",
        es: "Usa una llave en el tensor de la banda para liberar presión y retirar la correa.",
      },
    },
    {
      id: "exhaust-manifold",
      word: "Exhaust Manifold",
      alt: "Exhaust Pipe",
      aliases: ["manifold", "exhaust header"],
      es: "Múltiple de Escape",
      ipa: "/ɪɡˈzɔːst ˈmæn.ɪ.foʊld/",
      icon: "💨",
      category: { en: "Core Engine", es: "Motor Principal" },
      example: {
        en: "Never touch the exhaust manifold after driving because it gets extremely hot.",
        es: "Nunca toques el múltiple de escape después de conducir porque alcanza temperaturas muy altas.",
      },
    },
    {
      id: "oil-dipstick",
      word: "Oil Dipstick",
      alt: "Dipstick",
      aliases: ["yellow dipstick"],
      es: "Bayoneta / Varilla Medidora de Aceite",
      ipa: "/ɔɪl ˈdɪp.stɪk/",
      icon: "🟡",
      category: { en: "Lubrication", es: "Lubricación" },
      example: {
        en: "Pull the yellow oil dipstick, wipe it clean, and reinsert it to check the oil level.",
        es: "Jala la varilla amarilla de aceite, límpiala y vuelve a insertarla para medir el nivel.",
      },
    },
    {
      id: "coolant-reservoir",
      word: "Coolant Reservoir",
      alt: "Expansion Tank",
      aliases: ["antifreeze tank", "coolant tank"],
      es: "Depósito de Anticongelante / Tanque de Expansión",
      ipa: "/ˈkuː.lənt ˈrez.ər.vwɑːr/",
      icon: "🧪",
      category: { en: "Cooling System", es: "Sistema de Enfriamiento" },
      example: {
        en: "Make sure the liquid inside the coolant reservoir stays between the MIN and MAX lines.",
        es: "Asegúrate de que el nivel del depósito de anticongelante esté entre las marcas MIN y MAX.",
      },
    },
    {
      id: "coolant-cap",
      word: "Coolant Cap",
      alt: "Pressure Cap",
      es: "Tapón de Presión del Anticongelante",
      ipa: "/ˈkuː.lənt kæp/",
      icon: "⚠️",
      category: { en: "Cooling System", es: "Sistema de Enfriamiento" },
      example: {
        en: "Never open the pressurized coolant cap while the engine is still hot.",
        es: "Nunca abras el tapón presurizado del anticongelante mientras el motor siga caliente.",
      },
    },
    {
      id: "air-filter-box",
      word: "Air Filter Box",
      alt: "Air Box",
      aliases: ["air filter", "air cleaner"],
      es: "Caja del Filtro de Aire",
      ipa: "/er ˈfɪl.tər bɒks/",
      icon: "🌬️",
      category: { en: "Air Intake", es: "Admisión de Aire" },
      example: {
        en: "Unclip the air filter box once a year to replace the dusty paper filter inside.",
        es: "Destraba la caja del filtro de aire una vez al año para cambiar el filtro empolvado.",
      },
    },
    {
      id: "air-intake-hose",
      word: "Air Intake Hose",
      alt: "Intake Duct",
      aliases: ["intake hose", "air hose"],
      es: "Manguera / Ducto de Admisión de Aire",
      ipa: "/er ˈɪn.teɪk hoʊz/",
      icon: "🌀",
      category: { en: "Air Intake", es: "Admisión de Aire" },
      example: {
        en: "Clean filtered air travels through the ribbed air intake hose into the engine.",
        es: "El aire limpio pasa por la manguera corrugada de admisión directo hacia el motor.",
      },
    },
    {
      id: "power-steering-reservoir",
      word: "Power Steering Reservoir",
      alt: "Power Steering Fluid Tank",
      aliases: ["power steering fluid"],
      es: "Depósito de Líquido de Dirección Hidráulica",
      ipa: "/ˈpaʊ.ər ˈstɪr.ɪŋ ˈrez.ər.vwɑːr/",
      icon: "🛞",
      category: { en: "Fluids & Maintenance", es: "Fluidos y Mantenimiento" },
      example: {
        en: "Low fluid in the power steering reservoir can make turning the wheel feel stiff.",
        es: "Un nivel bajo en el depósito de dirección hidráulica puede hacer pesado el volante.",
      },
    },
    {
      id: "brake-fluid-reservoir",
      word: "Brake Fluid Reservoir",
      aliases: ["brake fluid", "dot 4 reservoir"],
      es: "Depósito de Líquido de Frenos (DOT 4)",
      ipa: "/breɪk ˈfluː.ɪd ˈrez.ər.vwɑːr/",
      icon: "🛑",
      category: { en: "Fluids & Maintenance", es: "Fluidos y Mantenimiento" },
      example: {
        en: "Use only fresh DOT 4 fluid from a sealed bottle when filling the brake fluid reservoir.",
        es: "Usa únicamente líquido DOT 4 nuevo y sellado al rellenar el depósito de frenos.",
      },
    },
    {
      id: "strut-tower",
      word: "Strut Tower",
      alt: "Vehicle Frame",
      aliases: ["shock tower", "chassis frame"],
      es: "Torreta de Suspensión / Bastidor",
      ipa: "/strʌt ˈtaʊ.ər/",
      icon: "🛡️",
      category: { en: "Chassis & Frame", es: "Chasis y Estructura" },
      example: {
        en: "The front suspension bolts directly into the reinforced steel strut tower on each side.",
        es: "La suspensión delantera se atornilla directamente en la torreta de acero a cada lado.",
      },
    },
  ];

  function buildSvg(itemAttrs, isEs) {
    return `
      <svg class="kitchen-svg" viewBox="0 0 1000 560" xmlns="http://www.w3.org/2000/svg" role="img"
        aria-label="${isEs ? "Compartimento del motor interactivo con 24 piezas" : "Interactive car engine bay with 24 parts"}">
        <defs>
          <linearGradient id="eng-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f8f3e8" />
            <stop offset="100%" stop-color="#efe6d5" />
          </linearGradient>
          <linearGradient id="eng-bay-well" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1e293b" />
            <stop offset="55%" stop-color="#273449" />
            <stop offset="100%" stop-color="#0f172a" />
          </linearGradient>
          <linearGradient id="eng-cover-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#334155" />
            <stop offset="50%" stop-color="#1e293b" />
            <stop offset="100%" stop-color="#0f172a" />
          </linearGradient>
          <linearGradient id="eng-metal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#e2e8f0" />
            <stop offset="50%" stop-color="#94a3b8" />
            <stop offset="100%" stop-color="#64748b" />
          </linearGradient>
          <linearGradient id="eng-rad-fins" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#94a3b8" />
            <stop offset="25%" stop-color="#cbd5e1" />
            <stop offset="50%" stop-color="#94a3b8" />
            <stop offset="75%" stop-color="#cbd5e1" />
            <stop offset="100%" stop-color="#94a3b8" />
          </linearGradient>
          <linearGradient id="eng-tank-glass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f8fafc" stop-opacity="0.95" />
            <stop offset="100%" stop-color="#cbd5e1" stop-opacity="0.92" />
          </linearGradient>
        </defs>

        <!-- Parchment / Workshop Background -->
        <rect x="0" y="0" width="1000" height="560" fill="url(#eng-bg)" />

        <!-- Vehicle Body Outer Fenders & Open Hood Cowl (Overhead Perspective) -->
        <path d="M 135 8 L 865 8 L 948 532 L 52 532 Z" fill="#e2e8f0" stroke="#64748b" stroke-width="3" />
        <path d="M 155 18 L 845 18 L 916 516 L 84 516 Z" fill="#cbd5e1" stroke="#475569" stroke-width="2" />

        <!-- Hood Hinges at Top Left & Top Right -->
        <rect x="172" y="6" width="24" height="32" rx="4" fill="#64748b" stroke="#334155" stroke-width="2" />
        <rect x="804" y="6" width="24" height="32" rx="4" fill="#64748b" stroke="#334155" stroke-width="2" />
        <rect x="205" y="16" width="590" height="18" rx="4" fill="#334155" />

        <!-- Deep Engine Compartment Cavity -->
        <path d="M 184 36 L 816 36 L 876 500 L 124 500 Z" fill="url(#eng-bay-well)" stroke="#0f172a" stroke-width="3" />

        <!-- Subtle Alloy Engine Block & Pulley Housing Visible Below Cover -->
        <path d="M 326 260 L 676 260 L 692 442 L 308 442 Z" fill="#94a3b8" stroke="#475569" stroke-width="2.5" />
        <rect x="358" y="346" width="280" height="96" rx="12" fill="#cbd5e1" stroke="#64748b" stroke-width="2" />
        <!-- Idler & Crank Pulleys background -->
        <circle cx="422" cy="396" r="24" fill="#475569" stroke="#1e293b" stroke-width="3" />
        <circle cx="422" cy="396" r="9" fill="#cbd5e1" />
        <circle cx="598" cy="412" r="26" fill="#475569" stroke="#1e293b" stroke-width="3" />
        <circle cx="598" cy="412" r="10" fill="#cbd5e1" />

        <!-- 24. STRUT TOWERS (Left & Right Reinforced Suspension Domes) -->
        <g ${itemAttrs("strut-tower")}>
          <!-- Left Strut Tower -->
          <path d="M 140 160 Q 214 162 216 232 Q 214 294 134 298 Z" fill="#cbd5e1" stroke="#475569" stroke-width="2.5" />
          <circle cx="176" cy="214" r="22" fill="#94a3b8" stroke="#334155" stroke-width="2" />
          <circle cx="176" cy="184" r="4" fill="#334155" />
          <circle cx="198" cy="228" r="4" fill="#334155" />
          <circle cx="154" cy="228" r="4" fill="#334155" />
          <!-- Right Strut Tower -->
          <path d="M 860 160 Q 786 162 784 232 Q 786 294 866 298 Z" fill="#cbd5e1" stroke="#475569" stroke-width="2.5" />
          <circle cx="824" cy="214" r="22" fill="#94a3b8" stroke="#334155" stroke-width="2" />
          <circle cx="824" cy="184" r="4" fill="#334155" />
          <circle cx="802" cy="228" r="4" fill="#334155" />
          <circle cx="846" cy="228" r="4" fill="#334155" />
        </g>

        <!-- 1. RADIATOR (Wide Finned Heat Exchanger at Front/Top) -->
        <g ${itemAttrs("radiator")}>
          <rect x="276" y="42" width="448" height="106" rx="8" fill="#64748b" stroke="#334155" stroke-width="2.5" />
          <rect x="288" y="48" width="424" height="18" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.5" />
          <rect x="292" y="68" width="416" height="72" fill="url(#eng-rad-fins)" stroke="#475569" stroke-width="1.5" />
          <!-- Vertical Cooling Fins Pattern -->
          <path d="M 312 68 V 140 M 332 68 V 140 M 352 68 V 140 M 372 68 V 140 M 392 68 V 140 M 412 68 V 140 M 588 68 V 140 M 608 68 V 140 M 628 68 V 140 M 648 68 V 140 M 668 68 V 140 M 688 68 V 140"
            stroke="#475569" stroke-width="2" opacity="0.55" />
          <!-- Mounting pins -->
          <circle cx="340" cy="57" r="5" fill="#475569" />
          <circle cx="500" cy="57" r="5" fill="#475569" />
          <circle cx="660" cy="57" r="5" fill="#475569" />
          <!-- Airflow Blue Arrows (matching diagram style without text spoilers) -->
          <path d="M 346 84 Q 388 86 418 96" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round" />
          <polygon points="424,98 412,90 414,102" fill="#38bdf8" />
          <path d="M 346 116 Q 388 114 418 108" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round" />
          <polygon points="424,106 414,102 412,114" fill="#38bdf8" />
          <path d="M 654 84 Q 612 86 582 96" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round" />
          <polygon points="576,98 588,90 586,102" fill="#38bdf8" />
          <path d="M 654 116 Q 612 114 582 108" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round" />
          <polygon points="576,106 586,102 588,114" fill="#38bdf8" />
        </g>

        <!-- 2. COOLING FAN (Central Shroud & Curved Blades on Radiator) -->
        <g ${itemAttrs("cooling-fan")}>
          <circle cx="500" cy="104" r="54" fill="#1e293b" stroke="#cbd5e1" stroke-width="3.5" />
          <!-- Fan Blades -->
          <path d="M 500 104 L 486 56 Q 508 54 514 72 Z" fill="#cbd5e1" />
          <path d="M 500 104 L 542 74 Q 552 92 536 104 Z" fill="#cbd5e1" />
          <path d="M 500 104 L 544 128 Q 532 146 514 136 Z" fill="#cbd5e1" />
          <path d="M 500 104 L 492 152 Q 470 148 474 128 Z" fill="#cbd5e1" />
          <path d="M 500 104 L 452 116 Q 448 94 468 90 Z" fill="#cbd5e1" />
          <path d="M 500 104 L 464 68 Q 480 54 494 72 Z" fill="#94a3b8" />
          <circle cx="500" cy="104" r="16" fill="#94a3b8" stroke="#334155" stroke-width="2.5" />
          <circle cx="500" cy="104" r="5" fill="#334155" />
        </g>

        <!-- 3. WINDSHIELD WASHER FLUID RESERVOIR (Top-Left Blue Tank) -->
        <g ${itemAttrs("washer-reservoir")}>
          <rect x="166" y="76" width="92" height="86" rx="14" fill="url(#eng-tank-glass)" stroke="#475569" stroke-width="2.5" />
          <!-- Blue Washer Fluid Level -->
          <path d="M 170 112 L 254 112 L 254 148 Q 254 158 244 158 L 180 158 Q 170 158 170 148 Z" fill="#38bdf8" opacity="0.82" />
          <line x1="170" y1="112" x2="254" y2="112" stroke="#0284c7" stroke-width="2" />
          <!-- Reservoir Cap with Windshield Spray Symbol -->
          <ellipse cx="212" cy="76" rx="22" ry="10" fill="#e2e8f0" stroke="#334155" stroke-width="2" />
          <path d="M 204 77 Q 212 70 220 77" fill="none" stroke="#0284c7" stroke-width="2" />
        </g>

        <!-- 8. COOLANT OVERFLOW HOSE (Running Along Left Channel) -->
        <g ${itemAttrs("coolant-overflow-hose")}>
          <path d="M 276 74 Q 154 88 134 198 Q 112 310 92 468" fill="none" stroke="#334155" stroke-width="11" stroke-linecap="round" />
          <path d="M 276 74 Q 154 88 134 198 Q 112 310 92 468" fill="none" stroke="#64748b" stroke-width="3" stroke-dasharray="10 8" stroke-linecap="round" />
        </g>

        <!-- 4. FUSE BOX / RELAY BOX (Mid-Left Black Electrical Box) -->
        <g ${itemAttrs("fuse-box")}>
          <rect x="142" y="198" width="104" height="96" rx="8" fill="#1e293b" stroke="#0f172a" stroke-width="3" />
          <rect x="150" y="206" width="88" height="68" rx="5" fill="#334155" stroke="#475569" stroke-width="1.5" />
          <!-- Clips & Lightning Bolt -->
          <rect x="138" y="224" width="6" height="18" rx="2" fill="#94a3b8" />
          <rect x="244" y="224" width="6" height="18" rx="2" fill="#94a3b8" />
          <polygon points="198,220 186,240 196,240 190,258 206,236 196,236" fill="#fbbf24" />
        </g>

        <!-- 9. WIRING HARNESS (Multi-Colored Bundled Wires on Left Side) -->
        <g ${itemAttrs("wiring-harness")}>
          <path d="M 218 294 Q 238 350 236 426 Q 236 488 308 514" fill="none" stroke="#0f172a" stroke-width="15" stroke-linecap="round" />
          <path d="M 216 294 Q 234 350 232 426 Q 232 488 304 516" fill="none" stroke="#ef4444" stroke-width="3" stroke-linecap="round" />
          <path d="M 220 294 Q 238 350 236 426 Q 236 488 310 512" fill="none" stroke="#facc15" stroke-width="2.8" stroke-linecap="round" />
          <path d="M 224 294 Q 242 350 240 426 Q 240 486 314 508" fill="none" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round" />
          <!-- Branch wire to Tensioner / Sensors -->
          <path d="M 240 412 Q 280 456 364 468" fill="none" stroke="#22c55e" stroke-width="3" stroke-linecap="round" />
        </g>

        <!-- 5. BATTERY (Lower-Left 12V Car Battery) -->
        <g ${itemAttrs("battery")}>
          <rect x="102" y="352" width="122" height="114" rx="8" fill="#1e293b" stroke="#0f172a" stroke-width="3" />
          <rect x="108" y="360" width="110" height="36" rx="4" fill="#334155" />
          <rect x="116" y="408" width="94" height="44" rx="4" fill="#0f172a" stroke="#475569" stroke-width="1.5" />
          <!-- Green Charge Indicator Eye & Battery Bars -->
          <circle cx="163" cy="378" r="6" fill="#22c55e" stroke="#0f172a" stroke-width="1.5" />
          <text x="163" y="436" text-anchor="middle" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-weight="700" font-size="15">12V</text>
        </g>

        <!-- 6. POSITIVE TERMINAL (+ Red Cap on Battery) -->
        <g ${itemAttrs("positive-terminal")}>
          <rect x="112" y="330" width="32" height="30" rx="5" fill="#ef4444" stroke="#991b1b" stroke-width="2.5" />
          <line x1="128" y1="337" x2="128" y2="353" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" />
          <line x1="120" y1="345" x2="136" y2="345" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" />
        </g>

        <!-- 7. NEGATIVE TERMINAL (- Dark Clamp on Battery) -->
        <g ${itemAttrs("negative-terminal")}>
          <rect x="182" y="330" width="32" height="30" rx="5" fill="#64748b" stroke="#1e293b" stroke-width="2.5" />
          <line x1="190" y1="345" x2="206" y2="345" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" />
        </g>

        <!-- 12. ALTERNATOR (Upper-Left Ribbed Silver Generator Housing) -->
        <g ${itemAttrs("alternator")}>
          <rect x="268" y="218" width="92" height="106" rx="18" fill="url(#eng-metal)" stroke="#334155" stroke-width="2.5" />
          <!-- Cooling Slots Revealing Copper Windings -->
          <rect x="284" y="236" width="60" height="10" rx="3" fill="#b45309" />
          <rect x="284" y="254" width="60" height="10" rx="3" fill="#b45309" />
          <rect x="284" y="272" width="60" height="10" rx="3" fill="#b45309" />
          <rect x="284" y="290" width="60" height="10" rx="3" fill="#b45309" />
          <!-- Cooling Ribs -->
          <line x1="298" y1="224" x2="298" y2="318" stroke="#cbd5e1" stroke-width="4" />
          <line x1="314" y1="224" x2="314" y2="318" stroke="#cbd5e1" stroke-width="4" />
          <line x1="330" y1="224" x2="330" y2="318" stroke="#cbd5e1" stroke-width="4" />
          <!-- Front Pulley Nose -->
          <rect x="296" y="322" width="36" height="12" rx="3" fill="#334155" />
        </g>

        <!-- 13. AC COMPRESSOR (Lower-Left Cylindrical Housing & Clutch Pulley) -->
        <g ${itemAttrs("ac-compressor")}>
          <rect x="260" y="346" width="96" height="84" rx="18" fill="url(#eng-metal)" stroke="#334155" stroke-width="2.5" />
          <line x1="276" y1="354" x2="276" y2="422" stroke="#475569" stroke-width="3" />
          <line x1="292" y1="354" x2="292" y2="422" stroke="#475569" stroke-width="3" />
          <line x1="324" y1="354" x2="324" y2="422" stroke="#475569" stroke-width="3" />
          <line x1="340" y1="354" x2="340" y2="422" stroke="#475569" stroke-width="3" />
          <circle cx="308" cy="428" r="28" fill="#64748b" stroke="#1e293b" stroke-width="3.5" />
          <circle cx="308" cy="428" r="13" fill="#cbd5e1" stroke="#334155" stroke-width="2" />
        </g>

        <!-- 14. SERPENTINE BELT (Looping Around Engine Pulleys) -->
        <g ${itemAttrs("serpentine-belt")}>
          <path d="M 284 440 L 486 472 L 606 436 L 596 388 L 424 372 L 306 402 Z"
            fill="none" stroke="#0f172a" stroke-width="12" stroke-linejoin="round" />
          <path d="M 284 440 L 486 472 L 606 436 L 596 388 L 424 372 L 306 402 Z"
            fill="none" stroke="#475569" stroke-width="3" stroke-dasharray="8 6" stroke-linejoin="round" />
        </g>

        <!-- 15. BELT TENSIONER (Bottom Pulley & Tension Arm) -->
        <g ${itemAttrs("belt-tensioner")}>
          <path d="M 454 414 L 494 448" stroke="#cbd5e1" stroke-width="14" stroke-linecap="round" />
          <circle cx="494" cy="448" r="26" fill="#334155" stroke="#0f172a" stroke-width="3.5" />
          <circle cx="494" cy="448" r="12" fill="#94a3b8" stroke="#1e293b" stroke-width="2" />
          <circle cx="494" cy="448" r="4" fill="#0f172a" />
        </g>

        <!-- 16. EXHAUST MANIFOLD (Bronze Heat-Tinted Collector Pipe & Header Runners) -->
        <g ${itemAttrs("exhaust-manifold")}>
          <!-- Side Header Runners -->
          <path d="M 626 232 Q 664 238 656 266" fill="none" stroke="#b45309" stroke-width="12" stroke-linecap="round" />
          <path d="M 628 266 Q 668 272 660 300" fill="none" stroke="#b45309" stroke-width="12" stroke-linecap="round" />
          <path d="M 628 300 Q 670 308 662 334" fill="none" stroke="#b45309" stroke-width="12" stroke-linecap="round" />
          <!-- Bottom Exhaust Collector Pipe -->
          <rect x="520" y="458" width="76" height="58" rx="8" fill="#92400e" stroke="#451a03" stroke-width="2.5" />
          <ellipse cx="558" cy="516" rx="38" ry="12" fill="#1e293b" stroke="#b45309" stroke-width="3.5" />
          <ellipse cx="558" cy="458" rx="42" ry="9" fill="#b45309" stroke="#451a03" stroke-width="2" />
        </g>

        <!-- 10. ENGINE COVER (Central Molded Inline-4 Cover) -->
        <g ${itemAttrs("engine-cover")}>
          <rect x="372" y="158" width="256" height="198" rx="24" fill="url(#eng-cover-grad)" stroke="#0f172a" stroke-width="3.5" />
          <rect x="392" y="174" width="216" height="166" rx="16" fill="none" stroke="#475569" stroke-width="2" />
          <!-- 4 Sculpted Inline-4 Intake Runner Ribs -->
          <rect x="406" y="258" width="38" height="68" rx="6" fill="#334155" stroke="#475569" stroke-width="1.5" />
          <rect x="456" y="258" width="38" height="68" rx="6" fill="#334155" stroke="#475569" stroke-width="1.5" />
          <rect x="506" y="258" width="38" height="68" rx="6" fill="#334155" stroke="#475569" stroke-width="1.5" />
          <rect x="556" y="258" width="38" height="68" rx="6" fill="#334155" stroke="#475569" stroke-width="1.5" />
          <!-- Corner Bolts -->
          <circle cx="394" cy="180" r="4" fill="#94a3b8" />
          <circle cx="606" cy="180" r="4" fill="#94a3b8" />
          <circle cx="394" cy="336" r="4" fill="#94a3b8" />
          <circle cx="606" cy="336" r="4" fill="#94a3b8" />
        </g>

        <!-- 11. OIL FILLER CAP (Round Cap with Amber Oil Icon on Engine Cover) -->
        <g ${itemAttrs("oil-filler-cap")}>
          <circle cx="500" cy="214" r="28" fill="#0f172a" stroke="#64748b" stroke-width="2.5" />
          <rect x="480" y="207" width="40" height="14" rx="4" fill="#475569" />
          <!-- Oil Can Drop Symbol -->
          <path d="M 490 198 L 506 198 L 512 194 M 495 194 L 503 194" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round" />
          <circle cx="515" cy="199" r="2.5" fill="#fbbf24" />
        </g>

        <!-- 17. OIL DIPSTICK (Bright Yellow Ring Handle on Right Side of Engine) -->
        <g ${itemAttrs("oil-dipstick")}>
          <line x1="658" y1="392" x2="704" y2="322" stroke="#334155" stroke-width="9" stroke-linecap="round" />
          <circle cx="712" cy="308" r="18" fill="none" stroke="#eab308" stroke-width="7" />
          <circle cx="712" cy="308" r="18" fill="none" stroke="#facc15" stroke-width="3.5" />
        </g>

        <!-- 18. COOLANT RESERVOIR / EXPANSION TANK (Top-Right Tank with MAX/MIN) -->
        <g ${itemAttrs("coolant-reservoir")}>
          <rect x="728" y="68" width="114" height="98" rx="14" fill="url(#eng-tank-glass)" stroke="#475569" stroke-width="2.5" />
          <!-- Coolant Liquid Level -->
          <path d="M 732 114 L 838 114 L 838 152 Q 838 162 828 162 L 742 162 Q 732 162 732 152 Z" fill="#06b6d4" opacity="0.78" />
          <line x1="744" y1="108" x2="826" y2="108" stroke="#334155" stroke-width="1.5" stroke-dasharray="4 3" />
          <line x1="744" y1="142" x2="826" y2="142" stroke="#0e7490" stroke-width="1.5" stroke-dasharray="4 3" />
          <text x="785" y="103" text-anchor="middle" fill="#334155" font-family="JetBrains Mono, monospace" font-weight="700" font-size="9">MAX</text>
          <text x="785" y="154" text-anchor="middle" fill="#0f172a" font-family="JetBrains Mono, monospace" font-weight="700" font-size="9">MIN</text>
        </g>

        <!-- 19. COOLANT CAP (Pressurized Cap on Coolant Tank) -->
        <g ${itemAttrs("coolant-cap")}>
          <ellipse cx="785" cy="66" rx="24" ry="12" fill="#1e293b" stroke="#94a3b8" stroke-width="2.5" />
          <ellipse cx="785" cy="63" rx="15" ry="7" fill="#475569" />
          <circle cx="785" cy="63" r="3.5" fill="#fbbf24" />
        </g>

        <!-- 21. AIR INTAKE HOSE (Corrugated Black Duct from Air Box to Engine) -->
        <g ${itemAttrs("air-intake-hose")}>
          <path d="M 616 184 Q 704 184 708 250 Q 710 264 748 264" fill="none" stroke="#0f172a" stroke-width="28" stroke-linecap="round" />
          <path d="M 616 184 Q 704 184 708 250 Q 710 264 748 264" fill="none" stroke="#334155" stroke-width="20" stroke-dasharray="7 6" stroke-linecap="round" />
          <!-- Metal Hose Clamps -->
          <rect x="622" y="168" width="8" height="32" rx="2" fill="#cbd5e1" />
          <rect x="734" y="248" width="8" height="32" rx="2" fill="#cbd5e1" />
        </g>

        <!-- 20. AIR FILTER BOX (Mid-Right Matte Black Air Cleaner Housing) -->
        <g ${itemAttrs("air-filter-box")}>
          <rect x="746" y="196" width="128" height="122" rx="14" fill="#1e293b" stroke="#0f172a" stroke-width="3" />
          <rect x="758" y="208" width="104" height="98" rx="9" fill="#334155" stroke="#475569" stroke-width="1.5" />
          <!-- Filter Pleat Ridges Icon -->
          <line x1="776" y1="226" x2="844" y2="226" stroke="#1e293b" stroke-width="4" stroke-linecap="round" />
          <line x1="776" y1="244" x2="844" y2="244" stroke="#1e293b" stroke-width="4" stroke-linecap="round" />
          <line x1="776" y1="262" x2="844" y2="262" stroke="#1e293b" stroke-width="4" stroke-linecap="round" />
          <line x1="776" y1="280" x2="844" y2="280" stroke="#1e293b" stroke-width="4" stroke-linecap="round" />
          <!-- Retaining Clips -->
          <rect x="742" y="218" width="6" height="16" rx="2" fill="#94a3b8" />
          <rect x="872" y="248" width="6" height="18" rx="2" fill="#94a3b8" />
        </g>

        <!-- 22. POWER STEERING FLUID RESERVOIR (Lower-Right Cylindrical Tank) -->
        <g ${itemAttrs("power-steering-reservoir")}>
          <rect x="768" y="348" width="76" height="74" rx="12" fill="url(#eng-tank-glass)" stroke="#475569" stroke-width="2.5" />
          <rect x="772" y="380" width="68" height="38" rx="8" fill="#f59e0b" opacity="0.65" />
          <ellipse cx="806" cy="346" rx="24" ry="10" fill="#1e293b" stroke="#64748b" stroke-width="2" />
          <circle cx="806" cy="345" r="9" fill="none" stroke="#cbd5e1" stroke-width="2" />
        </g>

        <!-- 23. BRAKE FLUID RESERVOIR (Bottom-Right DOT 4 Reservoir) -->
        <g ${itemAttrs("brake-fluid-reservoir")}>
          <rect x="758" y="446" width="84" height="68" rx="12" fill="url(#eng-tank-glass)" stroke="#475569" stroke-width="2.5" />
          <rect x="762" y="476" width="76" height="34" rx="8" fill="#eab308" opacity="0.7" />
          <ellipse cx="800" cy="444" rx="24" ry="10" fill="#1e293b" stroke="#facc15" stroke-width="2" />
          <text x="800" y="497" text-anchor="middle" fill="#1e293b" font-family="JetBrains Mono, monospace" font-weight="700" font-size="9">DOT 4</text>
        </g>
      </svg>
    `;
  }

  window.LinguaVelaScene.mount({
    rootId: "motor-interactive-root",
    badgeId: "motor-total-badge",
    sceneNameEn: "Car Engine",
    sceneNameEs: "Motor del Auto",
    itemNounEn: "part",
    itemNounPluralEn: "parts",
    itemNounEs: "pieza",
    itemNounPluralEs: "piezas",
    inSceneEn: "in the engine bay",
    inSceneEs: "en el compartimento del motor",
    listPlaceholderEn: "e.g. Battery, Radiator, Oil Dipstick, Alternator...",
    listPlaceholderEs: "Ej. Battery, Radiator, Oil Dipstick, Alternator...",
    exploreTitleEn: "Explore the Car Engine Bay",
    exploreTitleEs: "Explora el Motor del Auto",
    explorePromptEn:
      "Click any part under the hood — such as the radiator, battery, alternator, serpentine belt, or yellow oil dipstick — to learn its English name, pronunciation, and function, or switch to List Mode to write the parts you know!",
    explorePromptEs:
      "Haz clic en cualquier pieza bajo el cofre —como el radiador, la batería, el alternador, la banda serpentina o la bayoneta amarilla de aceite— para aprender su nombre en inglés, pronunciación y ejemplo, o usa Modo Lista.",
    items: ITEMS,
    buildSvg,
  });
})();
