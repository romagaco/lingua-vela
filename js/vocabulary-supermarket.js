/**
 * LinguaVela — Interactive Vocabulary Scene: Supermarket / Grocery Store (24 Items)
 * Category under Lessons -> Vocabulary -> Supermarket
 * Bright, lively grocery store with produce, bakery, dairy, shelves, and checkout lane.
 */

(() => {
  "use strict";

  const ITEMS = [
    {
      id: "shopping-cart",
      word: "Shopping Cart",
      alt: "Trolley (UK)",
      aliases: ["cart", "trolley"],
      es: "Carrito de Compras",
      ipa: "/ˈʃɒp.ɪŋ kɑːrt/",
      icon: "🛒",
      category: { en: "Shopping Gear", es: "Equipo de Compras" },
      example: {
        en: "Grab a shopping cart by the entrance before we start picking up groceries.",
        es: "Toma un carrito de compras en la entrada antes de empezar a elegir víveres.",
      },
    },
    {
      id: "shopping-basket",
      word: "Shopping Basket",
      alt: "Hand Basket",
      aliases: ["basket"],
      es: "Canasta de Compras",
      ipa: "/ˈʃɒp.ɪŋ ˈbæs.kɪt/",
      icon: "🧺",
      category: { en: "Shopping Gear", es: "Equipo de Compras" },
      example: {
        en: "I only need milk and bread, so a small shopping basket is enough.",
        es: "Solo necesito leche y pan, así que una canasta pequeña es suficiente.",
      },
    },
    {
      id: "aisle-sign",
      word: "Aisle Sign",
      aliases: ["aisle", "sign"],
      es: "Letrero de Pasillo",
      ipa: "/aɪl saɪn/",
      icon: "🪧",
      category: { en: "Store Layout", es: "Distribución" },
      example: {
        en: "Look up at the aisle sign to find where the pasta and sauces are located.",
        es: "Mira el letrero del pasillo para encontrar dónde están la pasta y las salsas.",
      },
    },
    {
      id: "produce-scale",
      word: "Produce Scale",
      alt: "Weighing Scale",
      aliases: ["scale"],
      es: "Báscula de Frutas y Verduras",
      ipa: "/ˈproʊ.duːs skeɪl/",
      icon: "⚖️",
      category: { en: "Produce Section", es: "Frutas y Verduras" },
      example: {
        en: "Put the bag of apples on the produce scale to check how much they weigh.",
        es: "Pon la bolsa de manzanas en la báscula para revisar cuánto pesan.",
      },
    },
    {
      id: "apples",
      word: "Apples",
      aliases: ["apple"],
      es: "Manzanas",
      ipa: "/ˈæp.əlz/",
      icon: "🍎",
      category: { en: "Produce Section", es: "Frutas y Verduras" },
      example: {
        en: "These crisp red apples are on sale for two dollars a pound.",
        es: "Estas manzanas rojas crujientes están en oferta a dos dólares la libra.",
      },
    },
    {
      id: "bananas",
      word: "Bananas",
      aliases: ["banana"],
      es: "Plátanos / Bananas",
      ipa: "/bəˈnæn.əz/",
      icon: "🍌",
      category: { en: "Produce Section", es: "Frutas y Verduras" },
      example: {
        en: "Let's buy a bunch of slightly green bananas so they last all week.",
        es: "Compremos un racimo de plátanos un poco verdes para que duren toda la semana.",
      },
    },
    {
      id: "carrots",
      word: "Carrots",
      aliases: ["carrot", "vegetables"],
      es: "Zanahorias",
      ipa: "/ˈkær.əts/",
      icon: "🥕",
      category: { en: "Produce Section", es: "Frutas y Verduras" },
      example: {
        en: "Fresh orange carrots add natural sweetness to soups and stews.",
        es: "Las zanahorias frescas aportan dulzura natural a sopas y guisos.",
      },
    },
    {
      id: "broccoli",
      word: "Broccoli",
      es: "Brócoli",
      ipa: "/ˈbrɒk.əl.i/",
      icon: "🥦",
      category: { en: "Produce Section", es: "Frutas y Verduras" },
      example: {
        en: "Steamed broccoli with a squeeze of lemon makes a quick, healthy side dish.",
        es: "El brócoli al vapor con un poco de limón es una guarnición rápida y saludable.",
      },
    },
    {
      id: "bread",
      word: "Loaf of Bread",
      alt: "Bakery Bread",
      aliases: ["bread", "baguette", "loaf"],
      es: "Pan / Hogaza de Pan",
      ipa: "/loʊf əv bred/",
      icon: "🥖",
      category: { en: "Bakery", es: "Panadería" },
      example: {
        en: "The warm loaf of bread from the bakery smells amazing.",
        es: "La hogaza de pan recién horneado de la panadería huele increíble.",
      },
    },
    {
      id: "cereal-box",
      word: "Cereal Box",
      aliases: ["cereal"],
      es: "Caja de Cereal",
      ipa: "/ˈsɪr.i.əl bɒks/",
      icon: "🥣",
      category: { en: "Dry Goods", es: "Abarrotes" },
      example: {
        en: "Check the nutrition label on the side of the cereal box for added sugar.",
        es: "Revisa la etiqueta nutricional al costado de la caja de cereal.",
      },
    },
    {
      id: "canned-goods",
      word: "Canned Goods",
      alt: "Tin Cans",
      aliases: ["cans", "canned food", "soup cans"],
      es: "Enlatados / Conservas",
      ipa: "/kænd ɡʊdz/",
      icon: "🥫",
      category: { en: "Dry Goods", es: "Abarrotes" },
      example: {
        en: "We keep extra canned goods like beans and tomatoes in the pantry.",
        es: "Guardamos enlatados extra como frijoles y tomates en la alacena.",
      },
    },
    {
      id: "milk-carton",
      word: "Milk Carton",
      aliases: ["milk"],
      es: "Cartón de Leche",
      ipa: "/mɪlk ˈkɑːr.tən/",
      icon: "🥛",
      category: { en: "Dairy & Refrigerated", es: "Lácteos y Refrigerados" },
      example: {
        en: "Always check the expiration date printed on top of the milk carton.",
        es: "Revisa siempre la fecha de caducidad impresa arriba del cartón de leche.",
      },
    },
    {
      id: "cheese",
      word: "Cheese",
      aliases: ["cheddar", "cheese wedge"],
      es: "Queso",
      ipa: "/tʃiːz/",
      icon: "🧀",
      category: { en: "Dairy & Refrigerated", es: "Lácteos y Refrigerados" },
      example: {
        en: "She picked up a wedge of aged cheddar cheese from the dairy section.",
        es: "Ella tomó una cuña de queso cheddar añejo de la sección de lácteos.",
      },
    },
    {
      id: "eggs",
      word: "Egg Carton",
      alt: "Dozen Eggs",
      aliases: ["eggs", "egg"],
      es: "Cartón de Huevos",
      ipa: "/eɡ ˈkɑːr.tən/",
      icon: "🥚",
      category: { en: "Dairy & Refrigerated", es: "Lácteos y Refrigerados" },
      example: {
        en: "Open the egg carton briefly to make sure none of the shells are cracked.",
        es: "Abre brevemente el cartón de huevos para asegurarte de que ninguno esté roto.",
      },
    },
    {
      id: "freezer",
      word: "Frozen Foods",
      alt: "Freezer Case",
      aliases: ["freezer", "frozen section", "ice cream"],
      es: "Congelados / Congelador",
      ipa: "/ˈfroʊ.zən fuːdz/",
      icon: "🧊",
      category: { en: "Frozen Section", es: "Congelados" },
      example: {
        en: "Pick up frozen foods last so they don't melt before you get home.",
        es: "Toma los congelados al final para que no se derritan antes de llegar a casa.",
      },
    },
    {
      id: "price-tag",
      word: "Price Tag",
      alt: "Discount Sticker",
      aliases: ["price", "sale tag"],
      es: "Etiqueta de Precio",
      ipa: "/praɪs tæɡ/",
      icon: "🏷️",
      category: { en: "Checkout", es: "Caja y Pago" },
      example: {
        en: "The bright yellow price tag shows that this item is twenty percent off.",
        es: "La etiqueta amarilla brillante indica que este artículo tiene 20% de descuento.",
      },
    },
    {
      id: "conveyor-belt",
      word: "Conveyor Belt",
      aliases: ["checkout belt", "belt"],
      es: "Banda Transportadora",
      ipa: "/kənˈveɪ.ər belt/",
      icon: "➡️",
      category: { en: "Checkout", es: "Caja y Pago" },
      example: {
        en: "Place your groceries on the conveyor belt and use a divider bar.",
        es: "Coloca tus compras en la banda transportadora y pon una barra divisora.",
      },
    },
    {
      id: "barcode-scanner",
      word: "Barcode Scanner",
      aliases: ["scanner"],
      es: "Escáner de Código de Barras",
      ipa: "/ˈbɑːr.koʊd ˈskæn.ər/",
      icon: "🔦",
      category: { en: "Checkout", es: "Caja y Pago" },
      example: {
        en: "The barcode scanner beeps each time an item is scanned at checkout.",
        es: "El escáner de código de barras pita cada vez que pasa un producto en caja.",
      },
    },
    {
      id: "cash-register",
      word: "Cash Register",
      alt: "POS Terminal",
      aliases: ["register", "checkout screen"],
      es: "Caja Registradora",
      ipa: "/kæʃ ˈredʒ.ɪ.stər/",
      icon: "🖥️",
      category: { en: "Checkout", es: "Caja y Pago" },
      example: {
        en: "The total amount appears clearly on the cash register screen.",
        es: "El monto total aparece claramente en la pantalla de la caja registradora.",
      },
    },
    {
      id: "card-reader",
      word: "Card Reader",
      alt: "Payment Terminal",
      aliases: ["credit card machine", "terminal"],
      es: "Terminal de Tarjeta",
      ipa: "/kɑːrd ˈriː.dər/",
      icon: "💳",
      category: { en: "Checkout", es: "Caja y Pago" },
      example: {
        en: "You can tap your card or phone directly on the card reader to pay.",
        es: "Puedes acercar tu tarjeta o teléfono directamente a la terminal para pagar.",
      },
    },
    {
      id: "receipt",
      word: "Receipt",
      aliases: ["paper receipt", "bill"],
      es: "Recibo / Ticket de Compra",
      ipa: "/rɪˈsiːt/",
      icon: "🧾",
      category: { en: "Checkout", es: "Caja y Pago" },
      example: {
        en: "Keep your receipt in case you need to return or exchange an item.",
        es: "Guarda tu recibo en caso de que necesites devolver o cambiar un producto.",
      },
    },
    {
      id: "reusable-bag",
      word: "Reusable Bag",
      alt: "Shopping Bag",
      aliases: ["grocery bag", "tote bag", "bag"],
      es: "Bolsa Reutilizable / de Mandado",
      ipa: "/ˌriːˈjuː.zə.bəl bæɡ/",
      icon: "🛍️",
      category: { en: "Shopping Gear", es: "Equipo de Compras" },
      example: {
        en: "Bringing your own reusable bag helps reduce plastic waste.",
        es: "Traer tu propia bolsa reutilizable ayuda a reducir los residuos plásticos.",
      },
    },
    {
      id: "juice-bottle",
      word: "Orange Juice",
      alt: "Juice Bottle",
      aliases: ["juice", "drinks"],
      es: "Jugo de Naranja",
      ipa: "/ˈɒr.ɪndʒ dʒuːs/",
      icon: "🧃",
      category: { en: "Dairy & Refrigerated", es: "Lácteos y Refrigerados" },
      example: {
        en: "Do you prefer orange juice with pulp or without pulp?",
        es: "¿Prefieres el jugo de naranja con pulpa o sin pulpa?",
      },
    },
    {
      id: "water-bottles",
      word: "Bottled Water",
      aliases: ["water", "water bottle"],
      es: "Agua Embotellada",
      ipa: "/ˈbɒt.əld ˈwɔː.tər/",
      icon: "💧",
      category: { en: "Dry Goods", es: "Abarrotes" },
      example: {
        en: "We bought a six-pack of bottled water for our weekend hike.",
        es: "Compramos un paquete de agua embotellada para nuestra caminata del fin de semana.",
      },
    },
  ];

  function buildSvg(itemAttrs, isEs) {
    return `
      <svg class="kitchen-svg" viewBox="0 0 1000 560" xmlns="http://www.w3.org/2000/svg" role="img"
        aria-label="${isEs ? "Supermercado interactivo con 24 elementos" : "Interactive supermarket scene with 24 items"}">
        <defs>
          <linearGradient id="sup-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f8fafc" />
            <stop offset="100%" stop-color="#e2e8f0" />
          </linearGradient>
          <linearGradient id="sup-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f1f5f9" />
            <stop offset="100%" stop-color="#cbd5e1" />
          </linearGradient>
        </defs>

        <!-- Supermarket Wall & Tiled Floor -->
        <rect x="0" y="0" width="1000" height="350" fill="url(#sup-wall)" />
        <rect x="0" y="350" width="1000" height="210" fill="url(#sup-floor)" />
        <line x1="0" y1="350" x2="1000" y2="350" stroke="#94a3b8" stroke-width="3" />

        <!-- Ceiling Lights -->
        <rect x="120" y="14" width="160" height="12" rx="6" fill="#fef08a" stroke="#eab308" stroke-width="1.5" />
        <rect x="420" y="14" width="160" height="12" rx="6" fill="#fef08a" stroke="#eab308" stroke-width="1.5" />
        <rect x="720" y="14" width="160" height="12" rx="6" fill="#fef08a" stroke="#eab308" stroke-width="1.5" />

        <!-- 3. AISLE SIGN (Hanging Overhead) -->
        <g ${itemAttrs("aisle-sign")}>
          <line x1="362" y1="0" x2="362" y2="42" stroke="#64748b" stroke-width="3" />
          <line x1="468" y1="0" x2="468" y2="42" stroke="#64748b" stroke-width="3" />
          <rect x="336" y="38" width="158" height="44" rx="8" fill="#0f766e" stroke="#115e59" stroke-width="2.5" />
          <text x="415" y="66" text-anchor="middle" fill="#ffffff" font-family="Outfit, sans-serif" font-weight="700" font-size="16">01 · 02 · 03</text>
        </g>

        <!-- ==================== LEFT: PRODUCE STAND ==================== -->
        <rect x="28" y="198" width="246" height="152" rx="8" fill="#92400e" stroke="#451a03" stroke-width="2.5" />
        <rect x="38" y="208" width="226" height="60" rx="4" fill="#b45309" />
        <rect x="38" y="278" width="226" height="60" rx="4" fill="#b45309" />

        <!-- 4. PRODUCE SCALE (Hanging above Produce) -->
        <g ${itemAttrs("produce-scale")}>
          <line x1="150" y1="88" x2="150" y2="112" stroke="#64748b" stroke-width="4" />
          <circle cx="150" cy="128" r="22" fill="#ffffff" stroke="#334155" stroke-width="3" />
          <line x1="150" y1="128" x2="162" y2="118" stroke="#ef4444" stroke-width="3" stroke-linecap="round" />
          <line x1="136" y1="146" x2="124" y2="178" stroke="#94a3b8" stroke-width="2.5" />
          <line x1="164" y1="146" x2="176" y2="178" stroke="#94a3b8" stroke-width="2.5" />
          <path d="M 116 178 L 184 178 Q 178 192 150 192 Q 122 192 116 178 Z" fill="#cbd5e1" stroke="#475569" stroke-width="2" />
        </g>

        <!-- 5. APPLES -->
        <g ${itemAttrs("apples")}>
          <circle cx="66" cy="244" r="15" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
          <circle cx="94" cy="244" r="15" fill="#dc2626" stroke="#991b1b" stroke-width="2" />
          <circle cx="80" cy="226" r="15" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
          <path d="M 80 211 Q 86 202 94 206" fill="none" stroke="#16a34a" stroke-width="3" stroke-linecap="round" />
        </g>

        <!-- 6. BANANAS -->
        <g ${itemAttrs("bananas")}>
          <path d="M 164 252 Q 198 264 236 226 Q 214 238 176 234 Z" fill="#facc15" stroke="#a16207" stroke-width="2" />
          <path d="M 176 258 Q 212 268 248 232 Q 226 244 188 242 Z" fill="#fde047" stroke="#a16207" stroke-width="2" />
          <rect x="160" y="218" width="92" height="44" fill="transparent" />
        </g>

        <!-- 7. CARROTS -->
        <g ${itemAttrs("carrots")}>
          <polygon points="54,328 110,308 114,320" fill="#f97316" stroke="#c2410c" stroke-width="2" />
          <polygon points="62,334 122,318 124,330" fill="#fb923c" stroke="#c2410c" stroke-width="2" />
          <path d="M 114 314 L 130 306 M 114 314 L 132 316" stroke="#16a34a" stroke-width="3" stroke-linecap="round" />
        </g>

        <!-- 8. BROCCOLI -->
        <g ${itemAttrs("broccoli")}>
          <rect x="196" y="314" width="16" height="22" rx="4" fill="#86efac" stroke="#15803d" stroke-width="2" />
          <circle cx="192" cy="306" r="13" fill="#16a34a" stroke="#14532d" stroke-width="2" />
          <circle cx="206" cy="298" r="14" fill="#22c55e" stroke="#14532d" stroke-width="2" />
          <circle cx="218" cy="308" r="13" fill="#16a34a" stroke="#14532d" stroke-width="2" />
        </g>

        <!-- ==================== CENTER: GROCERY SHELVING ==================== -->
        <rect x="294" y="108" width="260" height="242" rx="8" fill="#cbd5e1" stroke="#475569" stroke-width="2.5" />
        <rect x="302" y="176" width="244" height="10" fill="#64748b" />
        <rect x="302" y="256" width="244" height="10" fill="#64748b" />
        <rect x="302" y="336" width="244" height="12" fill="#475569" />

        <!-- 9. BREAD (Top Shelf Left) -->
        <g ${itemAttrs("bread")}>
          <ellipse cx="364" cy="156" rx="46" ry="20" fill="#d97706" stroke="#78350f" stroke-width="2.5" />
          <path d="M 336 148 L 348 164 M 356 144 L 368 164 M 378 148 L 388 162" stroke="#fef3c7" stroke-width="3" stroke-linecap="round" />
        </g>

        <!-- 10. CEREAL BOX (Top Shelf Right) -->
        <g ${itemAttrs("cereal-box")}>
          <rect x="442" y="116" width="46" height="60" rx="4" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
          <circle cx="465" cy="146" r="13" fill="#fde047" />
          <rect x="494" y="120" width="44" height="56" rx="4" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2" />
          <circle cx="516" cy="148" r="12" fill="#fbbf24" />
        </g>

        <!-- 11. CANNED GOODS (Middle Shelf Left) -->
        <g ${itemAttrs("canned-goods")}>
          <rect x="314" y="210" width="32" height="46" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="2" />
          <rect x="314" y="220" width="32" height="24" fill="#dc2626" />
          <rect x="352" y="210" width="32" height="46" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="2" />
          <rect x="352" y="220" width="32" height="24" fill="#16a34a" />
          <rect x="390" y="210" width="32" height="46" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="2" />
          <rect x="390" y="220" width="32" height="24" fill="#f59e0b" />
        </g>

        <!-- 16. PRICE TAG (Bright Yellow Promo Tag on Shelf Edge) -->
        <g ${itemAttrs("price-tag")}>
          <rect x="436" y="246" width="62" height="32" rx="5" fill="#fde047" stroke="#b45309" stroke-width="2.5" />
          <text x="467" y="267" text-anchor="middle" fill="#b91c1c" font-family="JetBrains Mono, monospace" font-weight="700" font-size="14">$2.99</text>
        </g>

        <!-- 24. BOTTLED WATER (Bottom Shelf) -->
        <g ${itemAttrs("water-bottles")}>
          <rect x="320" y="282" width="22" height="54" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2" />
          <rect x="326" y="274" width="10" height="8" rx="2" fill="#0284c7" />
          <rect x="348" y="282" width="22" height="54" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2" />
          <rect x="354" y="274" width="10" height="8" rx="2" fill="#0284c7" />
          <rect x="376" y="282" width="22" height="54" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2" />
          <rect x="382" y="274" width="10" height="8" rx="2" fill="#0284c7" />
        </g>

        <!-- ==================== RIGHT: DAIRY FRIDGE & FREEZER ==================== -->
        <rect x="576" y="96" width="224" height="254" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="3" />
        <line x1="576" y1="184" x2="800" y2="184" stroke="#38bdf8" stroke-width="4" />
        <line x1="576" y1="268" x2="800" y2="268" stroke="#38bdf8" stroke-width="4" />

        <!-- 12. MILK CARTON -->
        <g ${itemAttrs("milk-carton")}>
          <polygon points="596,130 616,112 636,130 636,182 596,182" fill="#ffffff" stroke="#0369a1" stroke-width="2.5" />
          <rect x="598" y="142" width="36" height="20" fill="#38bdf8" />
        </g>

        <!-- 23. ORANGE JUICE -->
        <g ${itemAttrs("juice-bottle")}>
          <rect x="654" y="122" width="34" height="60" rx="8" fill="#fb923c" stroke="#c2410c" stroke-width="2.5" />
          <rect x="662" y="112" width="18" height="10" rx="3" fill="#ffffff" stroke="#c2410c" stroke-width="2" />
          <circle cx="671" cy="152" r="9" fill="#fde047" />
        </g>

        <!-- 13. CHEESE -->
        <g ${itemAttrs("cheese")}>
          <polygon points="600,264 680,264 672,216 610,236" fill="#facc15" stroke="#b45309" stroke-width="2.5" />
          <circle cx="632" cy="248" r="6" fill="#eab308" />
          <circle cx="656" cy="242" r="5" fill="#eab308" />
        </g>

        <!-- 14. EGG CARTON -->
        <g ${itemAttrs("eggs")}>
          <rect x="700" y="226" width="84" height="38" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2.5" />
          <circle cx="718" cy="240" r="8" fill="#ffffff" stroke="#d97706" stroke-width="1.5" />
          <circle cx="742" cy="240" r="8" fill="#ffffff" stroke="#d97706" stroke-width="1.5" />
          <circle cx="766" cy="240" r="8" fill="#ffffff" stroke="#d97706" stroke-width="1.5" />
        </g>

        <!-- 15. FROZEN FOODS (Far Right Glass-Door Freezer) -->
        <g ${itemAttrs("freezer")}>
          <rect x="822" y="96" width="148" height="254" rx="10" fill="#bae6fd" stroke="#0369a1" stroke-width="3" />
          <rect x="836" y="114" width="120" height="218" rx="6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2" />
          <!-- Snowflake icon -->
          <path d="M 896 154 V 202 M 872 178 H 920 M 878 160 L 914 196 M 914 160 L 878 196" stroke="#0284c7" stroke-width="4" stroke-linecap="round" />
          <!-- Frozen Boxes -->
          <rect x="848" y="236" width="44" height="34" rx="4" fill="#60a5fa" />
          <rect x="900" y="236" width="44" height="34" rx="4" fill="#f472b6" />
          <rect x="848" y="282" width="96" height="34" rx="4" fill="#34d399" />
          <rect x="828" y="196" width="6" height="44" rx="3" fill="#0369a1" />
        </g>

        <!-- ==================== FOREGROUND: CART, BASKET & CHECKOUT ==================== -->
        <!-- 1. SHOPPING CART (Bottom Left) -->
        <g ${itemAttrs("shopping-cart")}>
          <path d="M 48 398 L 80 398 L 100 486 L 222 486 L 244 416 L 86 416" fill="none" stroke="#475569" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
          <line x1="94" y1="440" x2="236" y2="440" stroke="#64748b" stroke-width="3" />
          <line x1="98" y1="462" x2="228" y2="462" stroke="#64748b" stroke-width="3" />
          <line x1="132" y1="416" x2="132" y2="486" stroke="#64748b" stroke-width="3" />
          <line x1="168" y1="416" x2="168" y2="486" stroke="#64748b" stroke-width="3" />
          <line x1="204" y1="416" x2="204" y2="486" stroke="#64748b" stroke-width="3" />
          <rect x="38" y="392" width="22" height="12" rx="4" fill="#ef4444" />
          <circle cx="114" cy="512" r="15" fill="#1e293b" stroke="#94a3b8" stroke-width="4" />
          <circle cx="208" cy="512" r="15" fill="#1e293b" stroke="#94a3b8" stroke-width="4" />
          <rect x="78" y="410" width="170" height="84" fill="transparent" />
        </g>

        <!-- 2. SHOPPING BASKET (Next to Cart) -->
        <g ${itemAttrs("shopping-basket")}>
          <polygon points="276,454 374,454 362,516 288,516" fill="#0ea5e9" stroke="#0369a1" stroke-width="2.5" />
          <path d="M 294 454 Q 325 416 356 454" fill="none" stroke="#1e293b" stroke-width="6" stroke-linecap="round" />
          <line x1="296" y1="474" x2="354" y2="474" stroke="#bae6fd" stroke-width="3" />
          <line x1="300" y1="494" x2="350" y2="494" stroke="#bae6fd" stroke-width="3" />
        </g>

        <!-- Checkout Counter Base (Decorative) -->
        <rect x="434" y="438" width="430" height="96" rx="10" fill="#334155" stroke="#0f172a" stroke-width="3" />

        <!-- 17. CONVEYOR BELT -->
        <g ${itemAttrs("conveyor-belt")}>
          <rect x="444" y="418" width="196" height="28" rx="6" fill="#1e293b" stroke="#64748b" stroke-width="2.5" />
          <path d="M 468 432 H 616" stroke="#475569" stroke-width="4" stroke-dasharray="14 10" />
        </g>

        <!-- 18. BARCODE SCANNER (Glowing Red Laser Window) -->
        <g ${itemAttrs("barcode-scanner")}>
          <rect x="652" y="416" width="52" height="28" rx="5" fill="#0f172a" stroke="#94a3b8" stroke-width="2" />
          <line x1="660" y1="430" x2="696" y2="430" stroke="#ef4444" stroke-width="4" stroke-linecap="round" />
          <line x1="678" y1="422" x2="678" y2="438" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" />
        </g>

        <!-- 19. CASH REGISTER -->
        <g ${itemAttrs("cash-register")}>
          <rect x="716" y="366" width="76" height="54" rx="6" fill="#1e293b" stroke="#0f172a" stroke-width="2.5" />
          <rect x="724" y="374" width="60" height="36" rx="3" fill="#38bdf8" />
          <rect x="746" y="420" width="16" height="20" fill="#475569" />
        </g>

        <!-- 20. CARD READER -->
        <g ${itemAttrs("card-reader")}>
          <rect x="806" y="388" width="44" height="52" rx="6" fill="#0f172a" stroke="#64748b" stroke-width="2" />
          <rect x="813" y="396" width="30" height="16" rx="2" fill="#22c55e" />
          <rect x="814" y="418" width="28" height="14" rx="2" fill="#475569" />
        </g>

        <!-- 21. RECEIPT (Printing out of Register) -->
        <g ${itemAttrs("receipt")}>
          <polygon points="736,336 774,336 774,370 766,364 758,370 750,364 742,370 736,364" fill="#ffffff" stroke="#94a3b8" stroke-width="2" />
          <line x1="744" y1="346" x2="766" y2="346" stroke="#64748b" stroke-width="2" />
          <line x1="744" y1="354" x2="762" y2="354" stroke="#64748b" stroke-width="2" />
        </g>

        <!-- 22. REUSABLE BAG (At Bagging End Right) -->
        <g ${itemAttrs("reusable-bag")}>
          <rect x="884" y="428" width="84" height="96" rx="10" fill="#10b981" stroke="#065f46" stroke-width="2.5" />
          <path d="M 906 428 Q 926 394 946 428" fill="none" stroke="#065f46" stroke-width="6" stroke-linecap="round" />
          <circle cx="926" cy="476" r="18" fill="#a7f3d0" />
          <path d="M 918 478 Q 926 464 936 474" fill="none" stroke="#047857" stroke-width="3.5" stroke-linecap="round" />
        </g>
      </svg>
    `;
  }

  window.LinguaVelaScene.mount({
    rootId: "supermarket-interactive-root",
    badgeId: "supermarket-total-badge",
    sceneNameEn: "Supermarket",
    sceneNameEs: "Supermercado",
    itemNounEn: "item",
    itemNounPluralEn: "items",
    itemNounEs: "artículo",
    itemNounPluralEs: "artículos",
    inSceneEn: "in the supermarket",
    inSceneEs: "en el supermercado",
    listPlaceholderEn: "e.g. Shopping Cart, Receipt, Milk Carton, Produce Scale...",
    listPlaceholderEs: "Ej. Shopping Cart, Receipt, Milk Carton, Produce Scale...",
    exploreTitleEn: "Explore the Supermarket",
    exploreTitleEs: "Explora el Supermercado",
    explorePromptEn:
      "Click any item in the grocery store — such as the shopping cart, produce scale, dairy section, conveyor belt, barcode scanner, or receipt — to learn essential shopping English.",
    explorePromptEs:
      "Haz clic en cualquier elemento del supermercado —como el carrito, la báscula, los lácteos, la banda transportadora, el escáner o el recibo— para aprender vocabulario de compras.",
    items: ITEMS,
    buildSvg,
  });
})();
