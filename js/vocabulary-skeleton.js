/**
 * LinguaVela — Interactive Vocabulary Scene: Human Skeleton (22 Bones)
 * Category under Lessons -> Vocabulary -> Skeleton Parts
 * Clean clinical blueprint chart with high-contrast ivory bones on slate background.
 */

(() => {
  "use strict";

  const ITEMS = [
    {
      id: "skull",
      word: "Skull",
      alt: "Cranium",
      aliases: ["cranium", "head bone"],
      es: "Cráneo",
      ipa: "/skʌl/",
      icon: "💀",
      category: { en: "Axial Skeleton", es: "Esqueleto Axial" },
      example: {
        en: "The skull forms a hard protective helmet around the human brain.",
        es: "El cráneo forma un casco protector duro alrededor del cerebro humano.",
      },
    },
    {
      id: "jawbone",
      word: "Jawbone",
      alt: "Mandible",
      aliases: ["mandible", "jaw"],
      es: "Mandíbula",
      ipa: "/ˈdʒɔː.boʊn/",
      icon: "🦴",
      category: { en: "Axial Skeleton", es: "Esqueleto Axial" },
      example: {
        en: "The jawbone is the only movable bone in the entire skull.",
        es: "La mandíbula es el único hueso móvil de todo el cráneo.",
      },
    },
    {
      id: "cervical-spine",
      word: "Cervical Spine",
      alt: "Neck Vertebrae",
      aliases: ["neck bones", "cervical vertebrae"],
      es: "Columna Cervical (Cuello)",
      ipa: "/ˈsɜːr.vɪ.kəl spaɪn/",
      icon: "🦴",
      category: { en: "Axial Skeleton", es: "Esqueleto Axial" },
      example: {
        en: "Seven small bones in the cervical spine support the weight of your head.",
        es: "Siete pequeños huesos en la columna cervical sostienen el peso de tu cabeza.",
      },
    },
    {
      id: "collarbone",
      word: "Collarbone",
      alt: "Clavicle",
      aliases: ["clavicle"],
      es: "Clavícula",
      ipa: "/ˈkɒl.ər.boʊn/",
      icon: "🦴",
      category: { en: "Shoulder Girdle", es: "Cintura Escapular" },
      example: {
        en: "The cyclist broke his collarbone when he fell onto his shoulder.",
        es: "El ciclista se rompió la clavícula cuando cayó sobre su hombro.",
      },
    },
    {
      id: "shoulder-blade",
      word: "Shoulder Blade",
      alt: "Scapula",
      aliases: ["scapula"],
      es: "Omóplato / Escápula",
      ipa: "/ˈʃoʊl.dər bleɪd/",
      icon: "🦴",
      category: { en: "Shoulder Girdle", es: "Cintura Escapular" },
      example: {
        en: "Your shoulder blades slide smoothly across your upper back when you reach up.",
        es: "Tus omóplatos se deslizan suavemente por la espalda alta cuando estiras los brazos.",
      },
    },
    {
      id: "sternum",
      word: "Sternum",
      alt: "Breastbone",
      aliases: ["breastbone"],
      es: "Esternón",
      ipa: "/ˈstɜːr.nəm/",
      icon: "🛡️",
      category: { en: "Axial Skeleton", es: "Esqueleto Axial" },
      example: {
        en: "The flat sternum in the center of the chest connects the front of the ribs.",
        es: "El esternón plano en el centro del pecho conecta la parte frontal de las costillas.",
      },
    },
    {
      id: "rib-cage",
      word: "Rib Cage",
      alt: "Ribs",
      aliases: ["ribs", "rib"],
      es: "Caja Torácica / Costillas",
      ipa: "/rɪb keɪdʒ/",
      icon: "🦴",
      category: { en: "Axial Skeleton", es: "Esqueleto Axial" },
      example: {
        en: "Twelve pairs of curved ribs protect the heart and lungs inside the rib cage.",
        es: "Doce pares de costillas curvas protegen el corazón y los pulmones.",
      },
    },
    {
      id: "spine",
      word: "Spine",
      alt: "Vertebral Column",
      aliases: ["backbone", "vertebrae", "spinal column"],
      es: "Columna Vertebral / Espina Dorsal",
      ipa: "/spaɪn/",
      icon: "🦴",
      category: { en: "Axial Skeleton", es: "Esqueleto Axial" },
      example: {
        en: "Good posture keeps your spine aligned and prevents lower back pain.",
        es: "Una buena postura mantiene tu columna alineada y evita el dolor lumbar.",
      },
    },
    {
      id: "humerus",
      word: "Humerus",
      alt: "Upper Arm Bone",
      aliases: ["upper arm bone"],
      es: "Húmero",
      ipa: "/ˈhjuː.mər.əs/",
      icon: "💪",
      category: { en: "Upper Limbs", es: "Extremidades Superiores" },
      example: {
        en: "The humerus connects your shoulder joint all the way down to your elbow.",
        es: "El húmero conecta la articulación del hombro hasta el codo.",
      },
    },
    {
      id: "radius",
      word: "Radius",
      aliases: ["outer forearm bone"],
      es: "Radio (Antebrazo)",
      ipa: "/ˈreɪ.di.əs/",
      icon: "🦴",
      category: { en: "Upper Limbs", es: "Extremidades Superiores" },
      example: {
        en: "The radius is the forearm bone on the thumb side that lets your wrist rotate.",
        es: "El radio es el hueso del antebrazo del lado del pulgar que permite rotar la muñeca.",
      },
    },
    {
      id: "ulna",
      word: "Ulna",
      aliases: ["inner forearm bone"],
      es: "Cúbito",
      ipa: "/ˈʌl.nə/",
      icon: "🦴",
      category: { en: "Upper Limbs", es: "Extremidades Superiores" },
      example: {
        en: "The ulna runs parallel to the radius and forms the bony tip of the elbow.",
        es: "El cúbito corre paralelo al radio y forma la punta ósea del codo.",
      },
    },
    {
      id: "carpals",
      word: "Carpals",
      alt: "Wrist Bones",
      aliases: ["wrist bones", "carpal bones"],
      es: "Carpos / Huesos de la Muñeca",
      ipa: "/ˈkɑːr.pəlz/",
      icon: "⌚",
      category: { en: "Upper Limbs", es: "Extremidades Superiores" },
      example: {
        en: "Eight tiny carpal bones give your wrist remarkable flexibility.",
        es: "Ocho pequeños huesos carpianos le dan a tu muñeca una gran flexibilidad.",
      },
    },
    {
      id: "phalanges",
      word: "Phalanges",
      alt: "Finger Bones",
      aliases: ["finger bones", "hand bones", "metacarpals"],
      es: "Falanges (Huesos de los Dedos)",
      ipa: "/fəˈlæn.dʒiːz/",
      icon: "🖐️",
      category: { en: "Upper Limbs", es: "Extremidades Superiores" },
      example: {
        en: "Each finger has three phalanges, while the thumb has two.",
        es: "Cada dedo tiene tres falanges, mientras que el pulgar tiene dos.",
      },
    },
    {
      id: "pelvis",
      word: "Pelvis",
      alt: "Hip Bone",
      aliases: ["hip bone", "pelvic girdle"],
      es: "Pelvis / Cadera",
      ipa: "/ˈpel.vɪs/",
      icon: "🦴",
      category: { en: "Pelvic Girdle", es: "Cintura Pélvica" },
      example: {
        en: "The basin-shaped pelvis transfers weight from the upper body to the legs.",
        es: "La pelvis en forma de cuenco transfiere el peso del torso hacia las piernas.",
      },
    },
    {
      id: "sacrum",
      word: "Sacrum",
      alt: "Tailbone Area",
      aliases: ["coccyx", "tailbone"],
      es: "Sacro / Coxis",
      ipa: "/ˈseɪ.krəm/",
      icon: "🦴",
      category: { en: "Pelvic Girdle", es: "Cintura Pélvica" },
      example: {
        en: "The triangular sacrum sits at the base of the spine between the hip bones.",
        es: "El sacro triangular se encuentra en la base de la columna entre los huesos de la cadera.",
      },
    },
    {
      id: "femur",
      word: "Femur",
      alt: "Thigh Bone",
      aliases: ["thigh bone"],
      es: "Fémur",
      ipa: "/ˈfiː.mər/",
      icon: "🦵",
      category: { en: "Lower Limbs", es: "Extremidades Inferiores" },
      example: {
        en: "The femur is the longest and strongest bone in the human body.",
        es: "El fémur es el hueso más largo y fuerte del cuerpo humano.",
      },
    },
    {
      id: "patella",
      word: "Patella",
      alt: "Kneecap",
      aliases: ["kneecap", "knee cap"],
      es: "Rótula",
      ipa: "/pəˈtel.ə/",
      icon: "🦵",
      category: { en: "Lower Limbs", es: "Extremidades Inferiores" },
      example: {
        en: "The patella shields the front of the knee joint and helps you extend your leg.",
        es: "La rótula protege la parte frontal de la rodilla y ayuda a extender la pierna.",
      },
    },
    {
      id: "tibia",
      word: "Tibia",
      alt: "Shinbone",
      aliases: ["shinbone", "shin bone"],
      es: "Tibia",
      ipa: "/ˈtɪb.i.ə/",
      icon: "🦴",
      category: { en: "Lower Limbs", es: "Extremidades Inferiores" },
      example: {
        en: "The sturdy tibia bears most of your body weight between the knee and ankle.",
        es: "La resistente tibia soporta la mayor parte de tu peso entre la rodilla y el tobillo.",
      },
    },
    {
      id: "fibula",
      word: "Fibula",
      alt: "Calf Bone",
      aliases: ["calf bone"],
      es: "Peroné / Fíbula",
      ipa: "/ˈfɪb.jə.lə/",
      icon: "🦴",
      category: { en: "Lower Limbs", es: "Extremidades Inferiores" },
      example: {
        en: "The slender fibula runs along the outer side of the lower leg to stabilize the ankle.",
        es: "El delgado peroné corre por el lado externo de la pierna para estabilizar el tobillo.",
      },
    },
    {
      id: "tarsals",
      word: "Tarsals",
      alt: "Ankle Bones",
      aliases: ["ankle bones", "tarsal bones"],
      es: "Tarsos / Huesos del Tobillo",
      ipa: "/ˈtɑːr.səlz/",
      icon: "🦶",
      category: { en: "Lower Limbs", es: "Extremidades Inferiores" },
      example: {
        en: "Seven interlocking tarsal bones form the ankle and the back of the foot.",
        es: "Siete huesos tarsianos entrelazados forman el tobillo y la parte posterior del pie.",
      },
    },
    {
      id: "calcaneus",
      word: "Calcaneus",
      alt: "Heel Bone",
      aliases: ["heel bone", "heel"],
      es: "Calcáneo (Hueso del Talón)",
      ipa: "/kælˈkeɪ.ni.əs/",
      icon: "🦶",
      category: { en: "Lower Limbs", es: "Extremidades Inferiores" },
      example: {
        en: "The calcaneus absorbs impact every time your heel strikes the ground.",
        es: "El calcáneo absorbe el impacto cada vez que tu talón toca el suelo.",
      },
    },
    {
      id: "metatarsals",
      word: "Metatarsals",
      alt: "Foot Bones",
      aliases: ["foot bones", "toe bones"],
      es: "Metatarsianos (Huesos del Pie)",
      ipa: "/ˌmet.əˈtɑːr.səlz/",
      icon: "🦶",
      category: { en: "Lower Limbs", es: "Extremidades Inferiores" },
      example: {
        en: "Five long metatarsals form the arch of the foot and connect to the toes.",
        es: "Cinco huesos metatarsianos largos forman el arco del pie y se conectan con los dedos.",
      },
    },
  ];

  function buildSvg(itemAttrs, isEs) {
    return `
      <svg class="kitchen-svg" viewBox="0 0 1000 560" xmlns="http://www.w3.org/2000/svg" role="img"
        aria-label="${isEs ? "Esqueleto humano interactivo con 22 huesos" : "Interactive human skeleton with 22 bones"}">
        <defs>
          <linearGradient id="skel-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0f172a" />
            <stop offset="100%" stop-color="#1e293b" />
          </linearGradient>
          <linearGradient id="skel-bone" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fefce8" />
            <stop offset="60%" stop-color="#f5f0dc" />
            <stop offset="100%" stop-color="#d6cbb1" />
          </linearGradient>
        </defs>

        <!-- Clinical Blueprint Dark Backdrop -->
        <rect x="0" y="0" width="1000" height="560" fill="url(#skel-bg)" />
        <!-- Subtle Medical Grid -->
        <g stroke="#334155" stroke-width="1" opacity="0.35">
          <line x1="100" y1="0" x2="100" y2="560" /><line x1="200" y1="0" x2="200" y2="560" />
          <line x1="300" y1="0" x2="300" y2="560" /><line x1="400" y1="0" x2="400" y2="560" />
          <line x1="500" y1="0" x2="500" y2="560" /><line x1="600" y1="0" x2="600" y2="560" />
          <line x1="700" y1="0" x2="700" y2="560" /><line x1="800" y1="0" x2="800" y2="560" />
          <line x1="900" y1="0" x2="900" y2="560" />
          <line x1="0" y1="100" x2="1000" y2="100" /><line x1="0" y1="200" x2="1000" y2="200" />
          <line x1="0" y1="300" x2="1000" y2="300" /><line x1="0" y1="400" x2="1000" y2="400" />
          <line x1="0" y1="500" x2="1000" y2="500" />
        </g>

        <!-- Subtle Inset Box on Right for Foot Side-View (Calcaneus / Tarsals / Metatarsals) -->
        <rect x="694" y="334" width="268" height="196" rx="18" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8" opacity="0.9" />
        <line x1="564" y1="502" x2="694" y2="452" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="6 5" />

        <!-- Subtle Inset Box on Left for Shoulder Blade (Back View) -->
        <rect x="44" y="96" width="236" height="176" rx="18" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8" opacity="0.9" />
        <line x1="280" y1="176" x2="416" y2="152" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="6 5" />

        <!-- ==================== MAIN FULL SKELETON (CENTER x=500) ==================== -->

        <!-- 5. SHOULDER BLADE (Scapula — Visible behind shoulders + Left Inset) -->
        <g ${itemAttrs("shoulder-blade")}>
          <!-- Behind main skeleton -->
          <path d="M 412 134 L 456 140 L 434 198 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="2" opacity="0.7" />
          <path d="M 588 134 L 544 140 L 566 198 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="2" opacity="0.7" />
          <!-- Magnified Back-View Scapulae in Left Inset -->
          <path d="M 80 124 L 146 136 L 116 244 Q 90 232 80 124 Z" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="2.5" />
          <path d="M 244 124 L 178 136 L 208 244 Q 234 232 244 124 Z" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="2.5" />
          <line x1="88" y1="154" x2="142" y2="164" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" />
          <line x1="236" y1="154" x2="182" y2="164" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" />
        </g>

        <!-- 1. SKULL (Cranium) -->
        <g ${itemAttrs("skull")}>
          <path d="M 464 58 Q 464 18 500 18 Q 536 18 536 58 Q 536 78 524 88 L 476 88 Q 464 78 464 58 Z"
            fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="2.5" />
          <!-- Eye sockets & Nasal cavity -->
          <ellipse cx="486" cy="58" rx="9" ry="10" fill="#1e293b" />
          <ellipse cx="514" cy="58" rx="9" ry="10" fill="#1e293b" />
          <polygon points="500,66 495,78 505,78" fill="#1e293b" />
        </g>

        <!-- 2. JAWBONE (Mandible) -->
        <g ${itemAttrs("jawbone")}>
          <path d="M 474 84 L 526 84 L 520 104 Q 500 114 480 104 Z" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="2.5" />
          <!-- Teeth line -->
          <line x1="484" y1="92" x2="516" y2="92" stroke="#475569" stroke-width="2" />
          <line x1="492" y1="88" x2="492" y2="96" stroke="#475569" stroke-width="1.5" />
          <line x1="500" y1="88" x2="500" y2="96" stroke="#475569" stroke-width="1.5" />
          <line x1="508" y1="88" x2="508" y2="96" stroke="#475569" stroke-width="1.5" />
        </g>

        <!-- 3. CERVICAL SPINE -->
        <g ${itemAttrs("cervical-spine")}>
          <rect x="490" y="112" width="20" height="7" rx="3" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="1.5" />
          <rect x="489" y="121" width="22" height="7" rx="3" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="1.5" />
          <rect x="488" y="130" width="24" height="7" rx="3" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="1.5" />
        </g>

        <!-- 4. COLLARBONE (Clavicle) -->
        <g ${itemAttrs("collarbone")}>
          <path d="M 494 142 Q 456 132 418 144" fill="none" stroke="#f5f0dc" stroke-width="9" stroke-linecap="round" />
          <path d="M 506 142 Q 544 132 582 144" fill="none" stroke="#f5f0dc" stroke-width="9" stroke-linecap="round" />
          <path d="M 494 142 Q 456 132 418 144" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round" />
          <path d="M 506 142 Q 544 132 582 144" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round" />
        </g>

        <!-- 8. SPINE (Vertebrae — Lower Thoracic & Lumbar) -->
        <g ${itemAttrs("spine")}>
          <rect x="490" y="218" width="20" height="11" rx="3" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="1.8" />
          <rect x="489" y="232" width="22" height="11" rx="3" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="1.8" />
          <rect x="488" y="246" width="24" height="11" rx="3" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="1.8" />
          <rect x="488" y="260" width="24" height="11" rx="3" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="1.8" />
          <rect x="489" y="274" width="22" height="11" rx="3" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="1.8" />
        </g>

        <!-- 7. RIB CAGE (Ribs) -->
        <g ${itemAttrs("rib-cage")}>
          <!-- Left Ribs -->
          <path d="M 488 156 Q 444 156 442 172 Q 444 182 488 176" fill="none" stroke="#f5f0dc" stroke-width="7.5" stroke-linecap="round" />
          <path d="M 488 174 Q 436 174 434 192 Q 438 202 488 194" fill="none" stroke="#f5f0dc" stroke-width="7.5" stroke-linecap="round" />
          <path d="M 488 192 Q 438 194 438 212 Q 446 220 488 210" fill="none" stroke="#f5f0dc" stroke-width="7.5" stroke-linecap="round" />
          <path d="M 488 210 Q 448 212 446 228 Q 456 234 484 226" fill="none" stroke="#f5f0dc" stroke-width="7" stroke-linecap="round" />
          <path d="M 488 226 Q 458 228 456 240" fill="none" stroke="#d6cbb1" stroke-width="6.5" stroke-linecap="round" />
          <!-- Right Ribs -->
          <path d="M 512 156 Q 556 156 558 172 Q 556 182 512 176" fill="none" stroke="#f5f0dc" stroke-width="7.5" stroke-linecap="round" />
          <path d="M 512 174 Q 564 174 566 192 Q 562 202 512 194" fill="none" stroke="#f5f0dc" stroke-width="7.5" stroke-linecap="round" />
          <path d="M 512 192 Q 562 194 562 212 Q 554 220 512 210" fill="none" stroke="#f5f0dc" stroke-width="7.5" stroke-linecap="round" />
          <path d="M 512 210 Q 552 212 554 228 Q 544 234 516 226" fill="none" stroke="#f5f0dc" stroke-width="7" stroke-linecap="round" />
          <path d="M 512 226 Q 542 228 544 240" fill="none" stroke="#d6cbb1" stroke-width="6.5" stroke-linecap="round" />
        </g>

        <!-- 6. STERNUM (Breastbone) -->
        <g ${itemAttrs("sternum")}>
          <path d="M 488 144 L 512 144 L 508 214 L 500 226 L 492 214 Z" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="2" />
        </g>

        <!-- 9. HUMERUS (Upper Arm Bones) -->
        <g ${itemAttrs("humerus")}>
          <!-- Left -->
          <circle cx="412" cy="154" r="11" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="2" />
          <rect x="404" y="160" width="16" height="86" rx="7" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="2" />
          <ellipse cx="412" cy="248" rx="12" ry="7" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="2" />
          <!-- Right -->
          <circle cx="588" cy="154" r="11" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="2" />
          <rect x="580" y="160" width="16" height="86" rx="7" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="2" />
          <ellipse cx="588" cy="248" rx="12" ry="7" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="2" />
        </g>

        <!-- 10. RADIUS (Outer / Thumb-side Forearm Bone) -->
        <g ${itemAttrs("radius")}>
          <path d="M 404 256 L 392 328" stroke="#fefce8" stroke-width="9" stroke-linecap="round" />
          <path d="M 596 256 L 608 328" stroke="#fefce8" stroke-width="9" stroke-linecap="round" />
        </g>

        <!-- 11. ULNA (Inner Forearm Bone) -->
        <g ${itemAttrs("ulna")}>
          <path d="M 418 256 L 408 328" stroke="#d6cbb1" stroke-width="8" stroke-linecap="round" />
          <path d="M 582 256 L 592 328" stroke="#d6cbb1" stroke-width="8" stroke-linecap="round" />
        </g>

        <!-- 12. CARPALS (Wrist Bones) -->
        <g ${itemAttrs("carpals")}>
          <rect x="386" y="330" width="28" height="14" rx="5" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="2" />
          <rect x="586" y="330" width="28" height="14" rx="5" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="2" />
        </g>

        <!-- 13. PHALANGES (Finger & Hand Bones) -->
        <g ${itemAttrs("phalanges")}>
          <!-- Left hand -->
          <path d="M 386 346 L 376 376 M 394 346 L 389 384 M 402 346 L 401 386 M 410 346 L 412 380 M 384 346 L 370 360"
            stroke="#f5f0dc" stroke-width="5" stroke-linecap="round" />
          <!-- Right hand -->
          <path d="M 614 346 L 624 376 M 606 346 L 611 384 M 598 346 L 599 386 M 590 346 L 588 380 M 616 346 L 630 360"
            stroke="#f5f0dc" stroke-width="5" stroke-linecap="round" />
          <rect x="366" y="344" width="52" height="46" fill="transparent" />
          <rect x="582" y="344" width="52" height="46" fill="transparent" />
        </g>

        <!-- 14. PELVIS (Hip Bone) -->
        <g ${itemAttrs("pelvis")}>
          <path d="M 442 276 Q 436 312 456 328 Q 478 334 486 314 L 486 286 Q 462 268 442 276 Z"
            fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="2.5" />
          <path d="M 558 276 Q 564 312 544 328 Q 522 334 514 314 L 514 286 Q 538 268 558 276 Z"
            fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="2.5" />
          <circle cx="464" cy="312" r="7" fill="#1e293b" />
          <circle cx="536" cy="312" r="7" fill="#1e293b" />
        </g>

        <!-- 15. SACRUM -->
        <g ${itemAttrs("sacrum")}>
          <polygon points="484,284 516,284 506,322 500,332 494,322" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="2" />
        </g>

        <!-- 16. FEMUR (Thigh Bone) -->
        <g ${itemAttrs("femur")}>
          <!-- Left -->
          <circle cx="468" cy="328" r="10" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="2" />
          <path d="M 464 334 L 474 416" stroke="#f5f0dc" stroke-width="16" stroke-linecap="round" />
          <!-- Right -->
          <circle cx="532" cy="328" r="10" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="2" />
          <path d="M 536 334 L 526 416" stroke="#f5f0dc" stroke-width="16" stroke-linecap="round" />
        </g>

        <!-- 17. PATELLA (Kneecap) -->
        <g ${itemAttrs("patella")}>
          <ellipse cx="474" cy="422" rx="12" ry="11" fill="#fefce8" stroke="#64748b" stroke-width="2.5" />
          <ellipse cx="526" cy="422" rx="12" ry="11" fill="#fefce8" stroke="#64748b" stroke-width="2.5" />
        </g>

        <!-- 18. TIBIA (Shinbone — Inner thicker lower leg bone) -->
        <g ${itemAttrs("tibia")}>
          <path d="M 476 436 L 474 506" stroke="#fefce8" stroke-width="13" stroke-linecap="round" />
          <path d="M 524 436 L 526 506" stroke="#fefce8" stroke-width="13" stroke-linecap="round" />
        </g>

        <!-- 19. FIBULA (Calf Bone — Outer slender lower leg bone) -->
        <g ${itemAttrs("fibula")}>
          <path d="M 460 438 L 460 506" stroke="#cbd5e1" stroke-width="6.5" stroke-linecap="round" />
          <path d="M 540 438 L 540 506" stroke="#cbd5e1" stroke-width="6.5" stroke-linecap="round" />
        </g>

        <!-- Main Skeleton Feet Base (subtle) -->
        <path d="M 454 514 L 484 514 L 482 526 L 444 526 Z" fill="#d6cbb1" opacity="0.7" />
        <path d="M 516 514 L 546 514 L 556 526 L 518 526 Z" fill="#d6cbb1" opacity="0.7" />

        <!-- ==================== RIGHT INSET: FOOT BONES DETAIL ==================== -->
        <!-- Ankle tibia/fibula stub (decorative) -->
        <rect x="752" y="346" width="24" height="58" rx="6" fill="#94a3b8" opacity="0.55" />

        <!-- 21. CALCANEUS (Heel Bone) -->
        <g ${itemAttrs("calcaneus")}>
          <path d="M 720 444 Q 716 486 756 492 L 792 486 L 786 446 Z" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="2.5" />
        </g>

        <!-- 20. TARSALS (Ankle & Midfoot Bones) -->
        <g ${itemAttrs("tarsals")}>
          <rect x="748" y="404" width="44" height="38" rx="10" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="2.5" />
          <rect x="794" y="424" width="38" height="44" rx="9" fill="url(#skel-bone)" stroke="#94a3b8" stroke-width="2.5" />
        </g>

        <!-- 22. METATARSALS (Foot & Toe Bones) -->
        <g ${itemAttrs("metatarsals")}>
          <path d="M 836 438 L 916 462" stroke="#fefce8" stroke-width="11" stroke-linecap="round" />
          <path d="M 836 452 L 928 478" stroke="#f5f0dc" stroke-width="10" stroke-linecap="round" />
          <path d="M 834 466 L 914 492" stroke="#d6cbb1" stroke-width="9" stroke-linecap="round" />
          <circle cx="936" cy="482" r="8" fill="#fefce8" stroke="#94a3b8" stroke-width="2" />
          <rect x="832" y="430" width="114" height="72" fill="transparent" />
        </g>
      </svg>
    `;
  }

  window.LinguaVelaScene.mount({
    rootId: "skeleton-interactive-root",
    badgeId: "skeleton-total-badge",
    sceneNameEn: "Human Skeleton",
    sceneNameEs: "Esqueleto Humano",
    itemNounEn: "bone",
    itemNounPluralEn: "bones",
    itemNounEs: "hueso",
    itemNounPluralEs: "huesos",
    inSceneEn: "in the skeleton",
    inSceneEs: "en el esqueleto",
    listPlaceholderEn: "e.g. Skull, Femur, Rib Cage, Patella, Spine...",
    listPlaceholderEs: "Ej. Skull, Femur, Rib Cage, Patella, Spine...",
    exploreTitleEn: "Explore the Human Skeleton",
    exploreTitleEs: "Explora el Esqueleto Humano",
    explorePromptEn:
      "Click any bone in the skeleton chart — such as the skull, collarbone, rib cage, femur, or patella — to learn both its everyday English name and anatomical term.",
    explorePromptEs:
      "Haz clic en cualquier hueso del esqueleto —como el cráneo, la clavícula, las costillas, el fémur o la rótula— para aprender su nombre en inglés y pronunciación.",
    items: ITEMS,
    buildSvg,
  });
})();
