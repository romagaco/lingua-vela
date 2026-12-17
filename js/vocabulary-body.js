/**
 * LinguaVela — Interactive Vocabulary Scene: Human Body Parts (26 Parts)
 * Category under Lessons -> Vocabulary -> Body Parts
 * Dual panel layout: Face Close-Up (left) + Full Body Figure (right)
 * for crystal-clear clicking on both facial features and body regions.
 */

(() => {
  "use strict";

  const ITEMS = [
    {
      id: "hair",
      word: "Hair",
      es: "Cabello / Pelo",
      ipa: "/her/",
      icon: "💇",
      category: { en: "Head & Face", es: "Cabeza y Rostro" },
      example: {
        en: "She brushed her hair before leaving for school.",
        es: "Ella se cepilló el cabello antes de salir para la escuela.",
      },
    },
    {
      id: "forehead",
      word: "Forehead",
      es: "Frente",
      ipa: "/ˈfɔːr.hed/",
      icon: "🙂",
      category: { en: "Head & Face", es: "Cabeza y Rostro" },
      example: {
        en: "Mom touched my forehead to check if I had a fever.",
        es: "Mamá me tocó la frente para revisar si tenía fiebre.",
      },
    },
    {
      id: "eyebrow",
      word: "Eyebrow",
      aliases: ["eyebrows", "brow"],
      es: "Ceja",
      ipa: "/ˈaɪ.braʊ/",
      icon: "🤨",
      category: { en: "Head & Face", es: "Cabeza y Rostro" },
      example: {
        en: "He raised an eyebrow when he heard the surprising news.",
        es: "Él levantó una ceja cuando escuchó la noticia sorprendente.",
      },
    },
    {
      id: "eye",
      word: "Eye",
      aliases: ["eyes"],
      es: "Ojo",
      ipa: "/aɪ/",
      icon: "👁️",
      category: { en: "Head & Face", es: "Cabeza y Rostro" },
      example: {
        en: "Wear sunglasses to protect your eyes from bright sunlight.",
        es: "Usa gafas de sol para proteger tus ojos de la luz intensa.",
      },
    },
    {
      id: "ear",
      word: "Ear",
      aliases: ["ears"],
      es: "Oreja / Oído",
      ipa: "/ɪr/",
      icon: "👂",
      category: { en: "Head & Face", es: "Cabeza y Rostro" },
      example: {
        en: "She whispered the secret softly into my ear.",
        es: "Ella me susurró el secreto suavemente al oído.",
      },
    },
    {
      id: "nose",
      word: "Nose",
      es: "Nariz",
      ipa: "/noʊz/",
      icon: "👃",
      category: { en: "Head & Face", es: "Cabeza y Rostro" },
      example: {
        en: "Take a deep breath in through your nose and out through your mouth.",
        es: "Respira profundo por la nariz y exhala por la boca.",
      },
    },
    {
      id: "cheek",
      word: "Cheek",
      aliases: ["cheeks"],
      es: "Mejilla",
      ipa: "/tʃiːk/",
      icon: "😊",
      category: { en: "Head & Face", es: "Cabeza y Rostro" },
      example: {
        en: "Her cheeks turned rosy in the cold winter wind.",
        es: "Sus mejillas se pusieron rosadas con el viento frío del invierno.",
      },
    },
    {
      id: "mouth",
      word: "Mouth",
      alt: "Lips",
      aliases: ["lips", "lip"],
      es: "Boca / Labios",
      ipa: "/maʊθ/",
      icon: "👄",
      category: { en: "Head & Face", es: "Cabeza y Rostro" },
      example: {
        en: "Please cover your mouth when you cough or sneeze.",
        es: "Por favor cúbrete la boca cuando tosas o estornudes.",
      },
    },
    {
      id: "chin",
      word: "Chin",
      es: "Barbilla / Mentón",
      ipa: "/tʃɪn/",
      icon: "🧔",
      category: { en: "Head & Face", es: "Cabeza y Rostro" },
      example: {
        en: "He rested his chin on his hand while thinking.",
        es: "Él apoyó la barbilla en su mano mientras pensaba.",
      },
    },
    {
      id: "head",
      word: "Head",
      es: "Cabeza",
      ipa: "/hed/",
      icon: "🧑",
      category: { en: "Upper Body", es: "Parte Superior" },
      example: {
        en: "Always wear a helmet to protect your head when riding a bike.",
        es: "Usa siempre casco para proteger tu cabeza al andar en bicicleta.",
      },
    },
    {
      id: "neck",
      word: "Neck",
      es: "Cuello",
      ipa: "/nek/",
      icon: "🧣",
      category: { en: "Upper Body", es: "Parte Superior" },
      example: {
        en: "She wrapped a warm scarf around her neck.",
        es: "Ella se envolvió una bufanda tibia alrededor del cuello.",
      },
    },
    {
      id: "shoulder",
      word: "Shoulder",
      aliases: ["shoulders"],
      es: "Hombro",
      ipa: "/ˈʃoʊl.dər/",
      icon: "🤷",
      category: { en: "Upper Body", es: "Parte Superior" },
      example: {
        en: "He carried the heavy backpack over one shoulder.",
        es: "Él cargó la mochila pesada sobre un hombro.",
      },
    },
    {
      id: "chest",
      word: "Chest",
      es: "Pecho / Tórax",
      ipa: "/tʃest/",
      icon: "🫁",
      category: { en: "Torso", es: "Torso" },
      example: {
        en: "The doctor listened to my chest with a stethoscope.",
        es: "El médico escuchó mi pecho con un estetoscopio.",
      },
    },
    {
      id: "arm",
      word: "Arm",
      alt: "Upper Arm",
      aliases: ["arms"],
      es: "Brazo",
      ipa: "/ɑːrm/",
      icon: "💪",
      category: { en: "Arms & Hands", es: "Brazos y Manos" },
      example: {
        en: "Raise your arm if you know the answer to the question.",
        es: "Levanta el brazo si sabes la respuesta a la pregunta.",
      },
    },
    {
      id: "elbow",
      word: "Elbow",
      aliases: ["elbows"],
      es: "Codo",
      ipa: "/ˈel.boʊ/",
      icon: "🦾",
      category: { en: "Arms & Hands", es: "Brazos y Manos" },
      example: {
        en: "Don't put your elbows on the dinner table.",
        es: "No pongas los codos sobre la mesa al cenar.",
      },
    },
    {
      id: "forearm",
      word: "Forearm",
      aliases: ["forearms"],
      es: "Antebrazo",
      ipa: "/ˈfɔːr.ɑːrm/",
      icon: "💪",
      category: { en: "Arms & Hands", es: "Brazos y Manos" },
      example: {
        en: "Rock climbing builds strong muscles in your forearms.",
        es: "Escalar en roca desarrolla músculos fuertes en los antebrazos.",
      },
    },
    {
      id: "wrist",
      word: "Wrist",
      aliases: ["wrists"],
      es: "Muñeca",
      ipa: "/rɪst/",
      icon: "⌚",
      category: { en: "Arms & Hands", es: "Brazos y Manos" },
      example: {
        en: "I wear my wristwatch on my left wrist.",
        es: "Uso mi reloj de pulsera en la muñeca izquierda.",
      },
    },
    {
      id: "hand",
      word: "Hand",
      aliases: ["hands", "palm"],
      es: "Mano",
      ipa: "/hænd/",
      icon: "✋",
      category: { en: "Arms & Hands", es: "Brazos y Manos" },
      example: {
        en: "Wash your hands thoroughly with soap before eating.",
        es: "Lávate bien las manos con jabón antes de comer.",
      },
    },
    {
      id: "fingers",
      word: "Fingers",
      alt: "Thumb & Fingers",
      aliases: ["finger", "thumb"],
      es: "Dedos de la Mano",
      ipa: "/ˈfɪŋ.ɡərz/",
      icon: "🖐️",
      category: { en: "Arms & Hands", es: "Brazos y Manos" },
      example: {
        en: "She can type very fast using all ten fingers.",
        es: "Ella puede escribir muy rápido usando los diez dedos.",
      },
    },
    {
      id: "stomach",
      word: "Stomach",
      alt: "Belly / Abdomen",
      aliases: ["belly", "tummy", "abdomen", "waist"],
      es: "Estómago / Abdomen",
      ipa: "/ˈstʌm.ək/",
      icon: "🧍",
      category: { en: "Torso", es: "Torso" },
      example: {
        en: "My stomach always growls when I skip breakfast.",
        es: "Mi estómago siempre ruge cuando me salto el desayuno.",
      },
    },
    {
      id: "hip",
      word: "Hip",
      aliases: ["hips"],
      es: "Cadera",
      ipa: "/hɪp/",
      icon: "💃",
      category: { en: "Lower Body", es: "Parte Inferior" },
      example: {
        en: "Place your hands on your hips during this stretching exercise.",
        es: "Coloca las manos en las caderas durante este ejercicio de estiramiento.",
      },
    },
    {
      id: "thigh",
      word: "Thigh",
      aliases: ["thighs", "upper leg"],
      es: "Muslo",
      ipa: "/θaɪ/",
      icon: "🦵",
      category: { en: "Lower Body", es: "Parte Inferior" },
      example: {
        en: "Cycling is a great workout for your thighs.",
        es: "Andar en bicicleta es un gran ejercicio para los muslos.",
      },
    },
    {
      id: "knee",
      word: "Knee",
      aliases: ["knees"],
      es: "Rodilla",
      ipa: "/niː/",
      icon: "🦵",
      category: { en: "Lower Body", es: "Parte Inferior" },
      example: {
        en: "Bend your knees slightly when lifting a heavy box.",
        es: "Dobla un poco las rodillas al levantar una caja pesada.",
      },
    },
    {
      id: "shin",
      word: "Shin",
      alt: "Lower Leg / Calf",
      aliases: ["calf", "lower leg", "leg"],
      es: "Espinilla / Pantorrilla",
      ipa: "/ʃɪn/",
      icon: "⚽",
      category: { en: "Lower Body", es: "Parte Inferior" },
      example: {
        en: "Soccer players wear shin guards to protect their lower legs.",
        es: "Los futbolistas usan espinilleras para proteger la parte baja de las piernas.",
      },
    },
    {
      id: "ankle",
      word: "Ankle",
      aliases: ["ankles"],
      es: "Tobillo",
      ipa: "/ˈæŋ.kəl/",
      icon: "🦶",
      category: { en: "Lower Body", es: "Parte Inferior" },
      example: {
        en: "He twisted his ankle while jogging on the trail.",
        es: "Él se torció el tobillo mientras trotaba en el sendero.",
      },
    },
    {
      id: "foot",
      word: "Foot",
      alt: "Feet & Toes",
      aliases: ["feet", "toes", "toe"],
      es: "Pie / Dedos del Pie",
      ipa: "/fʊt/",
      icon: "🦶",
      category: { en: "Lower Body", es: "Parte Inferior" },
      example: {
        en: "My feet feel sore after walking around the city all day.",
        es: "Me duelen los pies después de caminar por la ciudad todo el día.",
      },
    },
  ];

  function buildSvg(itemAttrs, isEs) {
    return `
      <svg class="kitchen-svg" viewBox="0 0 1000 560" xmlns="http://www.w3.org/2000/svg" role="img"
        aria-label="${isEs ? "Diagrama interactivo del cuerpo humano con 26 partes" : "Interactive human body diagram with 26 parts"}">
        <defs>
          <linearGradient id="body-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f0f9ff" />
            <stop offset="100%" stop-color="#e0f2fe" />
          </linearGradient>
          <linearGradient id="body-skin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fde2c8" />
            <stop offset="100%" stop-color="#f5c6a0" />
          </linearGradient>
          <linearGradient id="body-shirt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0ea5e9" />
            <stop offset="100%" stop-color="#0369a1" />
          </linearGradient>
          <linearGradient id="body-shorts" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#334155" />
            <stop offset="100%" stop-color="#1e293b" />
          </linearGradient>
        </defs>

        <!-- Clean Clinical Studio Background -->
        <rect x="0" y="0" width="1000" height="560" fill="url(#body-bg)" />

        <!-- Subtle Panel Cards -->
        <rect x="26" y="24" width="380" height="512" rx="22" fill="#ffffff" stroke="#bae6fd" stroke-width="2.5" />
        <rect x="430" y="24" width="544" height="512" rx="22" fill="#ffffff" stroke="#bae6fd" stroke-width="2.5" />

        <!-- Magnifying connector line from Full Body Head to Face Close-Up -->
        <path d="M 656 76 Q 500 50 406 108" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="6 6" />

        <!-- ==================== LEFT PANEL: FACE CLOSE-UP ==================== -->
        <!-- Neck base (decorative) -->
        <path d="M 168 410 L 168 485 Q 216 502 264 485 L 264 410 Z" fill="#efc09b" stroke="#c28e68" stroke-width="2" />
        <path d="M 118 518 Q 216 462 314 518 L 314 534 L 118 534 Z" fill="url(#body-shirt)" />

        <!-- 5. EAR (Left & Right) -->
        <g ${itemAttrs("ear")}>
          <ellipse cx="102" cy="272" rx="22" ry="38" fill="url(#body-skin)" stroke="#c28e68" stroke-width="2.5" />
          <path d="M 102 252 Q 92 272 104 292" fill="none" stroke="#c28e68" stroke-width="2.5" stroke-linecap="round" />
          <ellipse cx="330" cy="272" rx="22" ry="38" fill="url(#body-skin)" stroke="#c28e68" stroke-width="2.5" />
          <path d="M 330 252 Q 340 272 328 292" fill="none" stroke="#c28e68" stroke-width="2.5" stroke-linecap="round" />
        </g>

        <!-- Face Oval Base -->
        <path d="M 108 215 Q 108 100 216 100 Q 324 100 324 215 L 320 296 Q 312 414 216 426 Q 120 414 112 296 Z"
          fill="url(#body-skin)" stroke="#c28e68" stroke-width="2.5" />

        <!-- 1. HAIR -->
        <g ${itemAttrs("hair")}>
          <path d="M 96 226 Q 86 112 152 74 Q 216 48 286 76 Q 344 110 334 226 Q 320 176 286 154 Q 246 138 216 146 Q 178 134 142 156 Q 112 178 96 226 Z"
            fill="#451a03" stroke="#290f02" stroke-width="2.5" />
          <path d="M 158 96 Q 216 74 274 96" fill="none" stroke="#78350f" stroke-width="4" stroke-linecap="round" opacity="0.6" />
        </g>

        <!-- 2. FOREHEAD -->
        <g ${itemAttrs("forehead")}>
          <path d="M 134 166 Q 216 144 298 166 L 296 206 Q 216 198 136 206 Z"
            fill="#fde6d0" stroke="#e2b48d" stroke-width="1.5" opacity="0.92" />
        </g>

        <!-- 3. EYEBROW -->
        <g ${itemAttrs("eyebrow")}>
          <path d="M 138 228 Q 166 212 194 224" fill="none" stroke="#451a03" stroke-width="8" stroke-linecap="round" />
          <path d="M 238 224 Q 266 212 294 228" fill="none" stroke="#451a03" stroke-width="8" stroke-linecap="round" />
          <!-- Invisible wider hit targets -->
          <rect x="132" y="210" width="68" height="24" fill="transparent" />
          <rect x="232" y="210" width="68" height="24" fill="transparent" />
        </g>

        <!-- 4. EYE -->
        <g ${itemAttrs("eye")}>
          <ellipse cx="166" cy="258" rx="28" ry="17" fill="#ffffff" stroke="#334155" stroke-width="2.5" />
          <circle cx="168" cy="258" r="11" fill="#0369a1" />
          <circle cx="168" cy="258" r="5" fill="#0f172a" />
          <circle cx="172" cy="254" r="2.8" fill="#ffffff" />

          <ellipse cx="266" cy="258" rx="28" ry="17" fill="#ffffff" stroke="#334155" stroke-width="2.5" />
          <circle cx="264" cy="258" r="11" fill="#0369a1" />
          <circle cx="264" cy="258" r="5" fill="#0f172a" />
          <circle cx="268" cy="254" r="2.8" fill="#ffffff" />
        </g>

        <!-- 7. CHEEK -->
        <g ${itemAttrs("cheek")}>
          <ellipse cx="148" cy="312" rx="26" ry="20" fill="#fca5a5" opacity="0.52" stroke="#f87171" stroke-width="1.5" />
          <ellipse cx="284" cy="312" rx="26" ry="20" fill="#fca5a5" opacity="0.52" stroke="#f87171" stroke-width="1.5" />
        </g>

        <!-- 6. NOSE -->
        <g ${itemAttrs("nose")}>
          <path d="M 216 254 L 204 316 Q 216 328 228 316 L 222 254 Z" fill="#f3be96" stroke="#c28e68" stroke-width="2.5" stroke-linejoin="round" />
          <circle cx="209" cy="316" r="3.5" fill="#a8734d" />
          <circle cx="223" cy="316" r="3.5" fill="#a8734d" />
        </g>

        <!-- 8. MOUTH / LIPS -->
        <g ${itemAttrs("mouth")}>
          <path d="M 176 354 Q 216 340 256 354 Q 216 384 176 354 Z" fill="#e11d48" stroke="#9f1239" stroke-width="2.5" />
          <path d="M 184 355 Q 216 364 248 355" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" />
        </g>

        <!-- 9. CHIN -->
        <g ${itemAttrs("chin")}>
          <path d="M 174 388 Q 216 432 258 388 Q 216 402 174 388 Z" fill="#f6c7a1" stroke="#c28e68" stroke-width="2" />
          <ellipse cx="216" cy="404" rx="34" ry="18" fill="transparent" />
        </g>

        <!-- ==================== RIGHT PANEL: FULL BODY ==================== -->
        <!-- Shadow on floor -->
        <ellipse cx="702" cy="512" rx="92" ry="12" fill="#cbd5e1" opacity="0.7" />

        <!-- 10. HEAD -->
        <g ${itemAttrs("head")}>
          <circle cx="702" cy="86" r="36" fill="url(#body-skin)" stroke="#c28e68" stroke-width="2.5" />
          <path d="M 668 82 Q 672 44 702 44 Q 732 44 736 82 Q 722 64 702 64 Q 682 64 668 82 Z" fill="#451a03" />
          <circle cx="690" cy="84" r="3" fill="#1e293b" />
          <circle cx="714" cy="84" r="3" fill="#1e293b" />
          <path d="M 692 100 Q 702 108 712 100" fill="none" stroke="#9f1239" stroke-width="2.5" stroke-linecap="round" />
        </g>

        <!-- 11. NECK -->
        <g ${itemAttrs("neck")}>
          <rect x="687" y="118" width="30" height="28" rx="8" fill="url(#body-skin)" stroke="#c28e68" stroke-width="2" />
        </g>

        <!-- 12. SHOULDER (Left & Right) -->
        <g ${itemAttrs("shoulder")}>
          <path d="M 616 154 Q 634 138 666 142 L 664 178 L 614 184 Z" fill="url(#body-shirt)" stroke="#075985" stroke-width="2" />
          <path d="M 788 154 Q 770 138 738 142 L 740 178 L 790 184 Z" fill="url(#body-shirt)" stroke="#075985" stroke-width="2" />
        </g>

        <!-- 13. CHEST -->
        <g ${itemAttrs("chest")}>
          <path d="M 656 142 L 748 142 L 752 214 L 652 214 Z" fill="url(#body-shirt)" stroke="#075985" stroke-width="2" />
          <path d="M 684 142 Q 702 158 720 142" fill="none" stroke="#bae6fd" stroke-width="3" />
        </g>

        <!-- 20. STOMACH / BELLY -->
        <g ${itemAttrs("stomach")}>
          <path d="M 652 214 L 752 214 L 748 278 L 656 278 Z" fill="#0284c7" stroke="#075985" stroke-width="2" />
          <circle cx="702" cy="254" r="3.5" fill="#bae6fd" opacity="0.8" />
        </g>

        <!-- 14. ARM (Upper Arms) -->
        <g ${itemAttrs("arm")}>
          <rect x="606" y="180" width="34" height="56" rx="14" fill="url(#body-skin)" stroke="#c28e68" stroke-width="2" />
          <rect x="764" y="180" width="34" height="56" rx="14" fill="url(#body-skin)" stroke="#c28e68" stroke-width="2" />
        </g>

        <!-- 15. ELBOW -->
        <g ${itemAttrs("elbow")}>
          <circle cx="622" cy="240" r="17" fill="#f2bc92" stroke="#c28e68" stroke-width="2" />
          <circle cx="782" cy="240" r="17" fill="#f2bc92" stroke="#c28e68" stroke-width="2" />
        </g>

        <!-- 16. FOREARM -->
        <g ${itemAttrs("forearm")}>
          <path d="M 607 248 L 636 248 L 628 302 L 602 302 Z" fill="url(#body-skin)" stroke="#c28e68" stroke-width="2" />
          <path d="M 768 248 L 797 248 L 802 302 L 776 302 Z" fill="url(#body-skin)" stroke="#c28e68" stroke-width="2" />
        </g>

        <!-- 17. WRIST -->
        <g ${itemAttrs("wrist")}>
          <rect x="600" y="300" width="28" height="16" rx="6" fill="#f0b78a" stroke="#c28e68" stroke-width="2" />
          <rect x="776" y="300" width="28" height="16" rx="6" fill="#f0b78a" stroke="#c28e68" stroke-width="2" />
          <!-- Watch hint on left wrist -->
          <rect x="775" y="304" width="30" height="8" rx="3" fill="#0f172a" />
        </g>

        <!-- 18. HAND -->
        <g ${itemAttrs("hand")}>
          <rect x="598" y="315" width="30" height="24" rx="8" fill="url(#body-skin)" stroke="#c28e68" stroke-width="2" />
          <rect x="776" y="315" width="30" height="24" rx="8" fill="url(#body-skin)" stroke="#c28e68" stroke-width="2" />
        </g>

        <!-- 19. FINGERS -->
        <g ${itemAttrs("fingers")}>
          <path d="M 596 336 L 594 356 M 604 338 L 603 360 M 612 338 L 612 362 M 620 338 L 621 359 M 628 332 L 635 344"
            stroke="#c28e68" stroke-width="5.5" stroke-linecap="round" />
          <path d="M 596 336 L 594 356 M 604 338 L 603 360 M 612 338 L 612 362 M 620 338 L 621 359 M 628 332 L 635 344"
            stroke="#fde2c8" stroke-width="3" stroke-linecap="round" />
          <path d="M 808 336 L 810 356 M 800 338 L 801 360 M 792 338 L 792 362 M 784 338 L 783 359 M 776 332 L 769 344"
            stroke="#c28e68" stroke-width="5.5" stroke-linecap="round" />
          <path d="M 808 336 L 810 356 M 800 338 L 801 360 M 792 338 L 792 362 M 784 338 L 783 359 M 776 332 L 769 344"
            stroke="#fde2c8" stroke-width="3" stroke-linecap="round" />
          <rect x="590" y="334" width="48" height="32" fill="transparent" />
          <rect x="766" y="334" width="48" height="32" fill="transparent" />
        </g>

        <!-- 21. HIP -->
        <g ${itemAttrs("hip")}>
          <path d="M 652 278 L 752 278 L 758 326 L 646 326 Z" fill="url(#body-shorts)" stroke="#0f172a" stroke-width="2" />
        </g>

        <!-- 22. THIGH -->
        <g ${itemAttrs("thigh")}>
          <path d="M 648 326 L 698 326 L 694 396 L 656 396 Z" fill="url(#body-skin)" stroke="#c28e68" stroke-width="2" />
          <path d="M 706 326 L 756 326 L 748 396 L 710 396 Z" fill="url(#body-skin)" stroke="#c28e68" stroke-width="2" />
          <!-- Short hems -->
          <rect x="647" y="324" width="52" height="22" rx="4" fill="#1e293b" />
          <rect x="705" y="324" width="52" height="22" rx="4" fill="#1e293b" />
        </g>

        <!-- 23. KNEE -->
        <g ${itemAttrs("knee")}>
          <ellipse cx="675" cy="402" rx="20" ry="16" fill="#f2bc92" stroke="#c28e68" stroke-width="2" />
          <ellipse cx="729" cy="402" rx="20" ry="16" fill="#f2bc92" stroke="#c28e68" stroke-width="2" />
        </g>

        <!-- 24. SHIN / LOWER LEG -->
        <g ${itemAttrs("shin")}>
          <path d="M 657 414 L 693 414 L 687 476 L 661 476 Z" fill="url(#body-skin)" stroke="#c28e68" stroke-width="2" />
          <path d="M 711 414 L 747 414 L 743 476 L 717 476 Z" fill="url(#body-skin)" stroke="#c28e68" stroke-width="2" />
        </g>

        <!-- 25. ANKLE -->
        <g ${itemAttrs("ankle")}>
          <rect x="660" y="474" width="28" height="16" rx="6" fill="#f0b78a" stroke="#c28e68" stroke-width="2" />
          <rect x="716" y="474" width="28" height="16" rx="6" fill="#f0b78a" stroke="#c28e68" stroke-width="2" />
        </g>

        <!-- 26. FOOT & TOES -->
        <g ${itemAttrs("foot")}>
          <path d="M 660 490 L 688 490 L 690 508 Q 664 514 636 508 Q 634 494 660 490 Z" fill="url(#body-skin)" stroke="#c28e68" stroke-width="2" />
          <path d="M 716 490 L 744 490 Q 770 494 768 508 Q 740 514 714 508 Z" fill="url(#body-skin)" stroke="#c28e68" stroke-width="2" />
        </g>
      </svg>
    `;
  }

  window.LinguaVelaScene.mount({
    rootId: "body-interactive-root",
    badgeId: "body-total-badge",
    sceneNameEn: "Human Body",
    sceneNameEs: "Cuerpo Humano",
    itemNounEn: "body part",
    itemNounPluralEn: "body parts",
    itemNounEs: "parte del cuerpo",
    itemNounPluralEs: "partes del cuerpo",
    inSceneEn: "on the body",
    inSceneEs: "en el cuerpo",
    listPlaceholderEn: "e.g. Eye, Shoulder, Knee, Elbow, Forehead...",
    listPlaceholderEs: "Ej. Eye, Shoulder, Knee, Elbow, Forehead...",
    exploreTitleEn: "Explore Human Body Parts",
    exploreTitleEs: "Explora las Partes del Cuerpo",
    explorePromptEn:
      "Click any facial feature on the left or any body part on the right — like the forehead, shoulder, elbow, wrist, or ankle — to learn its English name, IPA, and example sentence.",
    explorePromptEs:
      "Haz clic en cualquier rasgo del rostro a la izquierda o parte del cuerpo a la derecha —como la frente, el hombro, el codo o el tobillo— para aprender su nombre en inglés y pronunciación.",
    items: ITEMS,
    buildSvg,
  });
})();
