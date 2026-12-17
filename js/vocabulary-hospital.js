/**
 * LinguaVela — Interactive Vocabulary Scene: Hospital & Clinic (22 Items)
 * Category under Lessons -> Vocabulary -> Hospital & Clinic
 * Clean medical examination room with essential healthcare & first-aid English vocabulary.
 */

(() => {
  "use strict";

  const ITEMS = [
    {
      id: "hospital-bed",
      word: "Hospital Bed",
      alt: "Exam Table",
      aliases: ["bed", "patient bed"],
      es: "Cama de Hospital / Camilla",
      ipa: "/ˈhɒs.pɪ.təl bed/",
      icon: "🛏️",
      category: { en: "Room Equipment", es: "Equipo de Sala" },
      example: {
        en: "The nurse raised the head of the hospital bed so the patient could sit up.",
        es: "La enfermera subió la cabecera de la cama de hospital para que el paciente se sentara.",
      },
    },
    {
      id: "iv-drip",
      word: "IV Drip",
      alt: "Intravenous Stand",
      aliases: ["iv", "iv bag", "saline drip"],
      es: "Suero Intravenoso (IV)",
      ipa: "/ˌaɪˈviː drɪp/",
      icon: "💧",
      category: { en: "Treatment", es: "Tratamiento" },
      example: {
        en: "The IV drip delivers fluids and medicine directly into the patient's bloodstream.",
        es: "El suero intravenoso administra líquidos y medicina directamente al torrente sanguíneo.",
      },
    },
    {
      id: "heart-monitor",
      word: "Heart Monitor",
      alt: "Vital Signs Monitor",
      aliases: ["ecg", "ekg", "monitor"],
      es: "Monitor Cardíaco / de Signos Vitales",
      ipa: "/hɑːrt ˈmɒn.ɪ.tər/",
      icon: "📈",
      category: { en: "Diagnostics", es: "Diagnóstico" },
      example: {
        en: "The green line on the heart monitor shows a steady, healthy pulse.",
        es: "La línea verde en el monitor cardíaco muestra un pulso estable y saludable.",
      },
    },
    {
      id: "xray-lightbox",
      word: "X-Ray",
      alt: "Radiograph",
      aliases: ["xray", "x ray", "lightbox"],
      es: "Radiografía (Rayos X)",
      ipa: "/ˈeks.reɪ/",
      icon: "🩻",
      category: { en: "Diagnostics", es: "Diagnóstico" },
      example: {
        en: "The doctor looked at the chest X-ray to make sure no ribs were fractured.",
        es: "El médico revisó la radiografía de tórax para asegurarse de que no hubiera costillas rotas.",
      },
    },
    {
      id: "eye-chart",
      word: "Eye Chart",
      alt: "Vision Chart",
      aliases: ["snellen chart"],
      es: "Tabla de Agudeza Visual",
      ipa: "/aɪ tʃɑːrt/",
      icon: "👁️",
      category: { en: "Diagnostics", es: "Diagnóstico" },
      example: {
        en: "Cover your left eye and read the lowest line you can see on the eye chart.",
        es: "Cúbrete el ojo izquierdo y lee la línea más baja que puedas ver en la tabla visual.",
      },
    },
    {
      id: "stethoscope",
      word: "Stethoscope",
      es: "Estetoscopio",
      ipa: "/ˈsteθ.ə.skoʊp/",
      icon: "🩺",
      category: { en: "Medical Tools", es: "Instrumentos Médicos" },
      example: {
        en: "Please take a deep breath while I listen to your lungs with my stethoscope.",
        es: "Por favor respira profundo mientras escucho tus pulmones con el estetoscopio.",
      },
    },
    {
      id: "thermometer",
      word: "Thermometer",
      es: "Termómetro",
      ipa: "/θərˈmɒm.ɪ.tər/",
      icon: "🌡️",
      category: { en: "Medical Tools", es: "Instrumentos Médicos" },
      example: {
        en: "The digital thermometer showed a normal body temperature of 98.6°F.",
        es: "El termómetro digital mostró una temperatura corporal normal.",
      },
    },
    {
      id: "syringe",
      word: "Syringe",
      alt: "Injection / Shot",
      aliases: ["needle", "injection", "vaccine"],
      es: "Jeringa / Inyección",
      ipa: "/sɪˈrɪndʒ/",
      icon: "💉",
      category: { en: "Treatment", es: "Tratamiento" },
      example: {
        en: "The nurse prepared a sterile syringe for the annual flu shot.",
        es: "La enfermera preparó una jeringa estéril para la vacuna anual contra la gripe.",
      },
    },
    {
      id: "bp-cuff",
      word: "Blood Pressure Cuff",
      alt: "Sphygmomanometer",
      aliases: ["blood pressure monitor", "cuff"],
      es: "Baumanómetro / Tensiómetro",
      ipa: "/blʌd ˈpreʃ.ər kʌf/",
      icon: "🩺",
      category: { en: "Diagnostics", es: "Diagnóstico" },
      example: {
        en: "Relax your arm while the blood pressure cuff inflates around it.",
        es: "Relaja el brazo mientras el baumanómetro se infla alrededor.",
      },
    },
    {
      id: "first-aid-kit",
      word: "First Aid Kit",
      aliases: ["medical kit", "first aid"],
      es: "Botiquín de Primeros Auxilios",
      ipa: "/fɜːrst eɪd kɪt/",
      icon: "🧰",
      category: { en: "First Aid", es: "Primeros Auxilios" },
      example: {
        en: "Every home and office should keep a stocked first aid kit for emergencies.",
        es: "Cada hogar y oficina debe tener un botiquín de primeros auxilios surtido.",
      },
    },
    {
      id: "bandage",
      word: "Bandage",
      alt: "Band-Aid / Plaster (UK)",
      aliases: ["band-aid", "plaster", "gauze"],
      es: "Curita / Vendaje",
      ipa: "/ˈbæn.dɪdʒ/",
      icon: "🩹",
      category: { en: "First Aid", es: "Primeros Auxilios" },
      example: {
        en: "Clean the small cut with antiseptic before putting on a fresh bandage.",
        es: "Limpia la pequeña cortada con antiséptico antes de poner una curita nueva.",
      },
    },
    {
      id: "pill-bottle",
      word: "Medicine Bottle",
      alt: "Pills / Capsules",
      aliases: ["pills", "medicine", "pill bottle", "tablets"],
      es: "Frasco de Medicina / Pastillas",
      ipa: "/ˈmed.ɪ.sən ˈbɒt.əl/",
      icon: "💊",
      category: { en: "Pharmacy", es: "Farmacia" },
      example: {
        en: "Read the dosage instructions on the medicine bottle carefully.",
        es: "Lee cuidadosamente las instrucciones de dosis en el frasco de medicina.",
      },
    },
    {
      id: "prescription",
      word: "Prescription",
      alt: "Rx Pad",
      aliases: ["rx", "medical chart", "clipboard"],
      es: "Receta Médica",
      ipa: "/prɪˈskrɪp.ʃən/",
      icon: "📋",
      category: { en: "Pharmacy", es: "Farmacia" },
      example: {
        en: "Take this prescription to the pharmacy to pick up your antibiotics.",
        es: "Lleva esta receta médica a la farmacia para recoger tus antibióticos.",
      },
    },
    {
      id: "wheelchair",
      word: "Wheelchair",
      es: "Silla de Ruedas",
      ipa: "/ˈwiːl.tʃer/",
      icon: "♿",
      category: { en: "Mobility", es: "Movilidad" },
      example: {
        en: "A hospital volunteer brought a wheelchair to help the patient to the exit.",
        es: "Un voluntario del hospital trajo una silla de ruedas para ayudar al paciente.",
      },
    },
    {
      id: "crutches",
      word: "Crutches",
      aliases: ["crutch"],
      es: "Muletas",
      ipa: "/ˈkrʌtʃ.ɪz/",
      icon: "🩼",
      category: { en: "Mobility", es: "Movilidad" },
      example: {
        en: "He had to walk on crutches for three weeks after spraining his ankle.",
        es: "Tuvo que caminar con muletas durante tres semanas tras esguinzarse el tobillo.",
      },
    },
    {
      id: "oxygen-mask",
      word: "Oxygen Mask",
      alt: "Oxygen Tank",
      aliases: ["oxygen", "oxygen tank"],
      es: "Mascarilla / Tanque de Oxígeno",
      ipa: "/ˈɒk.sɪ.dʒən mæsk/",
      icon: "🫧",
      category: { en: "Treatment", es: "Tratamiento" },
      example: {
        en: "An oxygen mask helps patients breathe more easily when oxygen levels drop.",
        es: "Una mascarilla de oxígeno ayuda a los pacientes a respirar mejor.",
      },
    },
    {
      id: "surgical-mask",
      word: "Face Mask",
      alt: "Surgical Mask",
      aliases: ["mask"],
      es: "Cubrebocas / Mascarilla Quirúrgica",
      ipa: "/feɪs mæsk/",
      icon: "😷",
      category: { en: "Hygiene & Safety", es: "Higiene y Seguridad" },
      example: {
        en: "Doctors and nurses wear a surgical mask to prevent spreading germs.",
        es: "Los médicos y enfermeras usan cubrebocas para evitar contagiar gérmenes.",
      },
    },
    {
      id: "medical-gloves",
      word: "Medical Gloves",
      alt: "Exam Gloves",
      aliases: ["gloves", "latex gloves"],
      es: "Guantes Médicos",
      ipa: "/ˈmed.ɪ.kəl ɡlʌvz/",
      icon: "🧤",
      category: { en: "Hygiene & Safety", es: "Higiene y Seguridad" },
      example: {
        en: "Always put on a new pair of sterile medical gloves before treating a wound.",
        es: "Ponte siempre un par nuevo de guantes médicos estériles antes de curar una herida.",
      },
    },
    {
      id: "exam-light",
      word: "Exam Light",
      alt: "Surgical Lamp",
      aliases: ["lamp", "medical lamp"],
      es: "Lámpara de Exploración",
      ipa: "/ɪɡˈzæm laɪt/",
      icon: "💡",
      category: { en: "Room Equipment", es: "Equipo de Sala" },
      example: {
        en: "The doctor positioned the bright exam light directly over the examination table.",
        es: "El médico colocó la lámpara de exploración directamente sobre la camilla.",
      },
    },
    {
      id: "scale",
      word: "Medical Scale",
      alt: "Weighing Scale",
      aliases: ["weight scale"],
      es: "Báscula Médica",
      ipa: "/ˈmed.ɪ.kəl skeɪl/",
      icon: "⚖️",
      category: { en: "Diagnostics", es: "Diagnóstico" },
      example: {
        en: "Please step onto the medical scale so we can check your weight and height.",
        es: "Por favor súbete a la báscula médica para revisar tu peso y estatura.",
      },
    },
    {
      id: "otoscope",
      word: "Otoscope",
      alt: "Ear Scope",
      aliases: ["ear light"],
      es: "Otoscopio",
      ipa: "/ˈoʊ.tə.skoʊp/",
      icon: "🔦",
      category: { en: "Medical Tools", es: "Instrumentos Médicos" },
      example: {
        en: "The pediatrician used an otoscope to check inside the child's ear.",
        es: "El pediatra usó un otoscopio para revisar el interior del oído del niño.",
      },
    },
    {
      id: "lab-coat",
      word: "Lab Coat",
      alt: "Doctor's Coat",
      aliases: ["coat", "white coat", "scrubs"],
      es: "Bata Médica",
      ipa: "/læb koʊt/",
      icon: "🥼",
      category: { en: "Hygiene & Safety", es: "Higiene y Seguridad" },
      example: {
        en: "She hung her crisp white lab coat on the hook near the door.",
        es: "Ella colgó su bata médica blanca en el gancho cerca de la puerta.",
      },
    },
  ];

  function buildSvg(itemAttrs, isEs) {
    return `
      <svg class="kitchen-svg" viewBox="0 0 1000 560" xmlns="http://www.w3.org/2000/svg" role="img"
        aria-label="${isEs ? "Consultorio y sala de hospital interactiva con 22 elementos" : "Interactive hospital and clinic room with 22 items"}">
        <defs>
          <linearGradient id="hosp-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ecfeff" />
            <stop offset="100%" stop-color="#cffafe" />
          </linearGradient>
          <linearGradient id="hosp-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#e2e8f0" />
            <stop offset="100%" stop-color="#cbd5e1" />
          </linearGradient>
        </defs>

        <!-- Clean Clinical Wall & Floor -->
        <rect x="0" y="0" width="1000" height="378" fill="url(#hosp-wall)" />
        <rect x="0" y="378" width="1000" height="182" fill="url(#hosp-floor)" />
        <line x1="0" y1="378" x2="1000" y2="378" stroke="#94a3b8" stroke-width="3" />

        <!-- 19. EXAM LIGHT (Ceiling-mounted articulated surgical lamp) -->
        <g ${itemAttrs("exam-light")}>
          <line x1="486" y1="0" x2="486" y2="34" stroke="#64748b" stroke-width="8" />
          <path d="M 486 34 L 444 64 L 444 82" fill="none" stroke="#94a3b8" stroke-width="6" stroke-linecap="round" />
          <ellipse cx="444" cy="90" rx="54" ry="18" fill="#ffffff" stroke="#0284c7" stroke-width="3" />
          <ellipse cx="444" cy="96" rx="34" ry="8" fill="#fef08a" />
        </g>

        <!-- 4. X-RAY LIGHTBOX (Wall Left) -->
        <g ${itemAttrs("xray-lightbox")}>
          <rect x="44" y="64" width="152" height="122" rx="8" fill="#0f172a" stroke="#64748b" stroke-width="4" />
          <rect x="54" y="74" width="132" height="102" rx="4" fill="#1e293b" />
          <!-- Mini Ribcage X-ray silhouette -->
          <line x1="120" y1="84" x2="120" y2="164" stroke="#bae6fd" stroke-width="5" stroke-linecap="round" />
          <path d="M 88 100 Q 120 92 152 100 M 84 116 Q 120 108 156 116 M 86 132 Q 120 124 154 132 M 92 148 Q 120 142 148 148"
            fill="none" stroke="#e0f2fe" stroke-width="4" stroke-linecap="round" opacity="0.85" />
        </g>

        <!-- 5. EYE CHART (Wall Center-Left) -->
        <g ${itemAttrs("eye-chart")}>
          <rect x="220" y="64" width="84" height="122" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5" />
          <text x="262" y="96" text-anchor="middle" fill="#0f172a" font-family="Outfit, sans-serif" font-weight="700" font-size="24">E</text>
          <text x="262" y="120" text-anchor="middle" fill="#0f172a" font-family="Outfit, sans-serif" font-weight="700" font-size="16">F P</text>
          <text x="262" y="140" text-anchor="middle" fill="#0f172a" font-family="Outfit, sans-serif" font-weight="700" font-size="12">T O Z</text>
          <line x1="238" y1="154" x2="286" y2="154" stroke="#16a34a" stroke-width="2.5" />
          <text x="262" y="170" text-anchor="middle" fill="#475569" font-family="Outfit, sans-serif" font-weight="700" font-size="9">L P E D</text>
        </g>

        <!-- 3. HEART MONITOR (Wall-mounted Right of Bed) -->
        <g ${itemAttrs("heart-monitor")}>
          <rect x="574" y="102" width="136" height="96" rx="10" fill="#1e293b" stroke="#475569" stroke-width="3" />
          <rect x="584" y="112" width="116" height="66" rx="4" fill="#0f172a" />
          <polyline points="588,148 614,148 622,126 632,166 642,140 652,148 676,148 684,132 694,158"
            fill="none" stroke="#22c55e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="688" cy="188" r="4" fill="#22c55e" />
          <circle cx="674" cy="188" r="4" fill="#38bdf8" />
        </g>

        <!-- 22. LAB COAT (Hanging on Wall Hook Right) -->
        <g ${itemAttrs("lab-coat")}>
          <path d="M 754 108 L 788 100 L 822 108 L 836 196 L 814 202 L 808 148 L 808 262 L 768 262 L 768 148 L 762 202 L 740 196 Z"
            fill="#ffffff" stroke="#94a3b8" stroke-width="2.5" />
          <path d="M 776 104 L 788 142 L 800 104" fill="none" stroke="#0284c7" stroke-width="2.5" />
          <rect x="794" y="168" width="10" height="14" rx="2" fill="#e0f2fe" stroke="#94a3b8" stroke-width="1.5" />
        </g>

        <!-- 20. MEDICAL SCALE (Far Right Standing Scale) -->
        <g ${itemAttrs("scale")}>
          <rect x="876" y="346" width="84" height="28" rx="6" fill="#334155" stroke="#0f172a" stroke-width="2.5" />
          <rect x="912" y="156" width="12" height="192" fill="#94a3b8" stroke="#475569" stroke-width="2" />
          <rect x="886" y="142" width="64" height="24" rx="5" fill="#ffffff" stroke="#475569" stroke-width="2.5" />
          <line x1="896" y1="154" x2="940" y2="154" stroke="#0284c7" stroke-width="3" />
        </g>

        <!-- 2. IV DRIP (Left of Hospital Bed) -->
        <g ${itemAttrs("iv-drip")}>
          <line x1="274" y1="208" x2="274" y2="416" stroke="#64748b" stroke-width="5" />
          <line x1="250" y1="208" x2="298" y2="208" stroke="#64748b" stroke-width="4" stroke-linecap="round" />
          <path d="M 248 416 L 300 416" stroke="#475569" stroke-width="6" stroke-linecap="round" />
          <!-- Clear Saline Bag -->
          <rect x="242" y="216" width="32" height="54" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5" />
          <rect x="246" y="236" width="24" height="30" rx="4" fill="#7dd3fc" />
          <path d="M 258 270 Q 258 310 296 318" fill="none" stroke="#38bdf8" stroke-width="3" />
        </g>

        <!-- 1. HOSPITAL BED (Center) -->
        <g ${itemAttrs("hospital-bed")}>
          <!-- Headboard & Footboard -->
          <rect x="308" y="242" width="18" height="136" rx="6" fill="#0284c7" stroke="#075985" stroke-width="2.5" />
          <rect x="596" y="274" width="16" height="104" rx="6" fill="#0284c7" stroke="#075985" stroke-width="2.5" />
          <!-- Mattress & Pillow -->
          <rect x="326" y="286" width="270" height="44" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5" />
          <rect x="334" y="264" width="64" height="26" rx="10" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2" />
          <!-- Blue Blanket -->
          <rect x="424" y="284" width="172" height="46" rx="8" fill="#38bdf8" stroke="#0284c7" stroke-width="2" />
          <!-- Frame & Wheels -->
          <rect x="320" y="330" width="282" height="18" rx="4" fill="#64748b" />
          <circle cx="336" cy="388" r="10" fill="#1e293b" />
          <circle cx="586" cy="388" r="10" fill="#1e293b" />
        </g>

        <!-- 16. OXYGEN MASK & TANK (Beside Bed) -->
        <g ${itemAttrs("oxygen-mask")}>
          <rect x="630" y="276" width="38" height="108" rx="16" fill="#16a34a" stroke="#14532d" stroke-width="2.5" />
          <rect x="642" y="262" width="14" height="16" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="2" />
          <path d="M 649 266 Q 686 250 688 286" fill="none" stroke="#38bdf8" stroke-width="3" />
          <path d="M 674 286 L 702 286 L 696 312 Q 688 318 680 312 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2" />
        </g>

        <!-- 14. WHEELCHAIR (Bottom Left) -->
        <g ${itemAttrs("wheelchair")}>
          <!-- Back & Seat -->
          <path d="M 56 314 L 56 416 L 146 416 L 156 470" fill="none" stroke="#0369a1" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
          <rect x="52" y="324" width="16" height="82" rx="4" fill="#1e293b" />
          <rect x="64" y="406" width="82" height="14" rx="4" fill="#1e293b" />
          <!-- Large Rear Wheel & Front Caster -->
          <circle cx="88" cy="462" r="44" fill="none" stroke="#1e293b" stroke-width="8" />
          <circle cx="88" cy="462" r="32" fill="none" stroke="#94a3b8" stroke-width="3" />
          <circle cx="88" cy="462" r="8" fill="#475569" />
          <circle cx="156" cy="488" r="16" fill="#1e293b" stroke="#94a3b8" stroke-width="3" />
        </g>

        <!-- 15. CRUTCHES (Leaning next to Wheelchair) -->
        <g ${itemAttrs("crutches")}>
          <rect x="194" y="330" width="38" height="12" rx="6" fill="#64748b" stroke="#1e293b" stroke-width="2" />
          <path d="M 200 342 L 212 496 M 226 342 L 214 496" stroke="#94a3b8" stroke-width="5" stroke-linecap="round" />
          <rect x="200" y="402" width="26" height="9" rx="4" fill="#475569" />
          <rect x="206" y="494" width="14" height="10" rx="3" fill="#1e293b" />
        </g>

        <!-- ==================== MEDICAL SUPPLY TRAY / CART (BOTTOM RIGHT) ==================== -->
        <rect x="334" y="432" width="630" height="104" rx="12" fill="#ffffff" stroke="#64748b" stroke-width="3" />
        <rect x="342" y="440" width="614" height="88" rx="8" fill="#f8fafc" />

        <!-- 6. STETHOSCOPE -->
        <g ${itemAttrs("stethoscope")}>
          <path d="M 366 454 Q 366 492 390 492 Q 414 492 414 454" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" />
          <path d="M 390 492 Q 390 518 424 514" fill="none" stroke="#0284c7" stroke-width="5" stroke-linecap="round" />
          <circle cx="430" cy="512" r="13" fill="#cbd5e1" stroke="#334155" stroke-width="3" />
        </g>

        <!-- 7. THERMOMETER -->
        <g ${itemAttrs("thermometer")}>
          <rect x="462" y="452" width="16" height="62" rx="8" fill="#ffffff" stroke="#475569" stroke-width="2" />
          <rect x="466" y="464" width="8" height="20" rx="2" fill="#bae6fd" />
          <circle cx="470" cy="508" r="7" fill="#ef4444" />
        </g>

        <!-- 8. SYRINGE -->
        <g ${itemAttrs("syringe")}>
          <line x1="510" y1="450" x2="510" y2="466" stroke="#64748b" stroke-width="2.5" />
          <rect x="502" y="466" width="16" height="40" rx="3" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />
          <rect x="504" y="482" width="12" height="22" fill="#38bdf8" />
          <line x1="510" y1="506" x2="510" y2="520" stroke="#475569" stroke-width="4" />
          <line x1="500" y1="520" x2="520" y2="520" stroke="#475569" stroke-width="4" stroke-linecap="round" />
        </g>

        <!-- 9. BLOOD PRESSURE CUFF -->
        <g ${itemAttrs("bp-cuff")}>
          <rect x="542" y="458" width="52" height="36" rx="6" fill="#1e3a8a" stroke="#0f172a" stroke-width="2" />
          <circle cx="556" cy="512" r="12" fill="#ffffff" stroke="#334155" stroke-width="2.5" />
          <line x1="556" y1="512" x2="562" y2="506" stroke="#ef4444" stroke-width="2" />
          <ellipse cx="586" cy="512" rx="10" ry="12" fill="#334155" />
        </g>

        <!-- 10. FIRST AID KIT -->
        <g ${itemAttrs("first-aid-kit")}>
          <rect x="614" y="456" width="70" height="58" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="3" />
          <path d="M 636 456 V 446 H 662 V 456" fill="none" stroke="#dc2626" stroke-width="4" />
          <rect x="644" y="472" width="10" height="26" rx="2" fill="#dc2626" />
          <rect x="636" y="480" width="26" height="10" rx="2" fill="#dc2626" />
        </g>

        <!-- 11. BANDAGE -->
        <g ${itemAttrs("bandage")}>
          <rect x="702" y="472" width="54" height="24" rx="12" transform="rotate(-18 729 484)" fill="#fdba74" stroke="#c2410c" stroke-width="2" />
          <rect x="719" y="474" width="20" height="20" rx="3" transform="rotate(-18 729 484)" fill="#fef3c7" stroke="#ea580c" stroke-width="1.5" />
        </g>

        <!-- 12. MEDICINE / PILL BOTTLE -->
        <g ${itemAttrs("pill-bottle")}>
          <rect x="774" y="468" width="34" height="48" rx="6" fill="#f59e0b" stroke="#92400e" stroke-width="2.2" />
          <rect x="772" y="456" width="38" height="12" rx="3" fill="#ffffff" stroke="#64748b" stroke-width="2" />
          <rect x="778" y="480" width="26" height="24" rx="2" fill="#ffffff" />
          <text x="791" y="497" text-anchor="middle" fill="#b45309" font-family="Outfit, sans-serif" font-weight="700" font-size="11">Rx</text>
        </g>

        <!-- 13. PRESCRIPTION / CLIPBOARD -->
        <g ${itemAttrs("prescription")}>
          <rect x="822" y="452" width="44" height="64" rx="5" fill="#ffffff" stroke="#475569" stroke-width="2.2" />
          <rect x="834" y="446" width="20" height="10" rx="3" fill="#64748b" />
          <line x1="830" y1="472" x2="858" y2="472" stroke="#94a3b8" stroke-width="2.5" />
          <line x1="830" y1="484" x2="858" y2="484" stroke="#94a3b8" stroke-width="2.5" />
          <line x1="830" y1="496" x2="850" y2="496" stroke="#0284c7" stroke-width="2.5" />
        </g>

        <!-- 17. FACE MASK -->
        <g ${itemAttrs("surgical-mask")}>
          <rect x="880" y="452" width="46" height="28" rx="5" fill="#7dd3fc" stroke="#0284c7" stroke-width="2" />
          <path d="M 880 456 Q 870 466 880 476 M 926 456 Q 936 466 926 476" fill="none" stroke="#ffffff" stroke-width="2.5" />
          <line x1="886" y1="462" x2="920" y2="462" stroke="#0284c7" stroke-width="1.5" />
          <line x1="886" y1="470" x2="920" y2="470" stroke="#0284c7" stroke-width="1.5" />
        </g>

        <!-- 18. MEDICAL GLOVES -->
        <g ${itemAttrs("medical-gloves")}>
          <path d="M 884 494 L 884 518 L 916 518 L 916 496 L 910 490 L 904 496 L 898 488 L 892 496 Z"
            fill="#a7f3d0" stroke="#059669" stroke-width="2" />
        </g>

        <!-- 21. OTOSCOPE -->
        <g ${itemAttrs("otoscope")}>
          <rect x="936" y="472" width="12" height="44" rx="5" fill="#334155" stroke="#0f172a" stroke-width="2" />
          <polygon points="934,472 950,472 956,456 938,456" fill="#0f172a" />
          <circle cx="944" cy="464" r="4" fill="#fde047" />
        </g>
      </svg>
    `;
  }

  window.LinguaVelaScene.mount({
    rootId: "hospital-interactive-root",
    badgeId: "hospital-total-badge",
    sceneNameEn: "Hospital & Clinic",
    sceneNameEs: "Hospital y Consultorio",
    itemNounEn: "item",
    itemNounPluralEn: "items",
    itemNounEs: "objeto médico",
    itemNounPluralEs: "objetos médicos",
    inSceneEn: "in the clinic",
    inSceneEs: "en el consultorio",
    listPlaceholderEn: "e.g. Stethoscope, Syringe, X-Ray, Wheelchair, Bandage...",
    listPlaceholderEs: "Ej. Stethoscope, Syringe, X-Ray, Wheelchair, Bandage...",
    exploreTitleEn: "Explore the Hospital & Clinic",
    exploreTitleEs: "Explora el Hospital y Consultorio",
    explorePromptEn:
      "Click any medical item in the exam room — such as the stethoscope, X-ray, IV drip, wheelchair, first aid kit, or thermometer — to practice essential healthcare English.",
    explorePromptEs:
      "Haz clic en cualquier elemento médico del consultorio —como el estetoscopio, la radiografía, el suero, la silla de ruedas o el botiquín— para aprender inglés médico esencial.",
    items: ITEMS,
    buildSvg,
  });
})();
