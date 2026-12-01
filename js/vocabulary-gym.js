/**
 * LinguaVela — Interactive Vocabulary Scene: Gym (26 Objects)
 * Category under Lessons -> Vocabulary -> Interactive Gym
 */

(() => {
  "use strict";

  const ITEMS = [
    {
      id: "treadmill",
      word: "Treadmill",
      es: "Caminadora / Cinta de Correr",
      ipa: "/ˈtred.mɪl/",
      icon: "🏃",
      category: { en: "Cardio", es: "Cardio" },
      example: {
        en: "I warm up for ten minutes on the treadmill before lifting weights.",
        es: "Caliento diez minutos en la caminadora antes de levantar pesas.",
      },
    },
    {
      id: "exercise-bike",
      word: "Exercise Bike",
      alt: "Stationary Bike",
      es: "Bicicleta Estática",
      ipa: "/ˈek.sər.saɪz baɪk/",
      icon: "🚴",
      category: { en: "Cardio", es: "Cardio" },
      example: {
        en: "Cycling on the exercise bike is a great low-impact workout.",
        es: "Pedalear en la bicicleta estática es un gran ejercicio de bajo impacto.",
      },
    },
    {
      id: "sweat-towel",
      word: "Sweat Towel",
      alt: "Gym Towel",
      es: "Toalla de Gimnasio",
      ipa: "/swet ˈtaʊ.əl/",
      icon: "🧻",
      category: { en: "Gear", es: "Equipo" },
      example: {
        en: "Always bring a clean sweat towel to wipe down the equipment.",
        es: "Trae siempre una toalla limpia para limpiar el equipo después de usarlo.",
      },
    },
    {
      id: "wall-mirror",
      word: "Gym Mirror",
      es: "Espejo de Gimnasio",
      ipa: "/dʒɪm ˈmɪr.ər/",
      icon: "🪞",
      category: { en: "Facility", es: "Instalación" },
      example: {
        en: "Use the gym mirror to check your form during squats.",
        es: "Usa el espejo del gimnasio para revisar tu postura durante las sentadillas.",
      },
    },
    {
      id: "workout-timer",
      word: "Workout Timer",
      es: "Cronómetro de Pared",
      ipa: "/ˈwɜːr.kaʊt ˈtaɪ.mər/",
      icon: "⏱️",
      category: { en: "Facility", es: "Instalación" },
      example: {
        en: "Watch the workout timer so you rest for exactly sixty seconds.",
        es: "Mira el cronómetro para descansar exactamente sesenta segundos.",
      },
    },
    {
      id: "pull-up-bar",
      word: "Pull-Up Bar",
      es: "Barra de Dominadas",
      ipa: "/ˈpʊl.ʌp bɑːr/",
      icon: "💪",
      category: { en: "Strength", es: "Fuerza" },
      example: {
        en: "She can do eight strict repetitions on the pull-up bar.",
        es: "Ella puede hacer ocho repeticiones estrictas en la barra de dominadas.",
      },
    },
    {
      id: "squat-rack",
      word: "Squat Rack",
      alt: "Power Rack",
      es: "Jaula de Sentadillas",
      ipa: "/skwɒt ræk/",
      icon: "🏋️",
      category: { en: "Strength", es: "Fuerza" },
      example: {
        en: "Set the safety bars on the squat rack before starting your set.",
        es: "Ajusta las barras de seguridad en la jaula de sentadillas antes de empezar.",
      },
    },
    {
      id: "barbell",
      word: "Barbell",
      es: "Barra Olímpica",
      ipa: "/ˈbɑːr.bel/",
      icon: "🏋️",
      category: { en: "Strength", es: "Fuerza" },
      example: {
        en: "Grip the barbell evenly with both hands before lifting.",
        es: "Sujeta la barra olímpica de manera uniforme con ambas manos antes de levantar.",
      },
    },
    {
      id: "weight-plates",
      word: "Weight Plates",
      es: "Discos de Peso",
      ipa: "/weɪt pleɪts/",
      icon: "⚫",
      category: { en: "Strength", es: "Fuerza" },
      example: {
        en: "Please return all weight plates to the rack when you finish.",
        es: "Por favor devuelve todos los discos de peso al soporte al terminar.",
      },
    },
    {
      id: "weight-bench",
      word: "Weight Bench",
      es: "Banco de Pesas",
      ipa: "/weɪt bentʃ/",
      icon: "🛋️",
      category: { en: "Strength", es: "Fuerza" },
      example: {
        en: "Adjust the weight bench to an incline for shoulder presses.",
        es: "Ajusta el banco de pesas en inclinación para hacer press de hombro.",
      },
    },
    {
      id: "dumbbell-rack",
      word: "Dumbbell Rack",
      es: "Soporte de Mancuernas",
      ipa: "/ˈdʌm.bel ræk/",
      icon: "🗄️",
      category: { en: "Strength", es: "Fuerza" },
      example: {
        en: "The weights are arranged from lightest to heaviest on the dumbbell rack.",
        es: "Las pesas están ordenadas de menor a mayor en el soporte de mancuernas.",
      },
    },
    {
      id: "dumbbells",
      word: "Dumbbells",
      es: "Mancuernas",
      ipa: "/ˈdʌm.belz/",
      icon: "🏋️",
      category: { en: "Strength", es: "Fuerza" },
      example: {
        en: "Grab a pair of ten-kilogram dumbbells for bicep curls.",
        es: "Toma un par de mancuernas de diez kilos para hacer curl de bíceps.",
      },
    },
    {
      id: "kettlebell",
      word: "Kettlebell",
      es: "Pesa Rusa",
      ipa: "/ˈket.əl.bel/",
      icon: "🔔",
      category: { en: "Strength", es: "Fuerza" },
      example: {
        en: "Kettlebell swings build explosive power in your hips and core.",
        es: "Los balanceos con pesa rusa fortalecen la cadera y el abdomen.",
      },
    },
    {
      id: "medicine-ball",
      word: "Medicine Ball",
      es: "Balón Medicinal",
      ipa: "/ˈmed.ɪ.sən bɔːl/",
      icon: "🏀",
      category: { en: "Functional", es: "Funcional" },
      example: {
        en: "Toss the heavy medicine ball against the wall for core training.",
        es: "Lanza el balón medicinal contra la pared para entrenar el core.",
      },
    },
    {
      id: "yoga-mat",
      word: "Yoga Mat",
      alt: "Exercise Mat",
      es: "Tapete de Yoga",
      ipa: "/ˈjoʊ.ɡə mæt/",
      icon: "🧘",
      category: { en: "Mobility", es: "Movilidad" },
      example: {
        en: "Unroll your yoga mat for stretching and planks.",
        es: "Desenrolla tu tapete de yoga para estiramientos y planchas.",
      },
    },
    {
      id: "foam-roller",
      word: "Foam Roller",
      es: "Rodillo de Espuma",
      ipa: "/foʊm ˈroʊ.lər/",
      icon: "🌀",
      category: { en: "Recovery", es: "Recuperación" },
      example: {
        en: "Spend five minutes on the foam roller to relieve sore muscles.",
        es: "Dedica cinco minutos al rodillo de espuma para aliviar los músculos.",
      },
    },
    {
      id: "exercise-ball",
      word: "Exercise Ball",
      alt: "Stability Ball",
      es: "Pelota de Ejercicio",
      ipa: "/ˈek.sər.saɪz bɔːl/",
      icon: "🔵",
      category: { en: "Mobility", es: "Movilidad" },
      example: {
        en: "Balancing on an exercise ball engages your stabilizer muscles.",
        es: "Mantener el equilibrio en una pelota de ejercicio activa el core.",
      },
    },
    {
      id: "jump-rope",
      word: "Jump Rope",
      alt: "Skipping Rope",
      es: "Cuerda para Saltar",
      ipa: "/dʒʌmp roʊp/",
      icon: "➰",
      category: { en: "Cardio", es: "Cardio" },
      example: {
        en: "Three rounds with the jump rope will get your heart rate up fast.",
        es: "Tres rondas con la cuerda para saltar elevarán rápido tu pulso.",
      },
    },
    {
      id: "resistance-band",
      word: "Resistance Band",
      es: "Banda de Resistencia",
      ipa: "/rɪˈzɪs.təns bænd/",
      icon: "🎗️",
      category: { en: "Mobility", es: "Movilidad" },
      example: {
        en: "Use a light resistance band to warm up your shoulders.",
        es: "Usa una banda de resistencia ligera para calentar los hombros.",
      },
    },
    {
      id: "punching-bag",
      word: "Punching Bag",
      es: "Saco de Boxeo",
      ipa: "/ˈpʌn.tʃɪŋ bæɡ/",
      icon: "🥊",
      category: { en: "Boxing", es: "Boxeo" },
      example: {
        en: "Practice jabs and crosses on the heavy punching bag.",
        es: "Practica golpes rectos y cruzados en el saco de boxeo.",
      },
    },
    {
      id: "boxing-gloves",
      word: "Boxing Gloves",
      es: "Guantes de Boxeo",
      ipa: "/ˈbɒk.sɪŋ ɡlʌvz/",
      icon: "🥊",
      category: { en: "Boxing", es: "Boxeo" },
      example: {
        en: "Always wear boxing gloves to protect your knuckles and wrists.",
        es: "Usa siempre guantes de boxeo para proteger tus nudillos y muñecas.",
      },
    },
    {
      id: "water-bottle",
      word: "Water Bottle",
      es: "Botella de Agua",
      ipa: "/ˈwɔː.tər ˈbɒt.əl/",
      icon: "🧴",
      category: { en: "Gear", es: "Equipo" },
      example: {
        en: "Take sips from your water bottle between sets to stay hydrated.",
        es: "Toma sorbos de tu botella de agua entre series para mantenerte hidratado.",
      },
    },
    {
      id: "gym-bag",
      word: "Gym Bag",
      alt: "Duffel Bag",
      es: "Maleta de Gimnasio",
      ipa: "/dʒɪm bæɡ/",
      icon: "🎒",
      category: { en: "Gear", es: "Equipo" },
      example: {
        en: "Keep your sneakers, lock, and headphones in your gym bag.",
        es: "Guarda tus tenis, candado y audífonos en tu maleta de gimnasio.",
      },
    },
    {
      id: "motivation-poster",
      word: "Motivation Poster",
      es: "Cartel Motivacional",
      ipa: "/ˌmoʊ.tɪˈveɪ.ʃən ˈpoʊ.stər/",
      icon: "🏁",
      category: { en: "Facility", es: "Instalación" },
      example: {
        en: "The motivation poster on the wall reminds everyone to stay consistent.",
        es: "El cartel motivacional en la pared recuerda a todos ser constantes.",
      },
    },
    {
      id: "water-cooler",
      word: "Water Dispenser",
      alt: "Water Cooler",
      es: "Dispensador de Agua",
      ipa: "/ˈwɔː.tər dɪˈspen.sər/",
      icon: "🚰",
      category: { en: "Facility", es: "Instalación" },
      example: {
        en: "Refill your bottle at the cold water dispenser by the lockers.",
        es: "Rellena tu botella en el dispensador de agua fría junto a los casilleros.",
      },
    },
    {
      id: "lockers",
      word: "Gym Lockers",
      es: "Casilleros",
      ipa: "/dʒɪm ˈlɒk.ərz/",
      icon: "🔐",
      category: { en: "Facility", es: "Instalación" },
      example: {
        en: "Store your backpack and keys safely inside the gym lockers.",
        es: "Guarda tu mochila y llaves de forma segura en los casilleros.",
      },
    },
  ];

  function buildSvg(itemAttrs, isEs) {
    return `
      <svg class="kitchen-svg" viewBox="0 0 1000 540" xmlns="http://www.w3.org/2000/svg" role="img"
        aria-label="${isEs ? "Gimnasio interactivo con 26 objetos" : "Interactive gym with 26 objects"}">
        <defs>
          <linearGradient id="gm-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f1f5f9" />
            <stop offset="100%" stop-color="#e2e8f0" />
          </linearGradient>
          <linearGradient id="gm-mirror" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#e0f2fe" />
            <stop offset="50%" stop-color="#f8fafc" />
            <stop offset="100%" stop-color="#bae6fd" />
          </linearGradient>
        </defs>

        <!-- Wall & Rubber Gym Floor -->
        <rect x="0" y="0" width="1000" height="404" fill="url(#gm-wall)" />
        <rect x="0" y="394" width="1000" height="10" fill="#cbd5e1" />
        <rect x="0" y="404" width="1000" height="136" fill="#334155" />
        <line x1="0" y1="452" x2="1000" y2="452" stroke="#475569" stroke-width="1.5" />
        <line x1="0" y1="496" x2="1000" y2="496" stroke="#475569" stroke-width="1.5" />

        <!-- 1. MOTIVATION POSTER -->
        <g ${itemAttrs("motivation-poster")}>
          <rect x="26" y="54" width="106" height="126" rx="6" fill="#0f172a" stroke="#f59e0b" stroke-width="4" />
          <text x="79" y="102" text-anchor="middle" fill="#fbbf24" font-family="sans-serif" font-weight="700" font-size="14">STAY</text>
          <text x="79" y="126" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="800" font-size="16">STRONG</text>
          <line x1="48" y1="144" x2="110" y2="144" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" />
        </g>

        <!-- 2. GYM MIRROR -->
        <g ${itemAttrs("wall-mirror")}>
          <rect x="160" y="114" width="440" height="222" rx="6" fill="url(#gm-mirror)" stroke="#64748b" stroke-width="5" />
          <line x1="210" y1="142" x2="262" y2="194" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.7" />
          <line x1="470" y1="148" x2="520" y2="198" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.65" />
        </g>

        <!-- 3. WORKOUT TIMER -->
        <g ${itemAttrs("workout-timer")}>
          <rect x="314" y="34" width="136" height="52" rx="8" fill="#0f172a" stroke="#475569" stroke-width="2.5" />
          <text x="382" y="68" text-anchor="middle" fill="#ef4444" font-family="monospace" font-weight="700" font-size="24">00:45</text>
        </g>

        <!-- 4. PULL-UP BAR -->
        <g ${itemAttrs("pull-up-bar")}>
          <rect x="524" y="42" width="150" height="52" fill="transparent" />
          <rect x="532" y="54" width="12" height="36" rx="3" fill="#334155" />
          <rect x="654" y="54" width="12" height="36" rx="3" fill="#334155" />
          <line x1="528" y1="62" x2="670" y2="62" stroke="#0f172a" stroke-width="8" stroke-linecap="round" />
          <rect x="556" y="57" width="24" height="10" rx="3" fill="#ef4444" />
          <rect x="618" y="57" width="24" height="10" rx="3" fill="#ef4444" />
        </g>

        <!-- 5. TREADMILL -->
        <g ${itemAttrs("treadmill")}>
          <!-- Running belt -->
          <polygon points="22,394 172,394 184,414 14,414" fill="#1e293b" stroke="#0f172a" stroke-width="2" />
          <rect x="26" y="398" width="140" height="8" fill="#475569" />
          <!-- Upright & console -->
          <line x1="158" y1="394" x2="146" y2="262" stroke="#475569" stroke-width="10" stroke-linecap="round" />
          <line x1="146" y1="294" x2="112" y2="306" stroke="#334155" stroke-width="6" stroke-linecap="round" />
          <polygon points="122,256 164,244 168,274 126,282" fill="#0f172a" stroke="#64748b" stroke-width="2" />
          <rect x="132" y="256" width="26" height="12" rx="2" fill="#38bdf8" />
        </g>

        <!-- 6. EXERCISE BIKE -->
        <g ${itemAttrs("exercise-bike")}>
          <rect x="198" y="398" width="102" height="12" rx="5" fill="#1e293b" />
          <circle cx="272" cy="364" r="24" fill="#94a3b8" stroke="#334155" stroke-width="4" />
          <line x1="224" y1="398" x2="232" y2="320" stroke="#475569" stroke-width="7" />
          <line x1="272" y1="364" x2="282" y2="288" stroke="#475569" stroke-width="7" />
          <line x1="230" y1="354" x2="276" y2="334" stroke="#ef4444" stroke-width="7" />
          <!-- Seat & Handlebars -->
          <rect x="214" y="314" width="32" height="10" rx="5" fill="#0f172a" />
          <path d="M 270 288 L 296 280 L 296 296" fill="none" stroke="#0f172a" stroke-width="6" stroke-linecap="round" />
        </g>

        <!-- 7. SWEAT TOWEL (draped on exercise bike) -->
        <g ${itemAttrs("sweat-towel")}>
          <rect x="278" y="294" width="24" height="44" rx="4" fill="#38bdf8" stroke="#0284c7" stroke-width="1.8" />
          <line x1="281" y1="328" x2="299" y2="328" stroke="#ffffff" stroke-width="3" />
        </g>

        <!-- 8. SQUAT RACK -->
        <g ${itemAttrs("squat-rack")}>
          <rect x="336" y="198" width="12" height="212" fill="#1e293b" />
          <rect x="466" y="198" width="12" height="212" fill="#1e293b" />
          <rect x="336" y="198" width="142" height="12" fill="#334155" />
          <rect x="328" y="402" width="158" height="10" rx="3" fill="#0f172a" />
        </g>

        <!-- 9. BARBELL (resting on squat rack) -->
        <g ${itemAttrs("barbell")}>
          <rect x="306" y="246" width="202" height="28" fill="transparent" />
          <line x1="312" y1="260" x2="502" y2="260" stroke="#94a3b8" stroke-width="7" stroke-linecap="round" />
          <rect x="322" y="242" width="10" height="36" rx="2" fill="#1e293b" />
          <rect x="482" y="242" width="10" height="36" rx="2" fill="#1e293b" />
        </g>

        <!-- 10. WEIGHT PLATES (stacked on floor beside rack) -->
        <g ${itemAttrs("weight-plates")}>
          <circle cx="322" cy="396" r="22" fill="#0f172a" stroke="#64748b" stroke-width="3" />
          <circle cx="322" cy="396" r="7" fill="#94a3b8" />
          <circle cx="354" cy="402" r="16" fill="#dc2626" stroke="#991b1b" stroke-width="2.5" />
          <circle cx="354" cy="402" r="5" fill="#e2e8f0" />
        </g>

        <!-- 11. WEIGHT BENCH -->
        <g ${itemAttrs("weight-bench")}>
          <rect x="372" y="346" width="106" height="18" rx="6" fill="#dc2626" stroke="#7f1d1d" stroke-width="2" />
          <rect x="386" y="364" width="10" height="46" fill="#1e293b" />
          <rect x="454" y="364" width="10" height="46" fill="#1e293b" />
          <line x1="382" y1="408" x2="468" y2="408" stroke="#0f172a" stroke-width="6" stroke-linecap="round" />
        </g>

        <!-- 12. WATER BOTTLE (on weight bench) -->
        <g ${itemAttrs("water-bottle")}>
          <rect x="444" y="314" width="18" height="32" rx="4" fill="#06b6d4" stroke="#0e7490" stroke-width="1.8" />
          <rect x="448" y="306" width="10" height="8" rx="2" fill="#0f172a" />
        </g>

        <!-- 13. DUMBBELL RACK -->
        <g ${itemAttrs("dumbbell-rack")}>
          <rect x="514" y="330" width="130" height="82" fill="transparent" />
          <rect x="518" y="344" width="122" height="10" rx="3" fill="#475569" />
          <rect x="518" y="382" width="122" height="10" rx="3" fill="#475569" />
          <rect x="524" y="344" width="8" height="68" fill="#1e293b" />
          <rect x="626" y="344" width="8" height="68" fill="#1e293b" />
        </g>

        <!-- 14. DUMBBELLS -->
        <g ${itemAttrs("dumbbells")}>
          <rect x="526" y="328" width="106" height="54" fill="transparent" />
          <!-- Top row dumbbells -->
          <rect x="530" y="332" width="26" height="12" rx="3" fill="#0f172a" />
          <rect x="566" y="332" width="26" height="12" rx="3" fill="#0f172a" />
          <rect x="602" y="332" width="26" height="12" rx="3" fill="#0f172a" />
          <!-- Bottom row dumbbells -->
          <rect x="530" y="368" width="28" height="14" rx="3" fill="#1e293b" stroke="#94a3b8" stroke-width="1.2" />
          <rect x="566" y="368" width="28" height="14" rx="3" fill="#1e293b" stroke="#94a3b8" stroke-width="1.2" />
          <rect x="602" y="368" width="28" height="14" rx="3" fill="#1e293b" stroke="#94a3b8" stroke-width="1.2" />
        </g>

        <!-- 15. KETTLEBELL -->
        <g ${itemAttrs("kettlebell")}>
          <path d="M 484 446 C 484 432 504 432 504 446" fill="none" stroke="#1e293b" stroke-width="5" />
          <circle cx="494" cy="462" r="18" fill="#1e293b" stroke="#64748b" stroke-width="2" />
          <text x="494" y="467" text-anchor="middle" fill="#facc15" font-family="sans-serif" font-weight="700" font-size="11">16</text>
        </g>

        <!-- 16. MEDICINE BALL -->
        <g ${itemAttrs("medicine-ball")}>
          <circle cx="556" cy="466" r="22" fill="#ea580c" stroke="#9a3412" stroke-width="2.5" />
          <path d="M 538 456 Q 556 466 574 456" fill="none" stroke="#fed7aa" stroke-width="2" />
          <path d="M 538 476 Q 556 466 574 476" fill="none" stroke="#fed7aa" stroke-width="2" />
        </g>

        <!-- 17. YOGA MAT -->
        <g ${itemAttrs("yoga-mat")}>
          <polygon points="84,462 290,462 316,512 58,512" fill="#8b5cf6" stroke="#5b21b6" stroke-width="2.5" />
          <line x1="94" y1="474" x2="284" y2="474" stroke="#c4b5fd" stroke-width="2" opacity="0.6" />
        </g>

        <!-- 18. FOAM ROLLER -->
        <g ${itemAttrs("foam-roller")}>
          <rect x="336" y="480" width="76" height="22" rx="11" fill="#14b8a6" stroke="#0f766e" stroke-width="2" />
          <ellipse cx="404" cy="491" rx="6" ry="10" fill="#0f766e" />
        </g>

        <!-- 19. EXERCISE BALL -->
        <g ${itemAttrs("exercise-ball")}>
          <circle cx="654" cy="458" r="44" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3" />
          <ellipse cx="640" cy="442" rx="14" ry="8" transform="rotate(-25 640 442)" fill="#93c5fd" opacity="0.7" />
        </g>

        <!-- 20. JUMP ROPE (hanging on wall hook) -->
        <g ${itemAttrs("jump-rope")}>
          <rect x="614" y="138" width="40" height="106" fill="transparent" />
          <circle cx="634" cy="146" r="5" fill="#475569" />
          <path d="M 624 226 C 620 146 648 146 644 226" fill="none" stroke="#f59e0b" stroke-width="4" />
          <rect x="619" y="220" width="9" height="22" rx="3" fill="#0f172a" />
          <rect x="640" y="220" width="9" height="22" rx="3" fill="#0f172a" />
        </g>

        <!-- 21. RESISTANCE BAND (hanging on wall hook) -->
        <g ${itemAttrs("resistance-band")}>
          <rect x="660" y="138" width="38" height="106" fill="transparent" />
          <circle cx="678" cy="146" r="5" fill="#475569" />
          <path d="M 672 232 C 666 150 690 150 684 232 Z" fill="none" stroke="#22c55e" stroke-width="7" />
        </g>

        <!-- 22. PUNCHING BAG -->
        <g ${itemAttrs("punching-bag")}>
          <line x1="742" y1="0" x2="742" y2="112" stroke="#475569" stroke-width="4" stroke-dasharray="6 4" />
          <rect x="712" y="112" width="60" height="184" rx="22" fill="#dc2626" stroke="#7f1d1d" stroke-width="3" />
          <rect x="712" y="168" width="60" height="26" fill="#0f172a" />
          <text x="742" y="186" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="700" font-size="11">BOX</text>
        </g>

        <!-- 23. BOXING GLOVES -->
        <g ${itemAttrs("boxing-gloves")}>
          <rect x="714" y="344" width="62" height="50" fill="transparent" />
          <ellipse cx="732" cy="368" rx="15" ry="18" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
          <rect x="723" y="380" width="18" height="10" rx="2" fill="#0f172a" />
          <ellipse cx="760" cy="372" rx="15" ry="18" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
          <rect x="751" y="384" width="18" height="10" rx="2" fill="#0f172a" />
        </g>

        <!-- 24. GYM BAG -->
        <g ${itemAttrs("gym-bag")}>
          <rect x="740" y="446" width="96" height="52" rx="14" fill="#0f766e" stroke="#115e59" stroke-width="2.5" />
          <path d="M 768 446 C 768 426 808 426 808 446" fill="none" stroke="#1e293b" stroke-width="4" />
          <line x1="756" y1="470" x2="820" y2="470" stroke="#5eead4" stroke-width="3" />
        </g>

        <!-- 25. WATER DISPENSER -->
        <g ${itemAttrs("water-cooler")}>
          <rect x="802" y="218" width="46" height="62" rx="12" fill="#bae6fd" stroke="#0284c7" stroke-width="2" />
          <rect x="800" y="280" width="50" height="126" rx="5" fill="#f8fafc" stroke="#64748b" stroke-width="2" />
          <rect x="812" y="302" width="26" height="24" rx="3" fill="#cbd5e1" />
          <circle cx="820" cy="308" r="3" fill="#3b82f6" />
          <circle cx="830" cy="308" r="3" fill="#ef4444" />
        </g>

        <!-- 26. GYM LOCKERS -->
        <g ${itemAttrs("lockers")}>
          <rect x="866" y="136" width="118" height="270" rx="4" fill="#64748b" stroke="#334155" stroke-width="2.5" />
          <rect x="872" y="144" width="50" height="254" rx="2" fill="#94a3b8" stroke="#475569" stroke-width="1.5" />
          <rect x="928" y="144" width="50" height="254" rx="2" fill="#94a3b8" stroke="#475569" stroke-width="1.5" />
          <!-- Vents -->
          <line x1="882" y1="162" x2="912" y2="162" stroke="#475569" stroke-width="3" />
          <line x1="882" y1="172" x2="912" y2="172" stroke="#475569" stroke-width="3" />
          <line x1="938" y1="162" x2="968" y2="162" stroke="#475569" stroke-width="3" />
          <line x1="938" y1="172" x2="968" y2="172" stroke="#475569" stroke-width="3" />
          <!-- Handles -->
          <rect x="910" y="254" width="6" height="22" rx="2" fill="#1e293b" />
          <rect x="966" y="254" width="6" height="22" rx="2" fill="#1e293b" />
        </g>
      </svg>
    `;
  }

  window.LinguaVelaScene.mount({
    rootId: "gym-interactive-root",
    badgeId: "gym-total-badge",
    sceneNameEn: "Gym",
    sceneNameEs: "Gimnasio",
    exploreTitleEn: "Explore the Gym",
    exploreTitleEs: "Explora el Gimnasio",
    explorePromptEn:
      "Click any object in the gym — such as the treadmill, barbell, dumbbells, yoga mat, or punching bag — to learn its English word, pronunciation, and example sentence.",
    explorePromptEs:
      "Haz clic en cualquier objeto del gimnasio —como la caminadora, la barra olímpica, las mancuernas, el tapete de yoga o el saco de boxeo— para ver su palabra en inglés, pronunciación y ejemplo.",
    items: ITEMS,
    buildSvg,
  });
})();
