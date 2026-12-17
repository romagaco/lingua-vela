/**
 * LinguaVela — Interactive Vocabulary Scene: Human Muscles (20 Major Muscles)
 * Category under Lessons -> Vocabulary -> Muscles
 * Dual-view anatomical chart: Anterior (Front) on Left + Posterior (Back) on Right.
 */

(() => {
  "use strict";

  const ITEMS = [
    {
      id: "neck-muscle",
      word: "Sternocleidomastoid",
      alt: "Neck Muscle",
      aliases: ["neck", "neck muscles", "scm"],
      es: "Esternocleidomastoideo (Músculo del Cuello)",
      ipa: "/ˌstɜːr.noʊˌklaɪ.doʊˈmæs.tɔɪd/",
      icon: "🦒",
      category: { en: "Front — Upper Body", es: "Frente — Tren Superior" },
      example: {
        en: "The neck muscles help you turn and tilt your head from side to side.",
        es: "Los músculos del cuello te ayudan a girar e inclinar la cabeza de lado a lado.",
      },
    },
    {
      id: "deltoids",
      word: "Deltoids",
      alt: "Shoulder Muscles",
      aliases: ["deltoid", "shoulders", "delts"],
      es: "Deltoides (Hombros)",
      ipa: "/ˈdel.tɔɪdz/",
      icon: "💪",
      category: { en: "Front — Upper Body", es: "Frente — Tren Superior" },
      example: {
        en: "Overhead presses strengthen your deltoids and stabilize your shoulders.",
        es: "Los presses por encima de la cabeza fortalecen los deltoides y estabilizan los hombros.",
      },
    },
    {
      id: "pectorals",
      word: "Pectorals",
      alt: "Chest Muscles / Pecs",
      aliases: ["pecs", "chest", "pectoralis major"],
      es: "Pectorales (Pecho)",
      ipa: "/ˈpek.tər.əlz/",
      icon: "🏋️",
      category: { en: "Front — Upper Body", es: "Frente — Tren Superior" },
      example: {
        en: "Push-ups are one of the best bodyweight exercises for your pectorals.",
        es: "Las lagartijas son uno de los mejores ejercicios con peso corporal para los pectorales.",
      },
    },
    {
      id: "biceps",
      word: "Biceps",
      alt: "Front Upper Arm",
      aliases: ["bicep"],
      es: "Bíceps",
      ipa: "/ˈbaɪ.seps/",
      icon: "💪",
      category: { en: "Front — Arms", es: "Frente — Brazos" },
      example: {
        en: "Your biceps contract whenever you bend your elbow to lift a bag.",
        es: "Tus bíceps se contraen cada vez que doblas el codo para levantar una bolsa.",
      },
    },
    {
      id: "forearms",
      word: "Forearm Flexors",
      alt: "Forearms",
      aliases: ["forearm", "forearm muscles"],
      es: "Antebrazos (Flexores)",
      ipa: "/ˈfɔːr.ɑːrm ˈflek.sərz/",
      icon: "✊",
      category: { en: "Front — Arms", es: "Frente — Brazos" },
      example: {
        en: "Strong forearm muscles give you a firm grip when opening jars.",
        es: "Unos antebrazos fuertes te dan un agarre firme al abrir frascos.",
      },
    },
    {
      id: "abdominals",
      word: "Abdominals",
      alt: "Abs / Core",
      aliases: ["abs", "core", "six pack", "rectus abdominis"],
      es: "Abdominales",
      ipa: "/æbˈdɒm.ɪ.nəlz/",
      icon: "🧱",
      category: { en: "Front — Core", es: "Frente — Core" },
      example: {
        en: "Planks activate your deep abdominals to support your spine.",
        es: "Las planchas activan tus abdominales profundos para sostener la columna.",
      },
    },
    {
      id: "obliques",
      word: "Obliques",
      alt: "Side Abs",
      aliases: ["oblique", "side core"],
      es: "Oblicuos",
      ipa: "/oʊˈbliːks/",
      icon: "🔄",
      category: { en: "Front — Core", es: "Frente — Core" },
      example: {
        en: "Your obliques allow your torso to twist and bend sideways.",
        es: "Tus oblicuos permiten que el torso gire y se incline hacia los lados.",
      },
    },
    {
      id: "hip-flexors",
      word: "Hip Flexors",
      aliases: ["hip flexor", "psoas"],
      es: "Flexores de Cadera",
      ipa: "/hɪp ˈflek.sərz/",
      icon: "🏃",
      category: { en: "Front — Lower Body", es: "Frente — Tren Inferior" },
      example: {
        en: "Sitting at a desk all day can make your hip flexors feel tight.",
        es: "Estar sentado en un escritorio todo el día puede tensar los flexores de cadera.",
      },
    },
    {
      id: "quadriceps",
      word: "Quadriceps",
      alt: "Quads / Front Thighs",
      aliases: ["quads", "quad", "front thigh"],
      es: "Cuádriceps",
      ipa: "/ˈkwɒd.rɪ.seps/",
      icon: "🦵",
      category: { en: "Front — Lower Body", es: "Frente — Tren Inferior" },
      example: {
        en: "Squats and lunges build powerful quadriceps for climbing stairs.",
        es: "Las sentadillas y zancadas desarrollan cuádriceps fuertes para subir escaleras.",
      },
    },
    {
      id: "adductors",
      word: "Adductors",
      alt: "Inner Thighs",
      aliases: ["inner thigh", "adductor"],
      es: "Aductores (Muslo Interno)",
      ipa: "/əˈdʌk.tərz/",
      icon: "🦵",
      category: { en: "Front — Lower Body", es: "Frente — Tren Inferior" },
      example: {
        en: "The adductors pull your legs together and stabilize your hips when running.",
        es: "Los aductores acercan las piernas y estabilizan las caderas al correr.",
      },
    },
    {
      id: "tibialis",
      word: "Tibialis Anterior",
      alt: "Shin Muscle",
      aliases: ["shin muscle", "tibialis"],
      es: "Tibial Anterior (Músculo de la Espinilla)",
      ipa: "/ˌtɪb.iˈeɪ.lɪs ænˈtɪr.i.ər/",
      icon: "👟",
      category: { en: "Front — Lower Body", es: "Frente — Tren Inferior" },
      example: {
        en: "The tibialis anterior lifts your toes upward with every step you take.",
        es: "El tibial anterior levanta la punta del pie en cada paso que das.",
      },
    },
    {
      id: "trapezius",
      word: "Trapezius",
      alt: "Traps / Upper Back",
      aliases: ["traps", "trap"],
      es: "Trapecio",
      ipa: "/trəˈpiː.zi.əs/",
      icon: "🔺",
      category: { en: "Back — Upper Body", es: "Espalda — Tren Superior" },
      example: {
        en: "Stress often causes tension in the upper trapezius between your neck and shoulders.",
        es: "El estrés suele causar tensión en el trapecio superior entre el cuello y los hombros.",
      },
    },
    {
      id: "rear-delts",
      word: "Posterior Deltoids",
      alt: "Rear Delts",
      aliases: ["rear deltoids", "back shoulders"],
      es: "Deltoides Posteriores",
      ipa: "/pɒˈstɪr.i.ər ˈdel.tɔɪdz/",
      icon: "💪",
      category: { en: "Back — Upper Body", es: "Espalda — Tren Superior" },
      example: {
        en: "Training your posterior deltoids helps pull your shoulders back for better posture.",
        es: "Entrenar los deltoides posteriores ayuda a llevar los hombros atrás para mejor postura.",
      },
    },
    {
      id: "rhomboids",
      word: "Rhomboids",
      alt: "Mid-Back Muscles",
      aliases: ["rhomboid", "upper back"],
      es: "Romboides (Espalda Media)",
      ipa: "/ˈrɒm.bɔɪdz/",
      icon: "🦴",
      category: { en: "Back — Upper Body", es: "Espalda — Tren Superior" },
      example: {
        en: "Squeeze your shoulder blades together to engage your rhomboids during rows.",
        es: "Junta tus omóplatos para activar los romboides al hacer remo.",
      },
    },
    {
      id: "lats",
      word: "Latissimus Dorsi",
      alt: "Lats",
      aliases: ["lats", "lat"],
      es: "Dorsal Ancho (Dorsales)",
      ipa: "/ləˈtɪs.ɪ.məs ˈdɔːr.saɪ/",
      icon: "🦅",
      category: { en: "Back — Upper Body", es: "Espalda — Tren Superior" },
      example: {
        en: "Pull-ups and swimming heavily rely on the wide latissimus dorsi muscles.",
        es: "Las dominadas y la natación dependen mucho de los músculos dorsales anchos.",
      },
    },
    {
      id: "triceps",
      word: "Triceps",
      alt: "Back of Upper Arm",
      aliases: ["tricep"],
      es: "Tríceps",
      ipa: "/ˈtraɪ.seps/",
      icon: "💪",
      category: { en: "Back — Arms", es: "Espalda — Brazos" },
      example: {
        en: "Your triceps make up about two-thirds of your upper arm and straighten your elbow.",
        es: "Tus tríceps representan cerca de dos tercios del brazo y extienden el codo.",
      },
    },
    {
      id: "lower-back",
      word: "Erector Spinae",
      alt: "Lower Back Muscles",
      aliases: ["lower back", "lumbar muscles"],
      es: "Erectores Espinales (Espalda Baja)",
      ipa: "/ɪˈrek.tər ˈspaɪ.niː/",
      icon: "🧍",
      category: { en: "Back — Core", es: "Espalda — Core" },
      example: {
        en: "The erector spinae muscles run along the spine and keep your torso upright.",
        es: "Los erectores espinales corren junto a la columna y mantienen el torso erguido.",
      },
    },
    {
      id: "glutes",
      word: "Gluteus Maximus",
      alt: "Glutes",
      aliases: ["glutes", "glute", "buttocks"],
      es: "Glúteo Mayor (Glúteos)",
      ipa: "/ˈɡluː.ti.əs ˈmæk.sɪ.məs/",
      icon: "🍑",
      category: { en: "Back — Lower Body", es: "Espalda — Tren Inferior" },
      example: {
        en: "The glutes are the largest muscles in the body and power sprinting and jumping.",
        es: "Los glúteos son los músculos más grandes del cuerpo e impulsan la carrera y el salto.",
      },
    },
    {
      id: "hamstrings",
      word: "Hamstrings",
      alt: "Back of Thighs",
      aliases: ["hamstring", "back thigh"],
      es: "Isquiotibiales",
      ipa: "/ˈhæm.strɪŋz/",
      icon: "🏃",
      category: { en: "Back — Lower Body", es: "Espalda — Tren Inferior" },
      example: {
        en: "Stretch your hamstrings gently after a long run to stay flexible.",
        es: "Estira suavemente los isquiotibiales después de correr para mantener la flexibilidad.",
      },
    },
    {
      id: "calves",
      word: "Calves",
      alt: "Gastrocnemius",
      aliases: ["calf", "gastrocnemius", "calf muscles"],
      es: "Gemelos / Pantorrillas",
      ipa: "/kævz/",
      icon: "🦵",
      category: { en: "Back — Lower Body", es: "Espalda — Tren Inferior" },
      example: {
        en: "Standing on your tiptoes immediately contracts your calf muscles.",
        es: "Pararte de puntillas contrae de inmediato los músculos de las pantorrillas.",
      },
    },
  ];

  function buildSvg(itemAttrs, isEs) {
    return `
      <svg class="kitchen-svg" viewBox="0 0 1000 560" xmlns="http://www.w3.org/2000/svg" role="img"
        aria-label="${isEs ? "Mapa muscular humano interactivo frontal y posterior con 20 músculos" : "Interactive front and back human muscle chart with 20 muscles"}">
        <defs>
          <linearGradient id="musc-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fff7ed" />
            <stop offset="100%" stop-color="#ffedd5" />
          </linearGradient>
          <linearGradient id="musc-red" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ef4444" />
            <stop offset="100%" stop-color="#b91c1c" />
          </linearGradient>
          <linearGradient id="musc-coral" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f87171" />
            <stop offset="100%" stop-color="#dc2626" />
          </linearGradient>
          <linearGradient id="musc-deep" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#dc2626" />
            <stop offset="100%" stop-color="#991b1b" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1000" height="560" fill="url(#musc-bg)" />

        <!-- Two Clean Anatomical Cards (Front Left / Back Right) -->
        <rect x="34" y="22" width="446" height="516" rx="22" fill="#ffffff" stroke="#fed7aa" stroke-width="2.5" />
        <rect x="520" y="22" width="446" height="516" rx="22" fill="#ffffff" stroke="#fed7aa" stroke-width="2.5" />

        <!-- Subtle View Indicators (Front / Back icon badges, no muscle spoilers) -->
        <rect x="192" y="34" width="130" height="24" rx="12" fill="#ffedd5" />
        <text x="257" y="50" text-anchor="middle" fill="#9a3412" font-family="Outfit, sans-serif" font-weight="700" font-size="12">${isEs ? "VISTA FRONTAL" : "FRONT VIEW"}</text>
        <rect x="678" y="34" width="130" height="24" rx="12" fill="#ffedd5" />
        <text x="743" y="50" text-anchor="middle" fill="#9a3412" font-family="Outfit, sans-serif" font-weight="700" font-size="12">${isEs ? "VISTA POSTERIOR" : "BACK VIEW"}</text>

        <!-- ==================== FRONT FIGURE (CENTER x=257) ==================== -->
        <!-- Base Silhouette -->
        <circle cx="257" cy="96" r="28" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2" />
        <path d="M 218 504 L 244 504 L 240 520 L 204 520 Z" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.5" />
        <path d="M 270 504 L 296 504 L 310 520 L 274 520 Z" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.5" />

        <!-- 1. STERNOCLEIDOMASTOID (Neck) -->
        <g ${itemAttrs("neck-muscle")}>
          <path d="M 244 120 L 257 148 L 270 120 Z" fill="url(#musc-coral)" stroke="#7f1d1d" stroke-width="1.8" />
        </g>

        <!-- 2. DELTOIDS (Front Shoulders) -->
        <g ${itemAttrs("deltoids")}>
          <path d="M 176 164 Q 186 138 214 144 L 206 184 Q 180 186 176 164 Z" fill="url(#musc-red)" stroke="#7f1d1d" stroke-width="2" />
          <path d="M 338 164 Q 328 138 300 144 L 308 184 Q 334 186 338 164 Z" fill="url(#musc-red)" stroke="#7f1d1d" stroke-width="2" />
        </g>

        <!-- 3. PECTORALS (Chest) -->
        <g ${itemAttrs("pectorals")}>
          <path d="M 210 146 L 255 152 L 255 202 Q 226 206 206 188 Z" fill="url(#musc-deep)" stroke="#7f1d1d" stroke-width="2" />
          <path d="M 304 146 L 259 152 L 259 202 Q 288 206 308 188 Z" fill="url(#musc-deep)" stroke="#7f1d1d" stroke-width="2" />
        </g>

        <!-- 4. BICEPS -->
        <g ${itemAttrs("biceps")}>
          <ellipse cx="182" cy="216" rx="16" ry="32" transform="rotate(8 182 216)" fill="url(#musc-coral)" stroke="#7f1d1d" stroke-width="2" />
          <ellipse cx="332" cy="216" rx="16" ry="32" transform="rotate(-8 332 216)" fill="url(#musc-coral)" stroke="#7f1d1d" stroke-width="2" />
        </g>

        <!-- 5. FOREARM FLEXORS -->
        <g ${itemAttrs("forearms")}>
          <path d="M 164 252 L 190 254 L 178 320 L 158 316 Z" fill="url(#musc-red)" stroke="#7f1d1d" stroke-width="2" />
          <path d="M 350 252 L 324 254 L 336 320 L 356 316 Z" fill="url(#musc-red)" stroke="#7f1d1d" stroke-width="2" />
        </g>

        <!-- 6. ABDOMINALS (Six-Pack) -->
        <g ${itemAttrs("abdominals")}>
          <rect x="234" y="206" width="21" height="22" rx="5" fill="url(#musc-red)" stroke="#7f1d1d" stroke-width="1.8" />
          <rect x="259" y="206" width="21" height="22" rx="5" fill="url(#musc-red)" stroke="#7f1d1d" stroke-width="1.8" />
          <rect x="235" y="232" width="20" height="22" rx="5" fill="url(#musc-red)" stroke="#7f1d1d" stroke-width="1.8" />
          <rect x="259" y="232" width="20" height="22" rx="5" fill="url(#musc-red)" stroke="#7f1d1d" stroke-width="1.8" />
          <rect x="237" y="258" width="18" height="24" rx="5" fill="url(#musc-red)" stroke="#7f1d1d" stroke-width="1.8" />
          <rect x="259" y="258" width="18" height="24" rx="5" fill="url(#musc-red)" stroke="#7f1d1d" stroke-width="1.8" />
        </g>

        <!-- 7. OBLIQUES -->
        <g ${itemAttrs("obliques")}>
          <path d="M 210 198 L 232 206 L 234 282 L 214 274 Z" fill="url(#musc-coral)" stroke="#7f1d1d" stroke-width="1.8" />
          <path d="M 304 198 L 282 206 L 280 282 L 300 274 Z" fill="url(#musc-coral)" stroke="#7f1d1d" stroke-width="1.8" />
        </g>

        <!-- 8. HIP FLEXORS -->
        <g ${itemAttrs("hip-flexors")}>
          <path d="M 214 278 L 252 290 L 242 320 L 208 310 Z" fill="url(#musc-deep)" stroke="#7f1d1d" stroke-width="1.8" />
          <path d="M 300 278 L 262 290 L 272 320 L 306 310 Z" fill="url(#musc-deep)" stroke="#7f1d1d" stroke-width="1.8" />
        </g>

        <!-- 9. QUADRICEPS -->
        <g ${itemAttrs("quadriceps")}>
          <path d="M 206 314 Q 198 366 218 408 L 240 408 L 238 320 Z" fill="url(#musc-red)" stroke="#7f1d1d" stroke-width="2" />
          <path d="M 308 314 Q 316 366 296 408 L 274 408 L 276 320 Z" fill="url(#musc-red)" stroke="#7f1d1d" stroke-width="2" />
        </g>

        <!-- 10. ADDUCTORS (Inner Thighs) -->
        <g ${itemAttrs("adductors")}>
          <path d="M 239 320 L 255 316 L 248 398 L 238 398 Z" fill="url(#musc-coral)" stroke="#7f1d1d" stroke-width="1.8" />
          <path d="M 275 320 L 259 316 L 266 398 L 276 398 Z" fill="url(#musc-coral)" stroke="#7f1d1d" stroke-width="1.8" />
        </g>

        <!-- Knees (decorative) -->
        <ellipse cx="232" cy="414" rx="14" ry="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5" />
        <ellipse cx="282" cy="414" rx="14" ry="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5" />

        <!-- 11. TIBIALIS ANTERIOR (Shin Muscle) -->
        <g ${itemAttrs("tibialis")}>
          <path d="M 218 426 L 244 426 L 240 502 L 222 502 Z" fill="url(#musc-red)" stroke="#7f1d1d" stroke-width="2" />
          <path d="M 270 426 L 296 426 L 292 502 L 274 502 Z" fill="url(#musc-red)" stroke="#7f1d1d" stroke-width="2" />
        </g>

        <!-- ==================== BACK FIGURE (CENTER x=743) ==================== -->
        <!-- Base Silhouette -->
        <circle cx="743" cy="96" r="28" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2" />
        <path d="M 704 504 L 730 504 L 728 520 L 696 520 Z" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.5" />
        <path d="M 756 504 L 782 504 L 790 520 L 758 520 Z" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.5" />

        <!-- 12. TRAPEZIUS (Diamond Upper Back) -->
        <g ${itemAttrs("trapezius")}>
          <polygon points="743,118 696,148 743,198 790,148" fill="url(#musc-deep)" stroke="#7f1d1d" stroke-width="2" />
        </g>

        <!-- 13. POSTERIOR DELTOIDS (Rear Shoulders) -->
        <g ${itemAttrs("rear-delts")}>
          <path d="M 662 164 Q 672 138 698 144 L 694 184 Q 666 186 662 164 Z" fill="url(#musc-red)" stroke="#7f1d1d" stroke-width="2" />
          <path d="M 824 164 Q 814 138 788 144 L 792 184 Q 820 186 824 164 Z" fill="url(#musc-red)" stroke="#7f1d1d" stroke-width="2" />
        </g>

        <!-- 14. RHOMBOIDS (Between Shoulder Blades) -->
        <g ${itemAttrs("rhomboids")}>
          <rect x="716" y="168" width="54" height="44" rx="10" fill="url(#musc-coral)" stroke="#7f1d1d" stroke-width="1.8" />
        </g>

        <!-- 15. LATISSIMUS DORSI (Lats — V-taper Sides of Back) -->
        <g ${itemAttrs("lats")}>
          <path d="M 694 184 L 720 198 L 722 254 L 702 254 Q 688 220 694 184 Z" fill="url(#musc-red)" stroke="#7f1d1d" stroke-width="2" />
          <path d="M 792 184 L 766 198 L 764 254 L 784 254 Q 798 220 792 184 Z" fill="url(#musc-red)" stroke="#7f1d1d" stroke-width="2" />
        </g>

        <!-- 16. TRICEPS (Back of Upper Arms) -->
        <g ${itemAttrs("triceps")}>
          <ellipse cx="668" cy="218" rx="16" ry="34" transform="rotate(8 668 218)" fill="url(#musc-deep)" stroke="#7f1d1d" stroke-width="2" />
          <ellipse cx="818" cy="218" rx="16" ry="34" transform="rotate(-8 818 218)" fill="url(#musc-deep)" stroke="#7f1d1d" stroke-width="2" />
          <!-- Neutral forearms -->
          <path d="M 650 254 L 676 254 L 664 318 L 644 316 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5" />
          <path d="M 836 254 L 810 254 L 822 318 L 842 316 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5" />
        </g>

        <!-- 17. ERECTOR SPINAE (Lower Back) -->
        <g ${itemAttrs("lower-back")}>
          <rect x="720" y="218" width="20" height="58" rx="8" fill="url(#musc-coral)" stroke="#7f1d1d" stroke-width="1.8" />
          <rect x="746" y="218" width="20" height="58" rx="8" fill="url(#musc-coral)" stroke="#7f1d1d" stroke-width="1.8" />
        </g>

        <!-- 18. GLUTEUS MAXIMUS (Glutes) -->
        <g ${itemAttrs("glutes")}>
          <path d="M 696 276 Q 720 272 742 284 L 742 332 Q 704 340 694 314 Z" fill="url(#musc-deep)" stroke="#7f1d1d" stroke-width="2" />
          <path d="M 790 276 Q 766 272 744 284 L 744 332 Q 782 340 792 314 Z" fill="url(#musc-deep)" stroke="#7f1d1d" stroke-width="2" />
        </g>

        <!-- 19. HAMSTRINGS (Back of Thighs) -->
        <g ${itemAttrs("hamstrings")}>
          <path d="M 698 334 L 740 334 L 734 412 L 704 412 Z" fill="url(#musc-red)" stroke="#7f1d1d" stroke-width="2" />
          <path d="M 746 334 L 788 334 L 782 412 L 752 412 Z" fill="url(#musc-red)" stroke="#7f1d1d" stroke-width="2" />
        </g>

        <!-- 20. CALVES (Gastrocnemius) -->
        <g ${itemAttrs("calves")}>
          <path d="M 704 422 Q 694 456 710 492 L 728 492 Q 740 456 732 422 Z" fill="url(#musc-coral)" stroke="#7f1d1d" stroke-width="2" />
          <path d="M 754 422 Q 746 456 758 492 L 776 492 Q 792 456 782 422 Z" fill="url(#musc-coral)" stroke="#7f1d1d" stroke-width="2" />
          <!-- Achilles Tendon accents -->
          <rect x="714" y="486" width="10" height="20" rx="3" fill="#fef3c7" stroke="#b45309" stroke-width="1.2" />
          <rect x="762" y="486" width="10" height="20" rx="3" fill="#fef3c7" stroke="#b45309" stroke-width="1.2" />
        </g>
      </svg>
    `;
  }

  window.LinguaVelaScene.mount({
    rootId: "muscles-interactive-root",
    badgeId: "muscles-total-badge",
    sceneNameEn: "Human Muscles",
    sceneNameEs: "Músculos del Cuerpo",
    itemNounEn: "muscle",
    itemNounPluralEn: "muscles",
    itemNounEs: "músculo",
    itemNounPluralEs: "músculos",
    inSceneEn: "on the muscle chart",
    inSceneEs: "en el mapa muscular",
    listPlaceholderEn: "e.g. Biceps, Pectorals, Quadriceps, Glutes, Calves...",
    listPlaceholderEs: "Ej. Biceps, Pectorals, Quadriceps, Glutes, Calves...",
    exploreTitleEn: "Explore Major Human Muscles",
    exploreTitleEs: "Explora los Músculos del Cuerpo",
    explorePromptEn:
      "Click any muscle on the Front View or Back View — such as the pectorals, biceps, quadriceps, lats, glutes, or calves — to learn its English name, pronunciation, and function.",
    explorePromptEs:
      "Haz clic en cualquier músculo en la vista frontal o posterior —como pectorales, bíceps, cuádriceps, dorsales, glúteos o gemelos— para aprender su nombre en inglés y pronunciación.",
    items: ITEMS,
    buildSvg,
  });
})();
