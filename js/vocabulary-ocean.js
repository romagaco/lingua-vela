/**
 * LinguaVela — Vocabulary Module: Ocean & Marine Life Flashcards (30 Cards)
 * Category under Lessons -> Vocabulary -> Ocean & Marine Life
 * Pure Vanilla JavaScript (ES6+).
 * Features:
 *   - 30 marine life & ocean vocabulary flashcards with Fun Fact, Habitat, and Depth/Zone
 *   - Information visible ONLY when clicked on (3D flip interaction)
 *   - Web Speech API audio pronunciation (US English)
 *   - Bilingual support (ES / EN) reacting to <html lang> changes
 *   - Keyboard accessible (Tab + Enter/Space to flip)
 *   - Search / filter, Flip All, Hide All, Shuffle & study counter
 */

(() => {
  "use strict";

  const OCEAN_DATA = [
    {
      id: 1,
      name: "Coral Reef",
      nameEs: "Arrecife de Coral",
      icon: "🪸",
      funFact: {
        en: "Coral reefs cover less than 1% of the ocean floor but shelter 25% of all marine species.",
        es: "Los arrecifes de coral cubren menos del 1% del fondo marino pero albergan el 25% de las especies.",
      },
      habitat: { en: "Tropical shallow seas", es: "Mares tropicales poco profundos" },
      zone: { en: "0 – 50 m (Sunlight zone)", es: "0 – 50 m (Zona fótica)" },
    },
    {
      id: 2,
      name: "Great White Shark",
      nameEs: "Tiburón Blanco",
      icon: "🦈",
      funFact: {
        en: "It can detect a single drop of blood in an Olympic-sized swimming pool and has up to 300 serrated teeth.",
        es: "Puede detectar una sola gota de sangre en una piscina olímpica y tiene hasta 300 dientes serrados.",
      },
      habitat: { en: "Coastal temperate oceans", es: "Océanos templados costeros" },
      zone: { en: "0 – 1,200 m", es: "0 – 1,200 m" },
    },
    {
      id: 3,
      name: "Sea Turtle",
      nameEs: "Tortuga Marina",
      icon: "🐢",
      funFact: {
        en: "Females return to the exact same beach where they were born to lay their eggs decades later.",
        es: "Las hembras regresan exactamente a la misma playa donde nacieron para poner sus huevos décadas después.",
      },
      habitat: { en: "Warm & temperate oceans", es: "Océanos cálidos y templados" },
      zone: { en: "0 – 300 m", es: "0 – 300 m" },
    },
    {
      id: 4,
      name: "Giant Pacific Octopus",
      nameEs: "Pulpo Gigante del Pacífico",
      icon: "🐙",
      funFact: {
        en: "An octopus has three hearts, blue blood, and can change both its skin color and texture in milliseconds.",
        es: "Un pulpo tiene tres corazones, sangre azul y puede cambiar el color y la textura de su piel al instante.",
      },
      habitat: { en: "North Pacific rocky reefs", es: "Arrecifes rocosos del Pacífico Norte" },
      zone: { en: "0 – 1,500 m", es: "0 – 1,500 m" },
    },
    {
      id: 5,
      name: "Moon Jellyfish",
      nameEs: "Medusa Luna",
      icon: "🪼",
      funFact: {
        en: "Jellyfish have no brain, heart, or bones—they are about 95% water and have drifted in the seas for 500 million years.",
        es: "Las medusas no tienen cerebro, corazón ni huesos; son 95% agua y flotan en el mar hace 500 millones de años.",
      },
      habitat: { en: "Worldwide coastal waters", es: "Aguas costeras de todo el mundo" },
      zone: { en: "0 – 200 m", es: "0 – 200 m" },
    },
    {
      id: 6,
      name: "Bottlenose Dolphin",
      nameEs: "Delfín Nariz de Botella",
      icon: "🐬",
      funFact: {
        en: "Dolphins give each other unique signature whistles—essentially names—to call out to friends.",
        es: "Los delfines usan silbidos únicos —básicamente nombres— para llamarse entre amigos.",
      },
      habitat: { en: "Temperate & tropical seas", es: "Mares templados y tropicales" },
      zone: { en: "0 – 300 m", es: "0 – 300 m" },
    },
    {
      id: 7,
      name: "Humpback Whale",
      nameEs: "Ballena Jorobada",
      icon: "🐋",
      funFact: {
        en: "Males sing complex songs lasting up to 20 minutes that can be heard more than 30 km away underwater.",
        es: "Los machos cantan melodías complejas de hasta 20 minutos que se escuchan a más de 30 km bajo el agua.",
      },
      habitat: { en: "All major oceans", es: "Todos los océanos principales" },
      zone: { en: "0 – 200 m", es: "0 – 200 m" },
    },
    {
      id: 8,
      name: "Manta Ray",
      nameEs: "Mantarraya",
      icon: "🐟",
      funFact: {
        en: "With a wingspan up to 7 meters, manta rays have the largest brain-to-body ratio of any fish.",
        es: "Con una envergadura de hasta 7 metros, tienen la mayor proporción de cerebro respecto al cuerpo entre los peces.",
      },
      habitat: { en: "Tropical & subtropical oceans", es: "Océanos tropicales y subtropicales" },
      zone: { en: "0 – 1,000 m", es: "0 – 1,000 m" },
    },
    {
      id: 9,
      name: "Seahorse",
      nameEs: "Caballito de Mar",
      icon: "🐠",
      funFact: {
        en: "Seahorses are one of the only species on Earth where the male carries and gives birth to the babies.",
        es: "Es una de las pocas especies de la Tierra donde el macho gesta y da a luz a las crías.",
      },
      habitat: { en: "Seagrass beds & mangroves", es: "Praderas marinas y manglares" },
      zone: { en: "0 – 30 m", es: "0 – 30 m" },
    },
    {
      id: 10,
      name: "Clownfish",
      nameEs: "Pez Payaso",
      icon: "🐡",
      funFact: {
        en: "A special mucus layer protects clownfish from the stinging tentacles of their sea anemone home.",
        es: "Una capa especial de mucosidad protege al pez payaso de los tentáculos urticantes de su anémona.",
      },
      habitat: { en: "Indo-Pacific coral reefs", es: "Arrecifes del Indo-Pacífico" },
      zone: { en: "1 – 15 m", es: "1 – 15 m" },
    },
    {
      id: 11,
      name: "Orca (Killer Whale)",
      nameEs: "Orca",
      icon: "🐳",
      funFact: {
        en: "Orcas are actually the largest members of the dolphin family and hunt in coordinated family pods.",
        es: "Las orcas son en realidad los miembros más grandes de la familia de los delfines y cazan en manadas.",
      },
      habitat: { en: "Arctic to Antarctic seas", es: "Del Ártico a la Antártida" },
      zone: { en: "0 – 500 m", es: "0 – 500 m" },
    },
    {
      id: 12,
      name: "Narwhal",
      nameEs: "Narval",
      icon: "🦄",
      funFact: {
        en: "Its famous 'unicorn horn' is actually a spiral canine tooth packed with millions of nerve endings.",
        es: "Su famoso 'cuerno de unicornio' es en realidad un diente canino en espiral con millones de terminaciones nerviosas.",
      },
      habitat: { en: "Arctic icy waters", es: "Aguas heladas del Ártico" },
      zone: { en: "0 – 1,500 m", es: "0 – 1,500 m" },
    },
    {
      id: 13,
      name: "Starfish (Sea Star)",
      nameEs: "Estrella de Mar",
      icon: "⭐",
      funFact: {
        en: "If a starfish loses an arm to a predator, it can slowly regenerate the entire limb.",
        es: "Si una estrella de mar pierde un brazo ante un depredador, puede regenerar lentamente la extremidad completa.",
      },
      habitat: { en: "Tide pools & ocean floors", es: "Pozas de marea y fondos marinos" },
      zone: { en: "0 – 6,000 m", es: "0 – 6,000 m" },
    },
    {
      id: 14,
      name: "Giant Squid",
      nameEs: "Calamar Gigante",
      icon: "🦑",
      funFact: {
        en: "It has the largest eyes in the animal kingdom—each the size of a dinner plate—to spot prey in total darkness.",
        es: "Tiene los ojos más grandes del reino animal —del tamaño de un plato— para detectar presas en la oscuridad.",
      },
      habitat: { en: "Deep open ocean", es: "Océano profundo abierto" },
      zone: { en: "300 – 1,000 m (Twilight zone)", es: "300 – 1,000 m (Zona crepuscular)" },
    },
    {
      id: 15,
      name: "Hermit Crab",
      nameEs: "Cangrejo Ermitaño",
      icon: "🦀",
      funFact: {
        en: "Hermit crabs line up by size in 'vacancy chains' to trade shells whenever one outgrows its home.",
        es: "Forman filas ordenadas por tamaño para intercambiar conchas cuando uno crece y necesita una casa más grande.",
      },
      habitat: { en: "Beaches & rocky shores", es: "Playas y costas rocosas" },
      zone: { en: "Intertidal – 100 m", es: "Intermareal – 100 m" },
    },
    {
      id: 16,
      name: "Sea Otter",
      nameEs: "Nutria Marina",
      icon: "🦦",
      funFact: {
        en: "Sea otters hold hands while sleeping on their backs so they don't drift apart in ocean currents.",
        es: "Se toman de las manos mientras duermen boca arriba para no separarse con las corrientes marinas.",
      },
      habitat: { en: "North Pacific kelp forests", es: "Bosques de algas del Pacífico Norte" },
      zone: { en: "0 – 40 m", es: "0 – 40 m" },
    },
    {
      id: 17,
      name: "Kelp Forest",
      nameEs: "Bosque de Algas (Kelp)",
      icon: "🌿",
      funFact: {
        en: "Giant kelp can grow up to 60 centimeters in a single day, forming towering underwater cathedrals.",
        es: "El alga gigante puede crecer hasta 60 centímetros en un solo día, formando catedrales submarinas.",
      },
      habitat: { en: "Cold, nutrient-rich coasts", es: "Costas frías ricas en nutrientes" },
      zone: { en: "2 – 30 m", es: "2 – 30 m" },
    },
    {
      id: 18,
      name: "Tide Pool",
      nameEs: "Poza de Marea",
      icon: "🌊",
      funFact: {
        en: "When the tide goes out, rocky pockets trap seawater and create miniature ecosystems full of crabs and anemones.",
        es: "Cuando baja la marea, las rocas atrapan agua de mar creando ecosistemas en miniatura llenos de vida.",
      },
      habitat: { en: "Rocky coastlines", es: "Litorales rocosos" },
      zone: { en: "Intertidal zone", es: "Zona intermareal" },
    },
    {
      id: 19,
      name: "Bioluminescence",
      nameEs: "Bioluminiscencia",
      icon: "✨",
      funFact: {
        en: "Over 75% of deep-sea creatures produce their own chemical light to attract prey, camouflage, or find mates.",
        es: "Más del 75% de las criaturas abisales producen su propia luz química para cazar, camuflarse o atraer pareja.",
      },
      habitat: { en: "Bays & deep ocean", es: "Bahías y océano profundo" },
      zone: { en: "Surface – 4,000+ m", es: "Superficie – 4,000+ m" },
    },
    {
      id: 20,
      name: "Anglerfish",
      nameEs: "Pez Rape Abisal",
      icon: "🔦",
      funFact: {
        en: "Female deep-sea anglerfish dangle a glowing bacteria-filled lure right in front of their jaws to attract fish.",
        es: "Las hembras hacen brillar un señuelo lleno de bacterias luminosas frente a su boca para atraer presas.",
      },
      habitat: { en: "Pitch-black deep sea", es: "Mar profundo sin luz" },
      zone: { en: "1,000 – 3,000 m (Midnight zone)", es: "1,000 – 3,000 m (Zona batial)" },
    },
    {
      id: 21,
      name: "Beluga Whale",
      nameEs: "Ballena Beluga",
      icon: "🤍",
      funFact: {
        en: "Known as the 'canary of the sea,' belugas can mimic human speech rhythms and turn their flexible necks.",
        es: "Conocida como el 'canario del mar', la beluga tiene un cuello flexible y emite cantos muy variados.",
      },
      habitat: { en: "Arctic & Sub-Arctic seas", es: "Mares árticos y subárticos" },
      zone: { en: "0 – 800 m", es: "0 – 800 m" },
    },
    {
      id: 22,
      name: "Manatee",
      nameEs: "Manatí",
      icon: "🦭",
      funFact: {
        en: "Called 'sea cows,' these gentle herbivores inspired ancient sailors' legends of mermaids.",
        es: "Llamados 'vacas marinas', estos apacibles herbívoros inspiraron las antiguas leyendas de sirenas.",
      },
      habitat: { en: "Warm rivers & coastal bays", es: "Ríos cálidos y bahías costeras" },
      zone: { en: "0 – 10 m", es: "0 – 10 m" },
    },
    {
      id: 23,
      name: "Hammerhead Shark",
      nameEs: "Tiburón Martillo",
      icon: "🔨",
      funFact: {
        en: "Its wide T-shaped head gives it 360-degree vision and extra sensors to detect stingrays hidden under sand.",
        es: "Su cabeza en forma de T le da visión de 360 grados y sensores para detectar rayas escondidas bajo la arena.",
      },
      habitat: { en: "Warm coastal & open seas", es: "Mares cálidos costeros y abiertos" },
      zone: { en: "0 – 300 m", es: "0 – 300 m" },
    },
    {
      id: 24,
      name: "Nautilus",
      nameEs: "Nautilo",
      icon: "🐚",
      funFact: {
        en: "Often called a 'living fossil,' the nautilus adjusts gas inside its spiral shell chambers to rise or sink like a submarine.",
        es: "Llamado 'fósil viviente', ajusta gas dentro de las cámaras de su concha espiral para subir o bajar como un submarino.",
      },
      habitat: { en: "Indo-Pacific reef slopes", es: "Laderas de arrecifes del Indo-Pacífico" },
      zone: { en: "100 – 700 m", es: "100 – 700 m" },
    },
    {
      id: 25,
      name: "Sea Anemone",
      nameEs: "Anémona de Mar",
      icon: "🌺",
      funFact: {
        en: "Though named after a flower, sea anemones are predatory animals closely related to corals and jellyfish.",
        es: "Aunque lleva el nombre de una flor, la anémona es un animal depredador emparentado con corales y medusas.",
      },
      habitat: { en: "Reefs & rocky tide pools", es: "Arrecifes y pozas rocosas" },
      zone: { en: "0 – 10,000 m", es: "0 – 10,000 m" },
    },
    {
      id: 26,
      name: "Ocean Trench",
      nameEs: "Fosa Oceánica",
      icon: "🕳️",
      funFact: {
        en: "The Mariana Trench plunges nearly 11,000 meters deep—Mount Everest could fit inside with 2 km of water to spare.",
        es: "La Fosa de las Marianas alcanza casi 11,000 m; el Monte Everest cabría dentro con 2 km de agua por encima.",
      },
      habitat: { en: "Tectonic plate boundaries", es: "Límites de placas tectónicas" },
      zone: { en: "6,000 – 11,000 m (Hadal zone)", es: "6,000 – 11,000 m (Zona hadal)" },
    },
    {
      id: 27,
      name: "Coral Atoll",
      nameEs: "Atolón de Coral",
      icon: "🏝️",
      funFact: {
        en: "A ring-shaped reef formed around a sunken ancient volcano, enclosing a calm turquoise lagoon in the center.",
        es: "Un arrecife en forma de anillo alrededor de un antiguo volcán hundido, que encierra una laguna turquesa.",
      },
      habitat: { en: "Tropical Pacific & Indian Oceans", es: "Océanos Pacífico e Índico tropicales" },
      zone: { en: "Surface – 40 m", es: "Superficie – 40 m" },
    },
    {
      id: 28,
      name: "Mangrove Forest",
      nameEs: "Bosque de Manglar",
      icon: "🌳",
      funFact: {
        en: "Mangrove roots filter saltwater, protect coastlines from storms, and serve as nurseries for baby reef fish.",
        es: "Sus raíces filtran el agua salada, protegen las costas de tormentas y son guarderías para crías de peces.",
      },
      habitat: { en: "Tropical coastal estuaries", es: "Estuarios costeros tropicales" },
      zone: { en: "Coastal / Intertidal", es: "Costero / Intermareal" },
    },
    {
      id: 29,
      name: "Blue-Ringed Octopus",
      nameEs: "Pulpo de Anillos Azules",
      icon: "🔵",
      funFact: {
        en: "Smaller than a golf ball, it flashes bright electric-blue rings as a warning when it feels threatened.",
        es: "Más pequeño que una pelota de golf, ilumina anillos azul eléctrico como advertencia cuando se siente amenazado.",
      },
      habitat: { en: "Australian & Pacific tide pools", es: "Pozas de marea de Australia y Pacífico" },
      zone: { en: "0 – 50 m", es: "0 – 50 m" },
    },
    {
      id: 30,
      name: "Plankton",
      nameEs: "Plancton",
      icon: "🦠",
      funFact: {
        en: "Microscopic phytoplankton produce more than half of the oxygen we breathe on planet Earth.",
        es: "El fitoplancton microscópico produce más de la mitad del oxígeno que respiramos en el planeta Tierra.",
      },
      habitat: { en: "Every ocean on Earth", es: "Todos los océanos de la Tierra" },
      zone: { en: "0 – 200 m (Sunlit surface)", es: "0 – 200 m (Superficie iluminada)" },
    },
  ];

  /* ==========================================================================
     State & Helpers
     ========================================================================== */

  const flippedIds = new Set();
  let searchTerm = "";

  const lang = () => (document.documentElement.lang === "en" ? "en" : "es");
  const t = (obj) => (obj && obj[lang()] ? obj[lang()] : obj?.en || "");

  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = 0.92;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Ignore speech synthesis errors on unsupported environments
    }
  }

  /* ==========================================================================
     Rendering
     ========================================================================== */

  function renderStats() {
    const totalEl = document.getElementById("ocean-total-count");
    const totalDenomEl = document.getElementById("ocean-total-denom");
    const badgeEl = document.getElementById("ocean-total-badge");
    const revealedEl = document.getElementById("ocean-revealed-count");
    if (totalEl) totalEl.textContent = OCEAN_DATA.length;
    if (totalDenomEl) totalDenomEl.textContent = OCEAN_DATA.length;
    if (badgeEl) badgeEl.textContent = OCEAN_DATA.length;
    if (revealedEl) revealedEl.textContent = flippedIds.size;
  }

  function getFilteredItems() {
    if (!searchTerm.trim()) return OCEAN_DATA;
    const q = searchTerm.trim().toLowerCase();
    return OCEAN_DATA.filter((item) => {
      return (
        item.name.toLowerCase().includes(q) ||
        item.nameEs.toLowerCase().includes(q) ||
        item.habitat.en.toLowerCase().includes(q) ||
        item.habitat.es.toLowerCase().includes(q) ||
        String(item.id) === q
      );
    });
  }

  function renderCard(item) {
    const isFlipped = flippedIds.has(item.id);
    const isEs = lang() === "es";

    const clickToRevealHint = isEs
      ? "Haz clic para ver información"
      : "Click to reveal information";
    const clickToHideHint = isEs ? "Haz clic para voltear" : "Click to flip back";

    const funFactLabel = isEs ? "Dato marino" : "Marine Fact";
    const habitatLabel = isEs ? "Hábitat" : "Habitat";
    const zoneLabel = isEs ? "Profundidad" : "Depth / Zone";

    return `
      <article
        class="flashcard ${isFlipped ? "is-flipped" : ""}"
        tabindex="0"
        role="button"
        aria-pressed="${isFlipped ? "true" : "false"}"
        aria-label="${item.name} (${item.nameEs}). ${isFlipped ? clickToHideHint : clickToRevealHint}"
        data-ocean-id="${item.id}"
      >
        <div class="flashcard-inner">
          <div class="flashcard-front">
            <div class="flashcard-header">
              <span class="flashcard-number">#${item.id}</span>
              <button
                type="button"
                class="flashcard-audio-btn"
                data-speak-ocean="${item.name}"
                aria-label="${isEs ? "Escuchar pronunciación" : "Listen to pronunciation"}: ${item.name}"
                title="${isEs ? "Escuchar pronunciación" : "Listen"}"
              >
                <span aria-hidden="true">🔊</span>
              </button>
            </div>

            <div class="flashcard-body">
              <span class="flashcard-icon" aria-hidden="true">${item.icon}</span>
              <h3 class="flashcard-title">${item.name}</h3>
              ${isEs ? `<span class="flashcard-subtitle">${item.nameEs}</span>` : ""}
            </div>

            <div class="flashcard-footer">
              <span class="flashcard-hint">
                <span aria-hidden="true">👆</span>
                <span>${clickToRevealHint}</span>
              </span>
            </div>
          </div>

          <div class="flashcard-back" ${isFlipped ? "" : 'aria-hidden="true"'}>
            <div class="flashcard-header">
              <span class="flashcard-number">#${item.id}</span>
              <div class="flashcard-back-title-wrap">
                <span class="flashcard-back-icon" aria-hidden="true">${item.icon}</span>
                <span class="flashcard-back-title">${item.name}</span>
              </div>
              <button
                type="button"
                class="flashcard-audio-btn"
                data-speak-ocean="${item.name}"
                aria-label="${isEs ? "Escuchar pronunciación" : "Listen to pronunciation"}: ${item.name}"
                title="${isEs ? "Escuchar pronunciación" : "Listen"}"
              >
                <span aria-hidden="true">🔊</span>
              </button>
            </div>

            <div class="flashcard-info-list">
              <div class="flashcard-info-item">
                <div class="flashcard-info-label">
                  <span aria-hidden="true">🌊</span>
                  <strong>${funFactLabel}</strong>
                </div>
                <p class="flashcard-info-text">${t(item.funFact)}</p>
              </div>

              <div class="flashcard-info-grid">
                <div class="flashcard-info-item">
                  <div class="flashcard-info-label">
                    <span aria-hidden="true">🗺️</span>
                    <strong>${habitatLabel}</strong>
                  </div>
                  <p class="flashcard-info-text">${t(item.habitat)}</p>
                </div>

                <div class="flashcard-info-item">
                  <div class="flashcard-info-label">
                    <span aria-hidden="true">📏</span>
                    <strong>${zoneLabel}</strong>
                  </div>
                  <p class="flashcard-info-text">${t(item.zone)}</p>
                </div>
              </div>
            </div>

            <div class="flashcard-footer">
              <span class="flashcard-hint flashcard-hint-back">
                <span aria-hidden="true">↺</span>
                <span>${clickToHideHint}</span>
              </span>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderGrid() {
    const grid = document.getElementById("ocean-flashcards-grid");
    if (!grid) return;

    const searchInput = document.getElementById("ocean-search-input");
    if (searchInput) {
      searchInput.placeholder =
        lang() === "es"
          ? "Buscar vida marina (ej. Coral, Shark, Octopus)..."
          : "Search marine life (e.g. Coral, Shark, Octopus)...";
    }

    const filtered = getFilteredItems();
    if (filtered.length === 0) {
      const isEs = lang() === "es";
      grid.innerHTML = `
        <div class="flashcards-empty-state">
          <span class="empty-icon" aria-hidden="true">🔍</span>
          <h4>${isEs ? "No se encontraron resultados" : "No marine terms found"}</h4>
          <p>${
            isEs
              ? `No hay tarjetas que coincidan con «${searchTerm}». Prueba con otro término.`
              : `No cards match "${searchTerm}". Try another search term.`
          }</p>
          <button type="button" id="ocean-clear-search-btn" class="btn btn-light">
            ${isEs ? "Limpiar búsqueda" : "Clear search"}
          </button>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(renderCard).join("");
    renderStats();
  }

  /* ==========================================================================
     Interactions
     ========================================================================== */

  function toggleFlip(id) {
    if (flippedIds.has(id)) flippedIds.delete(id);
    else flippedIds.add(id);

    const card = document.querySelector(`.flashcard[data-ocean-id="${id}"]`);
    if (card) {
      const isFlipped = flippedIds.has(id);
      card.classList.toggle("is-flipped", isFlipped);
      card.setAttribute("aria-pressed", isFlipped ? "true" : "false");
      const back = card.querySelector(".flashcard-back");
      if (back) {
        if (isFlipped) back.removeAttribute("aria-hidden");
        else back.setAttribute("aria-hidden", "true");
      }
    }
    renderStats();
  }

  function setupEvents() {
    const grid = document.getElementById("ocean-flashcards-grid");
    if (grid) {
      grid.addEventListener("click", (event) => {
        const audioBtn = event.target.closest("[data-speak-ocean]");
        if (audioBtn) {
          event.stopPropagation();
          const word = audioBtn.getAttribute("data-speak-ocean");
          if (word) speak(word);
          return;
        }

        const clearBtn = event.target.closest("#ocean-clear-search-btn");
        if (clearBtn) {
          const searchInput = document.getElementById("ocean-search-input");
          if (searchInput) {
            searchInput.value = "";
            searchTerm = "";
            renderGrid();
          }
          return;
        }

        const card = event.target.closest(".flashcard[data-ocean-id]");
        if (card) {
          const id = Number(card.getAttribute("data-ocean-id"));
          if (id) toggleFlip(id);
        }
      });

      grid.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          const card = event.target.closest(".flashcard[data-ocean-id]");
          if (card && event.target === card) {
            event.preventDefault();
            const id = Number(card.getAttribute("data-ocean-id"));
            if (id) toggleFlip(id);
          }
        }
      });
    }

    const flipAllBtn = document.getElementById("ocean-flip-all-btn");
    if (flipAllBtn) {
      flipAllBtn.addEventListener("click", () => {
        OCEAN_DATA.forEach((item) => flippedIds.add(item.id));
        renderGrid();
      });
    }

    const hideAllBtn = document.getElementById("ocean-hide-all-btn");
    if (hideAllBtn) {
      hideAllBtn.addEventListener("click", () => {
        flippedIds.clear();
        renderGrid();
      });
    }

    const shuffleBtn = document.getElementById("ocean-shuffle-btn");
    if (shuffleBtn) {
      shuffleBtn.addEventListener("click", () => {
        for (let i = OCEAN_DATA.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [OCEAN_DATA[i], OCEAN_DATA[j]] = [OCEAN_DATA[j], OCEAN_DATA[i]];
        }
        renderGrid();
      });
    }

    const searchInput = document.getElementById("ocean-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchTerm = e.target.value;
        renderGrid();
      });
    }

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === "attributes" && mutation.attributeName === "lang") {
          renderGrid();
        }
      }
    });
    observer.observe(document.documentElement, { attributes: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      renderGrid();
      setupEvents();
    });
  } else {
    renderGrid();
    setupEvents();
  }
})();
