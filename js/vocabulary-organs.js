/**
 * LinguaVela — Interactive Vocabulary Scene: Internal Human Organs (18 Organs)
 * Category under Lessons -> Vocabulary -> Organs
 * Clean educational anatomical torso + head cross-section with callout detail panels
 * so deep organs (kidneys, pancreas, gallbladder, appendix) are easy to click.
 */

(() => {
  "use strict";

  const ITEMS = [
    {
      id: "brain",
      word: "Brain",
      es: "Cerebro",
      ipa: "/breɪn/",
      icon: "🧠",
      category: { en: "Nervous System", es: "Sistema Nervioso" },
      example: {
        en: "The brain controls your thoughts, memory, movement, and senses.",
        es: "El cerebro controla tus pensamientos, memoria, movimiento y sentidos.",
      },
    },
    {
      id: "thyroid",
      word: "Thyroid",
      alt: "Thyroid Gland",
      aliases: ["thyroid gland"],
      es: "Tiroides (Glándula Tiroides)",
      ipa: "/ˈθaɪ.rɔɪd/",
      icon: "🦋",
      category: { en: "Endocrine System", es: "Sistema Endocrino" },
      example: {
        en: "The butterfly-shaped thyroid in your neck regulates your body's metabolism.",
        es: "La tiroides en forma de mariposa en tu cuello regula el metabolismo del cuerpo.",
      },
    },
    {
      id: "trachea",
      word: "Trachea",
      alt: "Windpipe",
      aliases: ["windpipe"],
      es: "Tráquea",
      ipa: "/ˈtreɪ.ki.ə/",
      icon: "🌬️",
      category: { en: "Respiratory System", es: "Sistema Respiratorio" },
      example: {
        en: "Air travels down the trachea from your throat directly into your lungs.",
        es: "El aire baja por la tráquea desde la garganta directamente hacia los pulmones.",
      },
    },
    {
      id: "esophagus",
      word: "Esophagus",
      alt: "Food Pipe",
      aliases: ["food pipe", "oesophagus"],
      es: "Esófago",
      ipa: "/ɪˈsɒf.ə.ɡəs/",
      icon: "🍽️",
      category: { en: "Digestive System", es: "Sistema Digestivo" },
      example: {
        en: "Muscle waves push swallowed food down the esophagus into the stomach.",
        es: "Ondas musculares empujan la comida tragada por el esófago hacia el estómago.",
      },
    },
    {
      id: "lungs",
      word: "Lungs",
      aliases: ["lung", "left lung", "right lung"],
      es: "Pulmones",
      ipa: "/lʌŋz/",
      icon: "🫁",
      category: { en: "Respiratory System", es: "Sistema Respiratorio" },
      example: {
        en: "Your lungs absorb fresh oxygen and release carbon dioxide with every breath.",
        es: "Tus pulmones absorben oxígeno fresco y liberan dióxido de carbono al respirar.",
      },
    },
    {
      id: "heart",
      word: "Heart",
      es: "Corazón",
      ipa: "/hɑːrt/",
      icon: "🫀",
      category: { en: "Circulatory System", es: "Sistema Circulatorio" },
      example: {
        en: "The heart pumps oxygen-rich blood through thousands of miles of blood vessels.",
        es: "El corazón bombea sangre rica en oxígeno a través de miles de kilómetros de vasos sanguíneos.",
      },
    },
    {
      id: "diaphragm",
      word: "Diaphragm",
      es: "Diafragma",
      ipa: "/ˈdaɪ.ə.fræm/",
      icon: "🌬️",
      category: { en: "Respiratory System", es: "Sistema Respiratorio" },
      example: {
        en: "Singers breathe deeply from their diaphragm to hold long, steady notes.",
        es: "Los cantantes respiran profundo desde el diafragma para sostener notas largas.",
      },
    },
    {
      id: "liver",
      word: "Liver",
      es: "Hígado",
      ipa: "/ˈlɪv.ər/",
      icon: "🟤",
      category: { en: "Digestive System", es: "Sistema Digestivo" },
      example: {
        en: "The liver filters toxins from the blood and produces bile for digestion.",
        es: "El hígado filtra toxinas de la sangre y produce bilis para la digestión.",
      },
    },
    {
      id: "gallbladder",
      word: "Gallbladder",
      es: "Vesícula Biliar",
      ipa: "/ˈɡɔːl.blæd.ər/",
      icon: "🟢",
      category: { en: "Digestive System", es: "Sistema Digestivo" },
      example: {
        en: "The small green gallbladder stores bile beneath the liver to help digest fats.",
        es: "La pequeña vesícula biliar almacena bilis debajo del hígado para digerir grasas.",
      },
    },
    {
      id: "stomach",
      word: "Stomach",
      es: "Estómago",
      ipa: "/ˈstʌm.ək/",
      icon: "🍽️",
      category: { en: "Digestive System", es: "Sistema Digestivo" },
      example: {
        en: "Strong acids inside the stomach break down food into nutrients.",
        es: "Los ácidos fuertes dentro del estómago descomponen los alimentos en nutrientes.",
      },
    },
    {
      id: "spleen",
      word: "Spleen",
      es: "Bazo",
      ipa: "/spliːn/",
      icon: "🟣",
      category: { en: "Immune System", es: "Sistema Inmunológico" },
      example: {
        en: "The spleen recycles old red blood cells and helps fight infections.",
        es: "El bazo recicla glóbulos rojos viejos y ayuda a combatir infecciones.",
      },
    },
    {
      id: "pancreas",
      word: "Pancreas",
      es: "Páncreas",
      ipa: "/ˈpæŋ.kri.əs/",
      icon: "🟡",
      category: { en: "Endocrine System", es: "Sistema Endocrino" },
      example: {
        en: "The pancreas produces insulin to keep blood sugar levels balanced.",
        es: "El páncreas produce insulina para mantener equilibrado el azúcar en la sangre.",
      },
    },
    {
      id: "kidneys",
      word: "Kidneys",
      aliases: ["kidney"],
      es: "Riñones",
      ipa: "/ˈkɪd.niz/",
      icon: "🫘",
      category: { en: "Urinary System", es: "Sistema Urinario" },
      example: {
        en: "Drinking plenty of water helps your two bean-shaped kidneys filter waste.",
        es: "Beber suficiente agua ayuda a que tus dos riñones filtren los desechos.",
      },
    },
    {
      id: "adrenal-glands",
      word: "Adrenal Glands",
      aliases: ["adrenal", "adrenals"],
      es: "Glándulas Suprarrenales",
      ipa: "/əˈdriː.nəl ɡlændz/",
      icon: "⚡",
      category: { en: "Endocrine System", es: "Sistema Endocrino" },
      example: {
        en: "Sitting on top of the kidneys, the adrenal glands release adrenaline during stress.",
        es: "Ubicadas sobre los riñones, las glándulas suprarrenales liberan adrenalina ante el estrés.",
      },
    },
    {
      id: "small-intestine",
      word: "Small Intestine",
      aliases: ["small bowel"],
      es: "Intestino Delgado",
      ipa: "/smɔːl ɪnˈtes.tɪn/",
      icon: "〰️",
      category: { en: "Digestive System", es: "Sistema Digestivo" },
      example: {
        en: "Most vitamins and nutrients from your meals are absorbed in the small intestine.",
        es: "La mayoría de las vitaminas y nutrientes se absorben en el intestino delgado.",
      },
    },
    {
      id: "large-intestine",
      word: "Large Intestine",
      alt: "Colon",
      aliases: ["colon", "large bowel"],
      es: "Intestino Grueso / Colon",
      ipa: "/lɑːrdʒ ɪnˈtes.tɪn/",
      icon: "🔄",
      category: { en: "Digestive System", es: "Sistema Digestivo" },
      example: {
        en: "The large intestine absorbs water and prepares waste to leave the body.",
        es: "El intestino grueso absorbe agua y prepara los desechos para salir del cuerpo.",
      },
    },
    {
      id: "appendix",
      word: "Appendix",
      es: "Apéndice",
      ipa: "/əˈpen.dɪks/",
      icon: "📍",
      category: { en: "Digestive System", es: "Sistema Digestivo" },
      example: {
        en: "The appendix is a tiny pouch attached to the lower right side of the large intestine.",
        es: "El apéndice es una pequeña bolsa unida a la parte inferior derecha del intestino grueso.",
      },
    },
    {
      id: "bladder",
      word: "Bladder",
      alt: "Urinary Bladder",
      aliases: ["urinary bladder"],
      es: "Vejiga",
      ipa: "/ˈblæd.ər/",
      icon: "💧",
      category: { en: "Urinary System", es: "Sistema Urinario" },
      example: {
        en: "The muscular bladder stores urine until you are ready to use the restroom.",
        es: "La vejiga muscular almacena la orina hasta que vas al baño.",
      },
    },
  ];

  function buildSvg(itemAttrs, isEs) {
    return `
      <svg class="kitchen-svg" viewBox="0 0 1000 560" xmlns="http://www.w3.org/2000/svg" role="img"
        aria-label="${isEs ? "Mapa interactivo de 18 órganos internos humanos" : "Interactive map of 18 internal human organs"}">
        <defs>
          <linearGradient id="org-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f0fdf4" />
            <stop offset="100%" stop-color="#dcfce7" />
          </linearGradient>
          <linearGradient id="org-lung" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fda4af" />
            <stop offset="100%" stop-color="#fb7185" />
          </linearGradient>
          <linearGradient id="org-liver" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#b45309" />
            <stop offset="100%" stop-color="#7c2d12" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1000" height="560" fill="url(#org-bg)" />

        <!-- Center Torso Silhouette Panel -->
        <rect x="280" y="16" width="440" height="528" rx="24" fill="#ffffff" stroke="#86efac" stroke-width="2.5" />

        <!-- Left Detail Panel: Deep Urinary / Endocrine (Kidneys + Adrenals) -->
        <rect x="26" y="130" width="230" height="296" rx="20" fill="#ffffff" stroke="#86efac" stroke-width="2.5" />
        <line x1="256" y1="316" x2="430" y2="338" stroke="#10b981" stroke-width="2" stroke-dasharray="6 5" />

        <!-- Right Detail Panel: Deep Digestive (Pancreas + Gallbladder + Spleen) -->
        <rect x="744" y="130" width="230" height="296" rx="20" fill="#ffffff" stroke="#86efac" stroke-width="2.5" />
        <line x1="744" y1="300" x2="554" y2="322" stroke="#10b981" stroke-width="2" stroke-dasharray="6 5" />

        <!-- ==================== CENTER HUMAN TORSO & HEAD OUTLINE ==================== -->
        <path d="M 442 68 Q 442 22 500 22 Q 558 22 558 68 Q 558 106 534 118 L 534 148 Q 618 156 644 198 L 656 324 L 622 330 L 614 236 L 604 524 L 396 524 L 386 236 L 378 330 L 344 324 L 356 198 Q 382 156 466 148 L 466 118 Q 442 106 442 68 Z"
          fill="#f1f5f9" stroke="#94a3b8" stroke-width="2.5" />

        <!-- 1. BRAIN -->
        <g ${itemAttrs("brain")}>
          <path d="M 456 64 Q 454 32 500 32 Q 546 32 544 64 Q 544 86 520 88 Q 500 94 480 88 Q 456 86 456 64 Z"
            fill="#f9a8d4" stroke="#be185d" stroke-width="2.5" />
          <path d="M 500 34 V 88 M 472 52 Q 486 44 494 58 M 528 52 Q 514 44 506 58 M 470 72 Q 486 66 494 76 M 530 72 Q 514 66 506 76"
            fill="none" stroke="#be185d" stroke-width="2.2" stroke-linecap="round" />
        </g>

        <!-- 4. ESOPHAGUS (Slightly right/behind trachea) -->
        <g ${itemAttrs("esophagus")}>
          <path d="M 512 114 L 516 276" fill="none" stroke="#f59e0b" stroke-width="11" stroke-linecap="round" />
          <path d="M 512 114 L 516 276" fill="none" stroke="#b45309" stroke-width="2" stroke-linecap="round" />
        </g>

        <!-- 3. TRACHEA (Windpipe with cartilage rings) -->
        <g ${itemAttrs("trachea")}>
          <rect x="488" y="114" width="20" height="72" rx="7" fill="#bae6fd" stroke="#0284c7" stroke-width="2" />
          <line x1="490" y1="126" x2="506" y2="126" stroke="#0284c7" stroke-width="2" />
          <line x1="490" y1="138" x2="506" y2="138" stroke="#0284c7" stroke-width="2" />
          <line x1="490" y1="150" x2="506" y2="150" stroke="#0284c7" stroke-width="2" />
          <line x1="490" y1="162" x2="506" y2="162" stroke="#0284c7" stroke-width="2" />
          <line x1="490" y1="174" x2="506" y2="174" stroke="#0284c7" stroke-width="2" />
        </g>

        <!-- 2. THYROID (Butterfly gland on neck) -->
        <g ${itemAttrs("thyroid")}>
          <path d="M 480 134 Q 470 124 476 146 Q 482 154 498 144 Q 514 154 520 146 Q 526 124 516 134 Q 506 140 498 138 Q 490 140 480 134 Z"
            fill="#a855f7" stroke="#6b21a8" stroke-width="2" />
        </g>

        <!-- 5. LUNGS (Left & Right) -->
        <g ${itemAttrs("lungs")}>
          <path d="M 488 182 Q 444 176 426 218 Q 416 264 434 282 L 484 274 Q 486 226 488 182 Z"
            fill="url(#org-lung)" stroke="#be123c" stroke-width="2.5" />
          <path d="M 512 182 Q 556 176 574 218 Q 584 264 566 282 L 518 274 Q 516 226 512 182 Z"
            fill="url(#org-lung)" stroke="#be123c" stroke-width="2.5" />
        </g>

        <!-- 6. HEART (Slightly left of center) -->
        <g ${itemAttrs("heart")}>
          <path d="M 508 214 Q 494 196 484 212 Q 476 234 506 266 Q 536 244 532 216 Q 526 196 508 214 Z"
            fill="#dc2626" stroke="#7f1d1d" stroke-width="2.5" />
          <path d="M 504 202 V 188 M 514 202 L 520 188" stroke="#2563eb" stroke-width="4" stroke-linecap="round" />
        </g>

        <!-- 7. DIAPHRAGM (Dome muscle under lungs) -->
        <g ${itemAttrs("diaphragm")}>
          <path d="M 424 286 Q 500 264 576 286 Q 500 280 424 286 Z"
            fill="#fb923c" stroke="#c2410c" stroke-width="2.5" />
          <rect x="424" y="270" width="152" height="22" fill="transparent" />
        </g>

        <!-- 8. LIVER (Upper Right of Abdomen — viewer's left) -->
        <g ${itemAttrs("liver")}>
          <path d="M 424 294 Q 466 284 522 296 Q 504 334 436 346 Q 418 330 424 294 Z"
            fill="url(#org-liver)" stroke="#451a03" stroke-width="2.5" />
        </g>

        <!-- 10. STOMACH (J-shaped organ on viewer's right) -->
        <g ${itemAttrs("stomach")}>
          <path d="M 516 286 Q 558 286 568 320 Q 574 358 530 364 Q 498 364 494 344 Q 518 340 520 318 Z"
            fill="#f472b6" stroke="#9d174d" stroke-width="2.5" />
        </g>

        <!-- 16. LARGE INTESTINE (Colon frame) -->
        <g ${itemAttrs("large-intestine")}>
          <path d="M 434 452 L 434 374 Q 434 358 456 360 L 548 360 Q 568 360 568 378 L 568 452 Q 568 466 534 466 L 502 466 L 502 486"
            fill="none" stroke="#d97706" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M 434 452 L 434 374 Q 434 358 456 360 L 548 360 Q 568 360 568 378 L 568 452 Q 568 466 534 466 L 502 466 L 502 486"
            fill="none" stroke="#fef3c7" stroke-width="14" stroke-dasharray="2 12" stroke-linecap="round" opacity="0.55" />
        </g>

        <!-- 15. SMALL INTESTINE (Coiled center) -->
        <g ${itemAttrs("small-intestine")}>
          <path d="M 458 386 Q 500 374 542 386 Q 500 400 458 412 Q 500 426 542 436 Q 500 450 462 452"
            fill="none" stroke="#fda4af" stroke-width="16" stroke-linecap="round" />
          <path d="M 458 386 Q 500 374 542 386 Q 500 400 458 412 Q 500 426 542 436 Q 500 450 462 452"
            fill="none" stroke="#e11d48" stroke-width="2" stroke-linecap="round" opacity="0.5" />
        </g>

        <!-- 17. APPENDIX (Small pouch at lower-left of colon / patient's right) -->
        <g ${itemAttrs("appendix")}>
          <path d="M 434 456 Q 426 482 444 486" fill="none" stroke="#16a34a" stroke-width="9" stroke-linecap="round" />
          <circle cx="436" cy="472" r="16" fill="transparent" />
        </g>

        <!-- 18. BLADDER (Lower center pelvic region) -->
        <g ${itemAttrs("bladder")}>
          <ellipse cx="500" cy="502" rx="28" ry="20" fill="#fde047" stroke="#ca8a04" stroke-width="2.5" />
        </g>

        <!-- ==================== LEFT DETAIL PANEL: KIDNEYS & ADRENALS ==================== -->
        <!-- 14. ADRENAL GLANDS (Golden caps on top of kidneys) -->
        <g ${itemAttrs("adrenal-glands")}>
          <path d="M 68 206 Q 94 176 118 206 Z" fill="#facc15" stroke="#a16207" stroke-width="2.5" />
          <path d="M 164 206 Q 190 176 214 206 Z" fill="#facc15" stroke="#a16207" stroke-width="2.5" />
        </g>

        <!-- 13. KIDNEYS (Two Bean-Shaped Organs) -->
        <g ${itemAttrs("kidneys")}>
          <path d="M 94 210 Q 54 216 56 276 Q 58 336 96 336 Q 116 336 114 300 Q 100 286 102 272 Q 102 256 114 244 Q 116 210 94 210 Z"
            fill="#991b1b" stroke="#450a0a" stroke-width="2.5" />
          <path d="M 188 210 Q 228 216 226 276 Q 224 336 186 336 Q 166 336 168 300 Q 182 286 180 272 Q 180 256 168 244 Q 166 210 188 210 Z"
            fill="#991b1b" stroke="#450a0a" stroke-width="2.5" />
          <!-- Ureters decorative -->
          <path d="M 110 282 Q 126 320 126 388" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linecap="round" />
          <path d="M 172 282 Q 156 320 156 388" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linecap="round" />
        </g>

        <!-- ==================== RIGHT DETAIL PANEL: GALLBLADDER, SPLEEN & PANCREAS ==================== -->
        <!-- 9. GALLBLADDER (Pear-shaped green pouch) -->
        <g ${itemAttrs("gallbladder")}>
          <path d="M 796 172 Q 820 172 824 208 Q 828 242 796 244 Q 764 242 772 208 Q 778 172 796 172 Z"
            fill="#22c55e" stroke="#15803d" stroke-width="2.5" />
        </g>

        <!-- 11. SPLEEN (Purple oval organ) -->
        <g ${itemAttrs("spleen")}>
          <ellipse cx="908" cy="212" rx="34" ry="48" transform="rotate(14 908 212)" fill="#9333ea" stroke="#581c87" stroke-width="2.5" />
        </g>

        <!-- 12. PANCREAS (Elongated leaf-shaped golden organ) -->
        <g ${itemAttrs("pancreas")}>
          <path d="M 776 346 Q 798 306 858 312 L 946 296 Q 954 316 938 330 L 856 356 Q 802 384 776 346 Z"
            fill="#fbbf24" stroke="#b45309" stroke-width="2.5" />
          <path d="M 794 344 Q 860 330 932 312" fill="none" stroke="#d97706" stroke-width="3" stroke-linecap="round" />
        </g>
      </svg>
    `;
  }

  window.LinguaVelaScene.mount({
    rootId: "organs-interactive-root",
    badgeId: "organs-total-badge",
    sceneNameEn: "Human Organs",
    sceneNameEs: "Órganos Internos",
    itemNounEn: "organ",
    itemNounPluralEn: "organs",
    itemNounEs: "órgano",
    itemNounPluralEs: "órganos",
    inSceneEn: "in the body",
    inSceneEs: "en el cuerpo",
    listPlaceholderEn: "e.g. Heart, Lungs, Brain, Liver, Kidneys, Stomach...",
    listPlaceholderEs: "Ej. Heart, Lungs, Brain, Liver, Kidneys, Stomach...",
    exploreTitleEn: "Explore Internal Human Organs",
    exploreTitleEs: "Explora los Órganos Internos",
    explorePromptEn:
      "Click any internal organ — such as the brain, lungs, heart, liver, stomach, kidneys, or pancreas — to learn its English name, pronunciation, and role in the body.",
    explorePromptEs:
      "Haz clic en cualquier órgano interno —como el cerebro, los pulmones, el corazón, el hígado, los riñones o el páncreas— para aprender su nombre en inglés y su función.",
    items: ITEMS,
    buildSvg,
  });
})();
