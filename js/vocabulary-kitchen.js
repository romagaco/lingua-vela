/**
 * LinguaVela — Interactive Vocabulary Scene: Interactive Kitchen
 * Category under Lessons -> Vocabulary -> Interactive Kitchen
 * Pure Vanilla JavaScript (ES6+) + Inline Accessible SVG.
 * Features:
 *   - 24 clickable objects inside an illustrated kitchen scene
 *   - Click (or keyboard Enter/Space) any object to reveal English word, IPA, Spanish translation & example
 *   - Web Speech API pronunciation (US English) with auto-speak toggle
 *   - Two modes: Explore Mode (discover all 24 objects) & Find-It Challenge ("Where is the...?")
 *   - Bilingual ES/EN UI reacting to <html lang> changes
 */

(() => {
  "use strict";

  const KITCHEN_ITEMS = [
    {
      id: "refrigerator",
      word: "Refrigerator",
      alt: "Fridge",
      es: "Refrigerador / Nevera",
      ipa: "/rɪˈfrɪdʒ.ə.reɪ.tər/",
      icon: "🧊",
      category: { en: "Appliance", es: "Electrodoméstico" },
      example: {
        en: "Put the milk back in the refrigerator so it stays cold.",
        es: "Vuelve a guardar la leche en el refrigerador para que se mantenga fría.",
      },
    },
    {
      id: "cabinet",
      word: "Cabinet",
      alt: "Cupboard",
      es: "Alacena / Gabinete",
      ipa: "/ˈkæb.ɪ.nət/",
      icon: "🚪",
      category: { en: "Furniture", es: "Mobiliario" },
      example: {
        en: "The glasses and cereal boxes are in the upper cabinet.",
        es: "Los vasos y las cajas de cereal están en el gabinete superior.",
      },
    },
    {
      id: "spatula",
      word: "Spatula",
      es: "Espátula",
      ipa: "/ˈspætʃ.ə.lə/",
      icon: "🍳",
      category: { en: "Utensil", es: "Utensilio" },
      example: {
        en: "Use the spatula to flip the pancakes gently.",
        es: "Usa la espátula para voltear los panqueques suavemente.",
      },
    },
    {
      id: "cutting-board",
      word: "Cutting Board",
      alt: "Chopping Board",
      es: "Tabla de Cortar",
      ipa: "/ˈkʌt.ɪŋ bɔːrd/",
      icon: "🪵",
      category: { en: "Prep Tool", es: "Preparación" },
      example: {
        en: "Always chop vegetables on a clean wooden cutting board.",
        es: "Pica siempre las verduras sobre una tabla de cortar limpia.",
      },
    },
    {
      id: "knife",
      word: "Chef's Knife",
      es: "Cuchillo de Chef",
      ipa: "/ʃefs naɪf/",
      icon: "🔪",
      category: { en: "Utensil", es: "Utensilio" },
      example: {
        en: "Be careful—that chef's knife is very sharp.",
        es: "Ten cuidado: ese cuchillo de chef está muy afilado.",
      },
    },
    {
      id: "mixing-bowl",
      word: "Mixing Bowl",
      es: "Tazón para Mezclar",
      ipa: "/ˈmɪk.sɪŋ boʊl/",
      icon: "🥣",
      category: { en: "Prep Tool", es: "Preparación" },
      example: {
        en: "Combine the flour, eggs, and sugar in a large mixing bowl.",
        es: "Mezcla la harina, los huevos y el azúcar en un tazón grande.",
      },
    },
    {
      id: "wooden-spoon",
      word: "Wooden Spoon",
      es: "Cuchara de Madera",
      ipa: "/ˈwʊd.ən spuːn/",
      icon: "🥄",
      category: { en: "Utensil", es: "Utensilio" },
      example: {
        en: "Stir the tomato sauce slowly with a wooden spoon.",
        es: "Revuelve la salsa de tomate lentamente con una cuchara de madera.",
      },
    },
    {
      id: "microwave",
      word: "Microwave",
      es: "Microondas",
      ipa: "/ˈmaɪ.krə.weɪv/",
      icon: "📻",
      category: { en: "Appliance", es: "Electrodoméstico" },
      example: {
        en: "Heat the soup in the microwave for two minutes.",
        es: "Calienta la sopa en el microondas durante dos minutos.",
      },
    },
    {
      id: "cooking-pot",
      word: "Cooking Pot",
      es: "Olla",
      ipa: "/ˈkʊk.ɪŋ pɒt/",
      icon: "🍲",
      category: { en: "Cookware", es: "Batería de Cocina" },
      example: {
        en: "Boil salted water in the cooking pot before adding the pasta.",
        es: "Hierve agua con sal en la olla antes de agregar la pasta.",
      },
    },
    {
      id: "frying-pan",
      word: "Frying Pan",
      alt: "Skillet",
      es: "Sartén",
      ipa: "/ˈfraɪ.ɪŋ pæn/",
      icon: "🍳",
      category: { en: "Cookware", es: "Batería de Cocina" },
      example: {
        en: "Warm a little olive oil in the frying pan over medium heat.",
        es: "Calienta un poco de aceite de oliva en la sartén a fuego medio.",
      },
    },
    {
      id: "stove",
      word: "Stove",
      alt: "Stovetop",
      es: "Estufa",
      ipa: "/stoʊv/",
      icon: "🔥",
      category: { en: "Appliance", es: "Electrodoméstico" },
      example: {
        en: "Remember to turn off the stove when you finish cooking.",
        es: "Recuerda apagar la estufa cuando termines de cocinar.",
      },
    },
    {
      id: "oven",
      word: "Oven",
      es: "Horno",
      ipa: "/ˈʌv.ən/",
      icon: "🥧",
      category: { en: "Appliance", es: "Electrodoméstico" },
      example: {
        en: "Preheat the oven to 180 degrees before baking the bread.",
        es: "Precalienta el horno a 180 grados antes de hornear el pan.",
      },
    },
    {
      id: "dish-towel",
      word: "Dish Towel",
      alt: "Tea Towel",
      es: "Paño de Cocina",
      ipa: "/dɪʃ ˈtaʊ.əl/",
      icon: "🧻",
      category: { en: "Linen", es: "Textil" },
      example: {
        en: "Dry your hands with the clean dish towel hanging by the oven.",
        es: "Sécate las manos con el paño de cocina limpio colgado en el horno.",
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
        en: "Open the kitchen window to let in some fresh morning air.",
        es: "Abre la ventana de la cocina para dejar entrar aire fresco.",
      },
    },
    {
      id: "faucet",
      word: "Faucet",
      alt: "Tap",
      es: "Grifo / Llave de Agua",
      ipa: "/ˈfɔː.sɪt/",
      icon: "🚰",
      category: { en: "Fixture", es: "Estructura" },
      example: {
        en: "Turn on the faucet and rinse the strawberries well.",
        es: "Abre el grifo y enjuaga bien las fresas.",
      },
    },
    {
      id: "sink",
      word: "Sink",
      es: "Fregadero / Tarja",
      ipa: "/sɪŋk/",
      icon: "🫧",
      category: { en: "Fixture", es: "Estructura" },
      example: {
        en: "Please place the dirty dishes in the sink after dinner.",
        es: "Por favor coloca los platos sucios en el fregadero después de cenar.",
      },
    },
    {
      id: "spice-rack",
      word: "Spice Rack",
      es: "Especiero",
      ipa: "/spaɪs ræk/",
      icon: "🧂",
      category: { en: "Storage", es: "Organización" },
      example: {
        en: "Oregano, cumin, and paprika are organized on the spice rack.",
        es: "El orégano, el comino y el pimentón están ordenados en el especiero.",
      },
    },
    {
      id: "plate",
      word: "Plate",
      es: "Plato",
      ipa: "/pleɪt/",
      icon: "🍽️",
      category: { en: "Tableware", es: "Vajilla" },
      example: {
        en: "Grab a clean plate from the shelf and set the table.",
        es: "Toma un plato limpio del estante y pon la mesa.",
      },
    },
    {
      id: "kettle",
      word: "Kettle",
      es: "Tetera / Hervidor",
      ipa: "/ˈket.əl/",
      icon: "🫖",
      category: { en: "Cookware", es: "Batería de Cocina" },
      example: {
        en: "I'll put the kettle on so we can have a cup of tea.",
        es: "Pondré a hervir la tetera para que tomemos una taza de té.",
      },
    },
    {
      id: "toaster",
      word: "Toaster",
      es: "Tostadora",
      ipa: "/ˈtoʊ.stər/",
      icon: "🍞",
      category: { en: "Appliance", es: "Electrodoméstico" },
      example: {
        en: "Two golden slices of bread popped out of the toaster.",
        es: "Dos rebanadas doradas de pan saltaron de la tostadora.",
      },
    },
    {
      id: "blender",
      word: "Blender",
      es: "Licuadora",
      ipa: "/ˈblen.dər/",
      icon: "🥤",
      category: { en: "Appliance", es: "Electrodoméstico" },
      example: {
        en: "Make a mango smoothie in the blender for breakfast.",
        es: "Prepara un batido de mango en la licuadora para el desayuno.",
      },
    },
    {
      id: "coffee-maker",
      word: "Coffee Maker",
      es: "Cafetera",
      ipa: "/ˈkɒf.i ˈmeɪ.kər/",
      icon: "☕",
      category: { en: "Appliance", es: "Electrodoméstico" },
      example: {
        en: "The coffee maker fills the whole kitchen with a warm aroma.",
        es: "La cafetera llena toda la cocina de un aroma cálido.",
      },
    },
    {
      id: "mug",
      word: "Mug",
      es: "Taza",
      ipa: "/mʌɡ/",
      icon: "🍵",
      category: { en: "Tableware", es: "Vajilla" },
      example: {
        en: "Pour the hot coffee carefully into your favorite mug.",
        es: "Vierte el café caliente con cuidado en tu taza favorita.",
      },
    },
    {
      id: "trash-can",
      word: "Trash Can",
      alt: "Bin",
      es: "Bote de Basura",
      ipa: "/træʃ kæn/",
      icon: "🗑️",
      category: { en: "Storage", es: "Organización" },
      example: {
        en: "Toss the vegetable peels into the trash can under the counter.",
        es: "Tira las cáscaras de verdura al bote de basura bajo la barra.",
      },
    },
  ];

  const ITEM_MAP = new Map(KITCHEN_ITEMS.map((item) => [item.id, item]));

  /* ==========================================================================
     State
     ========================================================================== */

  let mode = "explore"; // "explore" | "quiz"
  let selectedId = null;
  let autoSpeak = true;
  const discoveredIds = new Set();

  // Find-It Challenge state
  let quizQueue = [];
  let quizTarget = null;
  let quizScore = 0;
  let quizStreak = 0;
  let quizFeedback = null; // { type: "correct"|"wrong"|"complete", text: string }

  const lang = () => (document.documentElement.lang === "en" ? "en" : "es");
  const t = (obj) => (obj && obj[lang()] ? obj[lang()] : obj?.en || "");

  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    } catch {
      // Ignore speech synthesis errors
    }
  }

  /* ==========================================================================
     Interactive Kitchen SVG Illustration (1000 x 540)
     ========================================================================== */

  function buildKitchenSvg() {
    const isEs = lang() === "es";
    const ariaLabel = (item) =>
      mode === "quiz"
        ? isEs
          ? "Objeto de cocina interactivo"
          : "Interactive kitchen object"
        : `${item.word} (${item.es})`;

    const itemAttrs = (id) => {
      const item = ITEM_MAP.get(id);
      const isSelected = selectedId === id;
      const isDiscovered = discoveredIds.has(id);
      const cls = [
        "kitchen-hotspot",
        isSelected ? "is-selected" : "",
        isDiscovered ? "is-discovered" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `class="${cls}" data-kitchen-id="${id}" tabindex="0" role="button" aria-label="${ariaLabel(item)}"`;
    };

    return `
      <svg
        class="kitchen-svg"
        viewBox="0 0 1000 540"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="${isEs ? "Escena interactiva de una cocina con 24 objetos" : "Interactive kitchen scene with 24 clickable objects"}"
      >
        <defs>
          <linearGradient id="k-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fdf6ec" />
            <stop offset="100%" stop-color="#f3e7d5" />
          </linearGradient>
          <linearGradient id="k-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#7dd3fc" />
            <stop offset="100%" stop-color="#e0f2fe" />
          </linearGradient>
          <linearGradient id="k-fridge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#f8fafc" />
            <stop offset="100%" stop-color="#e2e8f0" />
          </linearGradient>
          <linearGradient id="k-steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#e2e8f0" />
            <stop offset="100%" stop-color="#94a3b8" />
          </linearGradient>
          <pattern id="k-tile" width="32" height="20" patternUnits="userSpaceOnUse">
            <rect width="32" height="20" fill="#fffaf3" stroke="#e7d9c6" stroke-width="1" />
          </pattern>
        </defs>

        <!-- Background Wall & Backsplash -->
        <rect x="0" y="0" width="1000" height="456" fill="url(#k-wall)" />
        <rect x="160" y="188" width="840" height="108" fill="url(#k-tile)" />
        <line x1="160" y1="188" x2="1000" y2="188" stroke="#d6c5ae" stroke-width="2" />

        <!-- Wooden Floor -->
        <rect x="0" y="456" width="1000" height="84" fill="#d4a373" />
        <line x1="0" y1="456" x2="1000" y2="456" stroke="#9c6644" stroke-width="3" />
        <line x1="0" y1="484" x2="1000" y2="484" stroke="#bc8a5f" stroke-width="1.5" />
        <line x1="0" y1="512" x2="1000" y2="512" stroke="#bc8a5f" stroke-width="1.5" />
        <line x1="180" y1="456" x2="145" y2="540" stroke="#bc8a5f" stroke-width="1.5" />
        <line x1="420" y1="456" x2="405" y2="540" stroke="#bc8a5f" stroke-width="1.5" />
        <line x1="680" y1="456" x2="700" y2="540" stroke="#bc8a5f" stroke-width="1.5" />
        <line x1="880" y1="456" x2="925" y2="540" stroke="#bc8a5f" stroke-width="1.5" />

        <!-- Lower Base Cabinets (Background Structure) -->
        <rect x="164" y="314" width="748" height="142" fill="#e6ccb2" stroke="#b08968" stroke-width="2" />
        <!-- Left drawers -->
        <rect x="176" y="326" width="164" height="36" rx="4" fill="#ede0d4" stroke="#b08968" stroke-width="1.5" />
        <rect x="242" y="341" width="32" height="6" rx="3" fill="#7f5539" />
        <rect x="176" y="370" width="164" height="76" rx="4" fill="#ede0d4" stroke="#b08968" stroke-width="1.5" />
        <rect x="242" y="384" width="32" height="6" rx="3" fill="#7f5539" />
        <!-- Under-sink doors -->
        <rect x="546" y="326" width="84" height="120" rx="4" fill="#ede0d4" stroke="#b08968" stroke-width="1.5" />
        <rect x="636" y="326" width="84" height="120" rx="4" fill="#ede0d4" stroke="#b08968" stroke-width="1.5" />
        <circle cx="620" cy="360" r="4" fill="#7f5539" />
        <circle cx="646" cy="360" r="4" fill="#7f5539" />
        <!-- Right drawers -->
        <rect x="734" y="326" width="164" height="36" rx="4" fill="#ede0d4" stroke="#b08968" stroke-width="1.5" />
        <rect x="800" y="341" width="32" height="6" rx="3" fill="#7f5539" />
        <rect x="734" y="370" width="164" height="76" rx="4" fill="#ede0d4" stroke="#b08968" stroke-width="1.5" />
        <rect x="800" y="384" width="32" height="6" rx="3" fill="#7f5539" />

        <!-- Countertop Slab (extends over trash nook) -->
        <rect x="160" y="294" width="832" height="20" rx="4" fill="#7f5539" stroke="#582f0e" stroke-width="2" />
        <rect x="162" y="295" width="828" height="6" rx="2" fill="#9c6644" opacity="0.7" />
        <!-- Support leg for right overhang -->
        <rect x="984" y="314" width="8" height="142" fill="#b08968" />

        <!-- ==================== 1. REFRIGERATOR ==================== -->
        <g ${itemAttrs("refrigerator")}>
          <rect x="18" y="72" width="134" height="384" rx="12" fill="url(#k-fridge)" stroke="#64748b" stroke-width="2.5" />
          <line x1="20" y1="210" x2="150" y2="210" stroke="#94a3b8" stroke-width="2.5" />
          <!-- Handles -->
          <rect x="130" y="128" width="8" height="64" rx="4" fill="#64748b" />
          <rect x="130" y="232" width="8" height="96" rx="4" fill="#64748b" />
          <!-- Ice/Water dispenser & cute magnet -->
          <rect x="44" y="242" width="46" height="58" rx="6" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.5" />
          <rect x="52" y="252" width="30" height="36" rx="3" fill="#475569" />
          <circle cx="48" cy="118" r="9" fill="#ef4444" />
          <rect x="64" y="108" width="24" height="28" rx="2" fill="#fef08a" stroke="#eab308" stroke-width="1" />
        </g>

        <!-- ==================== 2. CABINET ==================== -->
        <g ${itemAttrs("cabinet")}>
          <rect x="174" y="34" width="168" height="120" rx="6" fill="#e6ccb2" stroke="#8d6e63" stroke-width="2.5" />
          <rect x="182" y="42" width="73" height="104" rx="4" fill="#ede0d4" stroke="#b08968" stroke-width="1.5" />
          <rect x="261" y="42" width="73" height="104" rx="4" fill="#ede0d4" stroke="#b08968" stroke-width="1.5" />
          <rect x="242" y="104" width="6" height="24" rx="3" fill="#7f5539" />
          <rect x="268" y="104" width="6" height="24" rx="3" fill="#7f5539" />
        </g>

        <!-- Utensil Rail (Decorative) -->
        <line x1="184" y1="174" x2="332" y2="174" stroke="#64748b" stroke-width="4" stroke-linecap="round" />

        <!-- ==================== 3. SPATULA ==================== -->
        <g ${itemAttrs("spatula")}>
          <rect x="192" y="168" width="44" height="70" fill="transparent" />
          <rect x="210" y="174" width="8" height="32" rx="4" fill="#334155" />
          <rect x="200" y="204" width="28" height="30" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="1.5" />
          <line x1="207" y1="210" x2="207" y2="228" stroke="#475569" stroke-width="2" />
          <line x1="214" y1="210" x2="214" y2="228" stroke="#475569" stroke-width="2" />
          <line x1="221" y1="210" x2="221" y2="228" stroke="#475569" stroke-width="2" />
        </g>

        <!-- ==================== 4. CUTTING BOARD ==================== -->
        <g ${itemAttrs("cutting-board")}>
          <rect x="174" y="274" width="86" height="20" rx="5" fill="#d99b66" stroke="#8d5524" stroke-width="2" />
          <circle cx="186" cy="284" r="3.5" fill="#fffaf3" stroke="#8d5524" stroke-width="1.2" />
          <line x1="198" y1="281" x2="252" y2="281" stroke="#b5763c" stroke-width="1.5" />
          <line x1="202" y1="287" x2="246" y2="287" stroke="#b5763c" stroke-width="1.5" />
        </g>

        <!-- ==================== 5. CHEF'S KNIFE ==================== -->
        <g ${itemAttrs("knife")}>
          <rect x="180" y="246" width="82" height="28" fill="transparent" />
          <!-- Blade -->
          <path d="M 184 268 L 228 252 L 230 268 Z" fill="#e2e8f0" stroke="#475569" stroke-width="1.8" />
          <!-- Handle -->
          <rect x="229" y="259" width="28" height="10" rx="3" fill="#1e293b" />
          <circle cx="238" cy="264" r="1.5" fill="#cbd5e1" />
          <circle cx="248" cy="264" r="1.5" fill="#cbd5e1" />
        </g>

        <!-- ==================== 6. MIXING BOWL ==================== -->
        <g ${itemAttrs("mixing-bowl")}>
          <path d="M 272 254 L 340 254 C 338 282 324 294 306 294 C 288 294 274 282 272 254 Z" fill="#f59e0b" stroke="#b45309" stroke-width="2" />
          <ellipse cx="306" cy="254" rx="34" ry="7" fill="#fcd34d" stroke="#b45309" stroke-width="2" />
        </g>

        <!-- ==================== 7. WOODEN SPOON ==================== -->
        <g ${itemAttrs("wooden-spoon")}>
          <rect x="308" y="204" width="46" height="54" fill="transparent" />
          <line x1="318" y1="254" x2="340" y2="220" stroke="#a47148" stroke-width="7" stroke-linecap="round" />
          <ellipse cx="343" cy="215" rx="9" ry="13" transform="rotate(32 343 215)" fill="#c68b59" stroke="#7f5539" stroke-width="1.8" />
        </g>

        <!-- ==================== 8. MICROWAVE ==================== -->
        <g ${itemAttrs("microwave")}>
          <rect x="362" y="96" width="166" height="86" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="2.5" />
          <rect x="372" y="106" width="106" height="66" rx="5" fill="#1e293b" stroke="#334155" stroke-width="2" />
          <line x1="382" y1="118" x2="404" y2="118" stroke="#64748b" stroke-width="2" opacity="0.6" />
          <rect x="488" y="106" width="30" height="20" rx="3" fill="#0f172a" />
          <text x="503" y="120" text-anchor="middle" fill="#4ade80" font-family="monospace" font-size="10">12:00</text>
          <rect x="488" y="132" width="30" height="40" rx="3" fill="#cbd5e1" stroke="#64748b" stroke-width="1" />
          <circle cx="496" cy="142" r="2.5" fill="#475569" />
          <circle cx="508" cy="142" r="2.5" fill="#475569" />
          <circle cx="496" cy="154" r="2.5" fill="#475569" />
          <circle cx="508" cy="154" r="2.5" fill="#475569" />
          <rect x="493" y="162" width="20" height="6" rx="2" fill="#ef4444" />
        </g>

        <!-- ==================== 9. STOVE ==================== -->
        <g ${itemAttrs("stove")}>
          <rect x="356" y="294" width="178" height="22" rx="3" fill="#334155" stroke="#0f172a" stroke-width="2" />
          <!-- Burners -->
          <rect x="372" y="290" width="54" height="5" rx="2" fill="#0f172a" />
          <rect x="454" y="290" width="58" height="5" rx="2" fill="#0f172a" />
          <!-- Knobs -->
          <circle cx="384" cy="305" r="5" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.2" />
          <circle cx="412" cy="305" r="5" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.2" />
          <circle cx="476" cy="305" r="5" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.2" />
          <circle cx="504" cy="305" r="5" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.2" />
        </g>

        <!-- ==================== 10. COOKING POT ==================== -->
        <g ${itemAttrs("cooking-pot")}>
          <!-- Steam -->
          <path d="M 388 232 Q 384 222 390 214" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" />
          <path d="M 404 228 Q 400 218 406 210" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" />
          <!-- Pot body -->
          <rect x="374" y="246" width="56" height="44" rx="5" fill="#dc2626" stroke="#991b1b" stroke-width="2" />
          <!-- Lid -->
          <path d="M 370 246 Q 402 234 434 246 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
          <circle cx="402" cy="236" r="4.5" fill="#1e293b" />
          <!-- Side handles -->
          <path d="M 374 256 C 364 256 364 268 374 268" fill="none" stroke="#1e293b" stroke-width="3" />
          <path d="M 430 256 C 440 256 440 268 430 268" fill="none" stroke="#1e293b" stroke-width="3" />
        </g>

        <!-- ==================== 11. FRYING PAN ==================== -->
        <g ${itemAttrs("frying-pan")}>
          <rect x="448" y="262" width="90" height="30" fill="transparent" />
          <path d="M 450 274 L 508 274 L 502 290 L 456 290 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2" />
          <line x1="506" y1="278" x2="536" y2="268" stroke="#334155" stroke-width="6" stroke-linecap="round" />
          <!-- Fried egg detail -->
          <ellipse cx="479" cy="274" rx="14" ry="4" fill="#ffffff" />
          <circle cx="479" cy="272" r="4.5" fill="#facc15" />
        </g>

        <!-- ==================== 12. OVEN ==================== -->
        <g ${itemAttrs("oven")}>
          <rect x="356" y="316" width="178" height="140" rx="4" fill="url(#k-steel)" stroke="#475569" stroke-width="2.5" />
          <!-- Handle -->
          <rect x="378" y="328" width="134" height="10" rx="5" fill="#334155" />
          <!-- Oven Window -->
          <rect x="378" y="352" width="134" height="74" rx="6" fill="#1e293b" stroke="#475569" stroke-width="2" />
          <line x1="386" y1="398" x2="504" y2="398" stroke="#64748b" stroke-width="2.5" />
          <rect x="416" y="384" width="56" height="14" rx="4" fill="#d97706" opacity="0.85" />
        </g>

        <!-- ==================== 13. DISH TOWEL ==================== -->
        <g ${itemAttrs("dish-towel")}>
          <rect x="486" y="334" width="38" height="78" rx="4" fill="#f43f5e" stroke="#be123c" stroke-width="1.8" />
          <line x1="488" y1="354" x2="522" y2="354" stroke="#ffe4e6" stroke-width="4" />
          <line x1="488" y1="370" x2="522" y2="370" stroke="#ffe4e6" stroke-width="4" />
          <line x1="488" y1="398" x2="522" y2="398" stroke="#ffe4e6" stroke-width="3" />
        </g>

        <!-- ==================== 14. WINDOW ==================== -->
        <g ${itemAttrs("window")}>
          <rect x="556" y="32" width="166" height="138" rx="6" fill="url(#k-sky)" stroke="#7f5539" stroke-width="6" />
          <!-- Sun & Clouds -->
          <circle cx="688" cy="64" r="14" fill="#fde047" />
          <ellipse cx="604" cy="72" rx="20" ry="10" fill="#ffffff" opacity="0.9" />
          <ellipse cx="618" cy="74" rx="16" ry="8" fill="#ffffff" opacity="0.9" />
          <!-- Panes -->
          <line x1="639" y1="32" x2="639" y2="170" stroke="#7f5539" stroke-width="4" />
          <line x1="556" y1="101" x2="722" y2="101" stroke="#7f5539" stroke-width="4" />
          <!-- Sill -->
          <rect x="548" y="168" width="182" height="10" rx="3" fill="#9c6644" />
        </g>

        <!-- ==================== 15. FAUCET ==================== -->
        <g ${itemAttrs("faucet")}>
          <rect x="614" y="220" width="58" height="72" fill="transparent" />
          <path d="M 636 290 L 636 244 C 636 226 662 226 662 246 L 662 258" fill="none" stroke="#64748b" stroke-width="8" stroke-linecap="round" />
          <path d="M 636 290 L 636 244 C 636 226 662 226 662 246 L 662 258" fill="none" stroke="#cbd5e1" stroke-width="3.5" stroke-linecap="round" />
          <rect x="626" y="282" width="20" height="10" rx="3" fill="#475569" />
          <!-- Water drop -->
          <path d="M 662 266 C 657 274 667 274 662 266 Z" fill="#38bdf8" />
        </g>

        <!-- ==================== 16. SINK ==================== -->
        <g ${itemAttrs("sink")}>
          <rect x="566" y="288" width="144" height="24" rx="6" fill="#cbd5e1" stroke="#475569" stroke-width="2.5" />
          <rect x="576" y="294" width="124" height="12" rx="4" fill="#94a3b8" />
          <!-- Soap bubbles -->
          <circle cx="604" cy="292" r="6" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="1.2" />
          <circle cx="614" cy="288" r="4" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="1.2" />
        </g>

        <!-- ==================== 17. SPICE RACK ==================== -->
        <g ${itemAttrs("spice-rack")}>
          <rect x="752" y="42" width="150" height="74" fill="transparent" />
          <!-- Shelf -->
          <rect x="754" y="106" width="146" height="10" rx="3" fill="#9c6644" stroke="#582f0e" stroke-width="1.5" />
          <!-- Spice Jars -->
          <rect x="766" y="64" width="22" height="42" rx="4" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.5" />
          <rect x="769" y="56" width="16" height="8" rx="2" fill="#475569" />
          <rect x="796" y="64" width="22" height="42" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="1.5" />
          <rect x="799" y="56" width="16" height="8" rx="2" fill="#475569" />
          <rect x="826" y="64" width="22" height="42" rx="4" fill="#22c55e" stroke="#166534" stroke-width="1.5" />
          <rect x="829" y="56" width="16" height="8" rx="2" fill="#475569" />
          <rect x="856" y="64" width="22" height="42" rx="4" fill="#a855f7" stroke="#581c87" stroke-width="1.5" />
          <rect x="859" y="56" width="16" height="8" rx="2" fill="#475569" />
        </g>

        <!-- ==================== 18. PLATE ==================== -->
        <g ${itemAttrs("plate")}>
          <rect x="754" y="136" width="146" height="54" fill="transparent" />
          <!-- Plate Shelf -->
          <rect x="754" y="178" width="146" height="10" rx="3" fill="#9c6644" stroke="#582f0e" stroke-width="1.5" />
          <!-- Standing & Stacked Plates -->
          <circle cx="792" cy="156" r="22" fill="#ffffff" stroke="#94a3b8" stroke-width="2" />
          <circle cx="792" cy="156" r="14" fill="none" stroke="#38bdf8" stroke-width="1.5" />
          <circle cx="836" cy="156" r="22" fill="#ffffff" stroke="#94a3b8" stroke-width="2" />
          <circle cx="836" cy="156" r="14" fill="none" stroke="#f59e0b" stroke-width="1.5" />
          <rect x="864" y="168" width="28" height="5" rx="2" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5" />
          <rect x="864" y="173" width="28" height="5" rx="2" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5" />
        </g>

        <!-- ==================== 19. KETTLE ==================== -->
        <g ${itemAttrs("kettle")}>
          <path d="M 730 250 C 730 230 762 230 762 250" fill="none" stroke="#1e293b" stroke-width="4" />
          <path d="M 724 294 L 732 252 L 760 252 L 768 294 Z" fill="#0ea5e9" stroke="#0369a1" stroke-width="2" />
          <path d="M 764 274 L 778 260 L 774 278 Z" fill="#0284c7" stroke="#0369a1" stroke-width="1.5" />
          <circle cx="746" cy="248" r="4" fill="#1e293b" />
        </g>

        <!-- ==================== 20. TOASTER ==================== -->
        <g ${itemAttrs("toaster")}>
          <!-- Toast slices popping out -->
          <rect x="794" y="242" width="18" height="20" rx="5" fill="#d97706" stroke="#92400e" stroke-width="1.5" />
          <rect x="814" y="242" width="18" height="20" rx="5" fill="#f59e0b" stroke="#92400e" stroke-width="1.5" />
          <!-- Toaster body -->
          <rect x="786" y="256" width="54" height="38" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="2" />
          <rect x="836" y="268" width="8" height="6" rx="2" fill="#334155" />
        </g>

        <!-- ==================== 21. BLENDER ==================== -->
        <g ${itemAttrs("blender")}>
          <!-- Lid -->
          <rect x="854" y="206" width="32" height="8" rx="3" fill="#1e293b" />
          <!-- Glass pitcher with green smoothie -->
          <path d="M 852 214 L 888 214 L 882 266 L 858 266 Z" fill="#e0f2fe" stroke="#475569" stroke-width="2" />
          <path d="M 855 232 L 885 232 L 881 264 L 859 264 Z" fill="#4ade80" opacity="0.85" />
          <!-- Base -->
          <rect x="852" y="266" width="36" height="28" rx="5" fill="#334155" stroke="#0f172a" stroke-width="2" />
          <circle cx="870" cy="280" r="5" fill="#cbd5e1" />
        </g>

        <!-- ==================== 22. COFFEE MAKER ==================== -->
        <g ${itemAttrs("coffee-maker")}>
          <rect x="898" y="216" width="46" height="78" rx="6" fill="#1e293b" stroke="#0f172a" stroke-width="2" />
          <rect x="904" y="224" width="34" height="14" rx="2" fill="#475569" />
          <circle cx="932" cy="231" r="2.5" fill="#4ade80" />
          <!-- Glass Carafe -->
          <path d="M 906 254 L 932 254 L 936 286 L 902 286 Z" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5" />
          <path d="M 904 268 L 934 268 L 936 286 L 902 286 Z" fill="#451a03" />
        </g>

        <!-- ==================== 23. MUG ==================== -->
        <g ${itemAttrs("mug")}>
          <path d="M 960 256 Q 957 249 962 243" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round" />
          <rect x="952" y="264" width="24" height="30" rx="4" fill="#fb7185" stroke="#be123c" stroke-width="2" />
          <path d="M 976 270 C 986 270 986 286 976 286" fill="none" stroke="#be123c" stroke-width="3" />
        </g>

        <!-- ==================== 24. TRASH CAN ==================== -->
        <g ${itemAttrs("trash-can")}>
          <!-- Lid -->
          <path d="M 918 370 Q 948 354 978 370 Z" fill="#64748b" stroke="#334155" stroke-width="2" />
          <rect x="942" y="356" width="12" height="5" rx="2" fill="#334155" />
          <!-- Bin body -->
          <path d="M 922 372 L 974 372 L 968 455 L 928 455 Z" fill="#94a3b8" stroke="#334155" stroke-width="2" />
          <line x1="938" y1="386" x2="940" y2="442" stroke="#64748b" stroke-width="2" />
          <line x1="958" y1="386" x2="956" y2="442" stroke="#64748b" stroke-width="2" />
          <!-- Pedal -->
          <rect x="940" y="449" width="16" height="6" rx="2" fill="#1e293b" />
        </g>
      </svg>
    `;
  }

  /* ==========================================================================
     Inspector Card & Quiz Banner
     ========================================================================== */

  function renderInspector() {
    const isEs = lang() === "es";

    if (mode === "quiz") {
      if (!quizTarget) {
        return `
          <div class="kitchen-inspector-empty">
            <span class="kitchen-inspector-emoji" aria-hidden="true">🎉</span>
            <h3>${isEs ? "¡Cocina completada!" : "Kitchen Completed!"}</h3>
            <p>${
              isEs
                ? `Encontraste todos los objetos con una puntuación de <strong>${quizScore} / ${KITCHEN_ITEMS.length}</strong>.`
                : `You found all objects with a score of <strong>${quizScore} / ${KITCHEN_ITEMS.length}</strong>.`
            }</p>
            <button type="button" id="kitchen-restart-quiz-btn" class="btn btn-dark">
              ${isEs ? "🔄 Jugar de nuevo" : "🔄 Play Again"}
            </button>
          </div>
        `;
      }

      return `
        <div class="kitchen-quiz-panel">
          <div class="kitchen-quiz-header">
            <span class="badge badge-warm">${isEs ? "🎯 Reto: Encuéntralo" : "🎯 Find-It Challenge"}</span>
            <span class="kitchen-quiz-score">
              ${isEs ? "Aciertos:" : "Score:"} <strong>${quizScore}</strong> ·
              ${isEs ? "Racha:" : "Streak:"} <strong>${quizStreak}🔥</strong>
            </span>
          </div>

          <p class="kitchen-quiz-prompt-label">${isEs ? "Haz clic en el objeto de la cocina:" : "Click this object in the kitchen:"}</p>
          <div class="kitchen-quiz-target-row">
            <h3 class="kitchen-quiz-target-word">${quizTarget.word}</h3>
            <button
              type="button"
              class="flashcard-audio-btn"
              data-kitchen-speak="${quizTarget.word}"
              aria-label="${isEs ? "Escuchar palabra" : "Listen to word"}: ${quizTarget.word}"
            >
              <span aria-hidden="true">🔊</span>
            </button>
          </div>
          <p class="kitchen-ipa">${quizTarget.ipa}</p>

          ${
            quizFeedback
              ? `<div class="kitchen-feedback is-${quizFeedback.type}" role="status">${quizFeedback.text}</div>`
              : `<p class="kitchen-quiz-hint">${
                  isEs
                    ? `Restantes: ${quizQueue.length + 1} objetos`
                    : `Remaining: ${quizQueue.length + 1} objects`
                }</p>`
          }

          <div class="kitchen-quiz-actions">
            <button type="button" id="kitchen-skip-btn" class="btn btn-light" style="padding: 0.45rem 0.9rem; font-size: 0.85rem;">
              ${isEs ? "Saltar palabra →" : "Skip word →"}
            </button>
          </div>
        </div>
      `;
    }

    // Explore mode
    const item = selectedId ? ITEM_MAP.get(selectedId) : null;
    if (!item) {
      return `
        <div class="kitchen-inspector-empty">
          <span class="kitchen-inspector-emoji" aria-hidden="true">👆</span>
          <h3>${isEs ? "Explora la cocina" : "Explore the Kitchen"}</h3>
          <p>${
            isEs
              ? "Haz clic en cualquier objeto de la ilustración —como el refrigerador, la sartén, el fregadero o la licuadora— para ver su nombre en inglés, pronunciación y ejemplo."
              : "Click any object in the kitchen scene — such as the refrigerator, frying pan, sink, or blender — to see its English word, pronunciation, and example sentence."
          }</p>
        </div>
      `;
    }

    return `
      <div class="kitchen-word-card">
        <div class="kitchen-word-card-top">
          <span class="kitchen-word-icon" aria-hidden="true">${item.icon}</span>
          <div class="kitchen-word-titles">
            <div class="kitchen-word-row">
              <h3 class="kitchen-word-en">${item.word}</h3>
              ${item.alt ? `<span class="kitchen-word-alt">/ ${item.alt}</span>` : ""}
            </div>
            <p class="kitchen-ipa">${item.ipa}</p>
            <p class="kitchen-word-es">${item.es}</p>
          </div>
          <button
            type="button"
            class="flashcard-audio-btn kitchen-speak-lg"
            data-kitchen-speak="${item.word}"
            aria-label="${isEs ? "Escuchar pronunciación" : "Listen to pronunciation"}: ${item.word}"
            title="${isEs ? "Escuchar pronunciación" : "Listen"}"
          >
            <span aria-hidden="true">🔊</span>
          </button>
        </div>

        <div class="kitchen-word-meta">
          <span class="badge badge-teal">${t(item.category)}</span>
          <span class="badge badge-neutral">✓ ${isEs ? "Descubierto" : "Discovered"}</span>
        </div>

        <div class="kitchen-word-example">
          <div class="kitchen-example-label">
            <span aria-hidden="true">💬</span>
            <strong>${isEs ? "Ejemplo en contexto" : "Example in Context"}</strong>
            <button
              type="button"
              class="kitchen-example-speak-btn"
              data-kitchen-speak="${item.example.en.replace(/"/g, "&quot;")}"
              title="${isEs ? "Escuchar oración" : "Listen to sentence"}"
            >
              🔊 ${isEs ? "Escuchar frase" : "Listen"}
            </button>
          </div>
          <p class="kitchen-example-en">“${item.example.en}”</p>
          ${isEs ? `<p class="kitchen-example-es">${item.example.es}</p>` : ""}
        </div>
      </div>
    `;
  }

  function renderChips() {
    const isEs = lang() === "es";
    return KITCHEN_ITEMS.map((item) => {
      const isDiscovered = discoveredIds.has(item.id);
      const isSelected = selectedId === item.id;
      return `
        <button
          type="button"
          class="kitchen-chip ${isDiscovered ? "is-discovered" : ""} ${isSelected ? "is-selected" : ""}"
          data-kitchen-chip="${item.id}"
          ${mode === "quiz" ? "disabled" : ""}
          title="${isEs ? item.es : item.word}"
        >
          <span aria-hidden="true">${item.icon}</span>
          <span>${mode === "quiz" && !isDiscovered ? "???" : item.word}</span>
        </button>
      `;
    }).join("");
  }

  function render() {
    const root = document.getElementById("kitchen-interactive-root");
    if (!root) return;

    const isEs = lang() === "es";
    const pct = Math.round((discoveredIds.size / KITCHEN_ITEMS.length) * 100);

    const badgeEl = document.getElementById("kitchen-total-badge");
    if (badgeEl) badgeEl.textContent = KITCHEN_ITEMS.length;

    root.innerHTML = `
      <!-- Kitchen Toolbar -->
      <div class="kitchen-toolbar">
        <div class="kitchen-mode-switch" role="group" aria-label="${isEs ? "Modo de práctica" : "Practice mode"}">
          <button
            type="button"
            id="kitchen-mode-explore"
            class="kitchen-mode-btn ${mode === "explore" ? "active" : ""}"
          >
            <span aria-hidden="true">🔍</span>
            <span>${isEs ? "Modo Explorar" : "Explore Mode"}</span>
          </button>
          <button
            type="button"
            id="kitchen-mode-quiz"
            class="kitchen-mode-btn ${mode === "quiz" ? "active" : ""}"
          >
            <span aria-hidden="true">🎯</span>
            <span>${isEs ? "Reto: Encuéntralo" : "Find-It Challenge"}</span>
          </button>
        </div>

        <div class="kitchen-progress-wrap">
          <span class="kitchen-progress-label">
            <strong>${isEs ? "Descubiertos:" : "Discovered:"}</strong>
            <span class="badge badge-teal">${discoveredIds.size} / ${KITCHEN_ITEMS.length}</span>
          </span>
          <div class="kitchen-progress-bar" aria-hidden="true">
            <div class="kitchen-progress-fill" style="width: ${pct}%;"></div>
          </div>
        </div>

        <div class="kitchen-toolbar-actions">
          <button
            type="button"
            id="kitchen-autospeak-btn"
            class="btn btn-light"
            aria-pressed="${autoSpeak ? "true" : "false"}"
            style="padding: 0.5rem 0.85rem; font-size: 0.84rem;"
          >
            <span aria-hidden="true">${autoSpeak ? "🔊" : "🔇"}</span>
            <span>${isEs ? (autoSpeak ? "Audio automático" : "Audio apagado") : autoSpeak ? "Auto-pronounce" : "Audio off"}</span>
          </button>
        </div>
      </div>

      <!-- Main Interactive Stage + Word Inspector -->
      <div class="kitchen-workspace">
        <div class="kitchen-stage-card">
          <div class="kitchen-stage-hint">
            <span aria-hidden="true">${mode === "quiz" ? "🎯" : "✨"}</span>
            <span>${
              mode === "quiz"
                ? isEs
                  ? "Haz clic en el objeto correcto dentro de la escena."
                  : "Click the matching object inside the kitchen scene."
                : isEs
                  ? "Haz clic en cualquier objeto de la cocina para aprender su palabra en inglés."
                  : "Click any object in the kitchen to learn its English word."
            }</span>
          </div>
          <div class="kitchen-svg-wrap">
            ${buildKitchenSvg()}
          </div>
        </div>

        <aside class="kitchen-inspector-card" aria-live="polite">
          ${renderInspector()}
        </aside>
      </div>

      <!-- Quick Word Checklist Chips -->
      <div class="kitchen-chips-section">
        <div class="kitchen-chips-header">
          <h4>${isEs ? "Lista de objetos en la cocina (24)" : "Kitchen Objects Checklist (24)"}</h4>
          <span class="kitchen-chips-sub">${
            mode === "quiz"
              ? isEs
                ? "Desactivado durante el reto"
                : "Hidden during Find-It Challenge"
              : isEs
                ? "Haz clic en una palabra para resaltarla en la escena"
                : "Click a word to highlight it in the scene"
          }</span>
        </div>
        <div class="kitchen-chips-grid">
          ${renderChips()}
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     Interaction Logic
     ========================================================================== */

  function startQuiz() {
    mode = "quiz";
    selectedId = null;
    quizScore = 0;
    quizStreak = 0;
    quizFeedback = null;
    quizQueue = [...KITCHEN_ITEMS];
    for (let i = quizQueue.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [quizQueue[i], quizQueue[j]] = [quizQueue[j], quizQueue[i]];
    }
    quizTarget = quizQueue.pop() || null;
    render();
    if (autoSpeak && quizTarget) speak(quizTarget.word);
  }

  function handleSelectObject(id) {
    const item = ITEM_MAP.get(id);
    if (!item) return;

    if (mode === "explore") {
      selectedId = id;
      discoveredIds.add(id);
      render();
      if (autoSpeak) speak(item.word);
      return;
    }

    // Quiz mode
    if (!quizTarget) return;
    const isEs = lang() === "es";

    if (id === quizTarget.id) {
      selectedId = id;
      discoveredIds.add(id);
      quizScore += 1;
      quizStreak += 1;
      quizFeedback = {
        type: "correct",
        text: isEs
          ? `✅ ¡Correcto! "${item.word}" (${item.es}).`
          : `✅ Correct! That's the ${item.word}.`,
      };
      render();
      if (autoSpeak) speak(item.word);

      window.setTimeout(() => {
        if (mode !== "quiz") return;
        selectedId = null;
        quizTarget = quizQueue.pop() || null;
        quizFeedback = null;
        render();
        if (autoSpeak && quizTarget) speak(quizTarget.word);
      }, 950);
    } else {
      quizStreak = 0;
      quizFeedback = {
        type: "wrong",
        text: isEs
          ? `❌ Ese objeto es "${item.word}" (${item.es}). ¡Intenta de nuevo!`
          : `❌ That's the "${item.word}". Try again!`,
      };
      render();
    }
  }

  function setupEvents() {
    const root = document.getElementById("kitchen-interactive-root");
    if (!root) return;

    root.addEventListener("click", (event) => {
      const speakBtn = event.target.closest("[data-kitchen-speak]");
      if (speakBtn) {
        event.stopPropagation();
        const phrase = speakBtn.getAttribute("data-kitchen-speak");
        if (phrase) speak(phrase);
        return;
      }

      if (event.target.closest("#kitchen-mode-explore")) {
        mode = "explore";
        quizFeedback = null;
        render();
        return;
      }

      if (event.target.closest("#kitchen-mode-quiz")) {
        startQuiz();
        return;
      }

      if (event.target.closest("#kitchen-restart-quiz-btn")) {
        startQuiz();
        return;
      }

      if (event.target.closest("#kitchen-skip-btn")) {
        if (quizTarget) {
          quizQueue.unshift(quizTarget);
          quizTarget = quizQueue.pop() || null;
          quizStreak = 0;
          quizFeedback = null;
          render();
          if (autoSpeak && quizTarget) speak(quizTarget.word);
        }
        return;
      }

      if (event.target.closest("#kitchen-autospeak-btn")) {
        autoSpeak = !autoSpeak;
        render();
        return;
      }

      const chip = event.target.closest("[data-kitchen-chip]");
      if (chip && !chip.disabled) {
        const id = chip.getAttribute("data-kitchen-chip");
        if (id) handleSelectObject(id);
        return;
      }

      const hotspot = event.target.closest("[data-kitchen-id]");
      if (hotspot) {
        const id = hotspot.getAttribute("data-kitchen-id");
        if (id) handleSelectObject(id);
      }
    });

    root.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        const hotspot = event.target.closest("[data-kitchen-id]");
        if (hotspot) {
          event.preventDefault();
          const id = hotspot.getAttribute("data-kitchen-id");
          if (id) handleSelectObject(id);
        }
      }
    });

    // React to bilingual language switch on <html lang="...">
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === "attributes" && mutation.attributeName === "lang") {
          render();
        }
      }
    });
    observer.observe(document.documentElement, { attributes: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      render();
      setupEvents();
    });
  } else {
    render();
    setupEvents();
  }
})();
