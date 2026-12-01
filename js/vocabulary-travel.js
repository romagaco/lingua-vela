/**
 * LinguaVela — Vocabulary Module: Travel & Exploration Flashcards (30 Cards)
 * Category under Lessons -> Vocabulary -> Travel & Exploration
 * Pure Vanilla JavaScript (ES6+).
 * Features:
 *   - 30 travel & exploration flashcards with Example Sentence, Category, and Travel Tip
 *   - Information visible ONLY when clicked on (3D flip interaction)
 *   - Web Speech API audio pronunciation (US English)
 *   - Bilingual support (ES / EN) reacting to <html lang> changes
 *   - Keyboard accessible (Tab + Enter/Space to flip)
 *   - Search / filter, Flip All, Hide All, Shuffle & study counter
 */

(() => {
  "use strict";

  const TRAVEL_DATA = [
    {
      id: 1,
      name: "Compass",
      nameEs: "Brújula",
      icon: "🧭",
      example: {
        en: "Always pack a compass when hiking off the main trail.",
        es: "Lleva siempre una brújula cuando hagas senderismo fuera de la ruta principal.",
      },
      category: { en: "Navigation", es: "Navegación" },
      tip: { en: "Points to magnetic north", es: "Apunta al norte magnético" },
    },
    {
      id: 2,
      name: "Passport",
      nameEs: "Pasaporte",
      icon: "🛂",
      example: {
        en: "Make sure your passport is valid for at least six months before flying.",
        es: "Asegúrate de que tu pasaporte sea válido por al menos seis meses antes de volar.",
      },
      category: { en: "Documents", es: "Documentos" },
      tip: { en: "Keep a photo copy on your phone", es: "Guarda una foto de respaldo" },
    },
    {
      id: 3,
      name: "Boarding Pass",
      nameEs: "Pase de Abordar",
      icon: "🎫",
      example: {
        en: "Please have your boarding pass ready at the departure gate.",
        es: "Por favor ten listo tu pase de abordar en la puerta de embarque.",
      },
      category: { en: "Airport", es: "Aeropuerto" },
      tip: { en: "Shows seat, gate & boarding group", es: "Indica asiento, puerta y grupo" },
    },
    {
      id: 4,
      name: "Itinerary",
      nameEs: "Itinerario",
      icon: "🗺️",
      example: {
        en: "Our itinerary includes three days in Kyoto and two in Osaka.",
        es: "Nuestro itinerario incluye tres días en Kioto y dos en Osaka.",
      },
      category: { en: "Planning", es: "Planificación" },
      tip: { en: "Day-by-day travel schedule", es: "Plan de viaje día por día" },
    },
    {
      id: 5,
      name: "Carry-on Luggage",
      nameEs: "Equipaje de Mano",
      icon: "🧳",
      example: {
        en: "My carry-on luggage fits easily in the overhead bin.",
        es: "Mi equipaje de mano cabe fácilmente en el compartimento superior.",
      },
      category: { en: "Airport", es: "Aeropuerto" },
      tip: { en: "No baggage claim wait!", es: "¡Sin esperar en la banda de maletas!" },
    },
    {
      id: 6,
      name: "Layover",
      nameEs: "Escala",
      icon: "⏳",
      example: {
        en: "We have a three-hour layover in Madrid before our flight to Rome.",
        es: "Tenemos una escala de tres horas en Madrid antes de nuestro vuelo a Roma.",
      },
      category: { en: "Airport", es: "Aeropuerto" },
      tip: { en: "Short stop between flights", es: "Parada corta entre vuelos" },
    },
    {
      id: 7,
      name: "Customs",
      nameEs: "Aduana",
      icon: "🛃",
      example: {
        en: "After collecting your bags, you must pass through customs.",
        es: "Después de recoger tus maletas, debes pasar por la aduana.",
      },
      category: { en: "Border Control", es: "Control Fronterizo" },
      tip: { en: "Declare food or restricted items", es: "Declara alimentos o artículos" },
    },
    {
      id: 8,
      name: "Lighthouse",
      nameEs: "Faro",
      icon: "🚨",
      example: {
        en: "The historic lighthouse guided ships safely past the rocky cliffs.",
        es: "El faro histórico guiaba a los barcos con seguridad junto a los acantilados.",
      },
      category: { en: "Maritime", es: "Marítimo" },
      tip: { en: "Coastal beacon for sailors", es: "Señal luminosa costera" },
    },
    {
      id: 9,
      name: "Harbor",
      nameEs: "Puerto / Bahía",
      icon: "⚓",
      example: {
        en: "Dozens of sailboats were anchored peacefully in the harbor.",
        es: "Docenas de veleros estaban anclados tranquilamente en el puerto.",
      },
      category: { en: "Maritime", es: "Marítimo" },
      tip: { en: "Sheltered water for ships", es: "Aguas protegidas para barcos" },
    },
    {
      id: 10,
      name: "Archipelago",
      nameEs: "Archipiélago",
      icon: "🏝️",
      example: {
        en: "The Galápagos is a volcanic archipelago famous for its wildlife.",
        es: "Galápagos es un archipiélago volcánico famoso por su fauna.",
      },
      category: { en: "Geography", es: "Geografía" },
      tip: { en: "A chain or group of islands", es: "Cadena o grupo de islas" },
    },
    {
      id: 11,
      name: "Expedition",
      nameEs: "Expedición",
      icon: "⛺",
      example: {
        en: "The scientific expedition crossed the Patagonian ice field.",
        es: "La expedición científica cruzó el campo de hielo patagónico.",
      },
      category: { en: "Adventure", es: "Aventura" },
      tip: { en: "Organized journey of discovery", es: "Viaje organizado de descubrimiento" },
    },
    {
      id: 12,
      name: "Backpack",
      nameEs: "Mochila",
      icon: "🎒",
      example: {
        en: "She traveled across South America for two months with just one backpack.",
        es: "Viajó por Sudamérica durante dos meses con una sola mochila.",
      },
      category: { en: "Gear", es: "Equipo" },
      tip: { en: "Essential for hiking & hosteling", es: "Esencial para senderismo" },
    },
    {
      id: 13,
      name: "Souvenir",
      nameEs: "Recuerdo / Souvenir",
      icon: "🎁",
      example: {
        en: "I bought a hand-painted ceramic tile as a souvenir from Lisbon.",
        es: "Compré un azulejo pintado a mano como recuerdo de Lisboa.",
      },
      category: { en: "Culture", es: "Cultura" },
      tip: { en: "From French 'to remember'", es: "Del francés 'recordar'" },
    },
    {
      id: 14,
      name: "Jet Lag",
      nameEs: "Desfase Horario",
      icon: "😴",
      example: {
        en: "Sunlight and plenty of water help you recover from jet lag faster.",
        es: "La luz del sol y mucha agua ayudan a recuperarte más rápido del jet lag.",
      },
      category: { en: "Health & Flying", es: "Salud y Vuelo" },
      tip: { en: "Caused by crossing time zones", es: "Causado por cruzar husos horarios" },
    },
    {
      id: 15,
      name: "Landmark",
      nameEs: "Monumento / Punto de Referencia",
      icon: "🗼",
      example: {
        en: "The Eiffel Tower is the most recognizable landmark in Paris.",
        es: "La Torre Eiffel es el monumento más reconocible de París.",
      },
      category: { en: "Sightseeing", es: "Turismo" },
      tip: { en: "Famous place or easy reference", es: "Lugar famoso o punto guía" },
    },
    {
      id: 16,
      name: "Ferry",
      nameEs: "Transbordador / Ferry",
      icon: "⛴️",
      example: {
        en: "We took the morning ferry across the channel to the island.",
        es: "Tomamos el ferry de la mañana cruzando el canal hacia la isla.",
      },
      category: { en: "Transport", es: "Transporte" },
      tip: { en: "Carries people & vehicles by sea", es: "Transporta personas y autos" },
    },
    {
      id: 17,
      name: "Summit",
      nameEs: "Cima / Cumbre",
      icon: "🏔️",
      example: {
        en: "After six hours of climbing, we reached the mountain summit at sunrise.",
        es: "Tras seis horas de ascenso, llegamos a la cima de la montaña al amanecer.",
      },
      category: { en: "Geography", es: "Geografía" },
      tip: { en: "Highest point of a mountain", es: "Punto más alto de una montaña" },
    },
    {
      id: 18,
      name: "Fjord",
      nameEs: "Fiordo",
      icon: "🏞️",
      example: {
        en: "Norway is famous for its deep, narrow fjords carved by ancient glaciers.",
        es: "Noruega es famosa por sus fiordos profundos tallados por antiguos glaciares.",
      },
      category: { en: "Geography", es: "Geografía" },
      tip: { en: "Sea inlet between steep cliffs", es: "Brazo de mar entre acantilados" },
    },
    {
      id: 19,
      name: "Canyon",
      nameEs: "Cañón",
      icon: "🏜️",
      example: {
        en: "A winding river carved this dramatic red-rock canyon over millions of years.",
        es: "Un río sinuoso talló este impresionante cañón de roca roja durante millones de años.",
      },
      category: { en: "Geography", es: "Geografía" },
      tip: { en: "Deep gorge with steep walls", es: "Desfiladero profundo" },
    },
    {
      id: 20,
      name: "Oasis",
      nameEs: "Oasis",
      icon: "🌴",
      example: {
        en: "Travelers rested under palm trees beside the desert oasis.",
        es: "Los viajeros descansaron bajo las palmeras junto al oasis del desierto.",
      },
      category: { en: "Geography", es: "Geografía" },
      tip: { en: "Fertile water spot in a desert", es: "Punto fértil con agua en el desierto" },
    },
    {
      id: 21,
      name: "Hostel",
      nameEs: "Hostal / Albergue",
      icon: "🛏️",
      example: {
        en: "Staying at a hostel is a great way to meet fellow solo travelers.",
        es: "Hospedarse en un hostal es una gran manera de conocer a otros viajeros.",
      },
      category: { en: "Lodging", es: "Alojamiento" },
      tip: { en: "Budget-friendly shared lodging", es: "Alojamiento económico compartido" },
    },
    {
      id: 22,
      name: "Excursion",
      nameEs: "Excursión",
      icon: "🥾",
      example: {
        en: "We booked a half-day excursion to explore the nearby sea caves.",
        es: "Reservamos una excursión de medio día para explorar las cuevas marinas.",
      },
      category: { en: "Adventure", es: "Aventura" },
      tip: { en: "Short leisure trip or outing", es: "Salida o paseo corto" },
    },
    {
      id: 23,
      name: "Currency Exchange",
      nameEs: "Cambio de Divisas",
      icon: "💱",
      example: {
        en: "Compare rates before using a currency exchange counter at the airport.",
        es: "Compara las tarifas antes de usar una casa de cambio en el aeropuerto.",
      },
      category: { en: "Money", es: "Dinero" },
      tip: { en: "Swap money into local currency", es: "Cambiar a moneda local" },
    },
    {
      id: 24,
      name: "Cable Car",
      nameEs: "Teleférico",
      icon: "🚡",
      example: {
        en: "The cable car glides smoothly over the valley to the snowy peak.",
        es: "El teleférico se desliza suavemente sobre el valle hasta la cima nevada.",
      },
      category: { en: "Transport", es: "Transporte" },
      tip: { en: "Aerial cabin on steel cables", es: "Cabina aérea sobre cables" },
    },
    {
      id: 25,
      name: "Horizon",
      nameEs: "Horizonte",
      icon: "🌅",
      example: {
        en: "The golden sun slowly dipped below the ocean horizon.",
        es: "El sol dorado descendió lentamente bajo el horizonte del océano.",
      },
      category: { en: "Navigation", es: "Navegación" },
      tip: { en: "Where earth or sea meets the sky", es: "Donde el mar o tierra toca el cielo" },
    },
    {
      id: 26,
      name: "Glacier",
      nameEs: "Glaciar",
      icon: "🧊",
      example: {
        en: "We heard thunderous cracks as a chunk of ice broke off the glacier.",
        es: "Escuchamos estruendos cuando un bloque de hielo se desprendió del glaciar.",
      },
      category: { en: "Geography", es: "Geografía" },
      tip: { en: "Slow-moving river of dense ice", es: "Río lento de hielo compacto" },
    },
    {
      id: 27,
      name: "Trailhead",
      nameEs: "Inicio del Sendero",
      icon: "🪧",
      example: {
        en: "We parked our car at the trailhead and checked the map before starting.",
        es: "Estacionamos en el inicio del sendero y revisamos el mapa antes de partir.",
      },
      category: { en: "Hiking", es: "Senderismo" },
      tip: { en: "Official starting point of a trail", es: "Punto oficial de partida" },
    },
    {
      id: 28,
      name: "Visa",
      nameEs: "Visa / Visado",
      icon: "📄",
      example: {
        en: "Check whether you need a tourist visa before booking your flight.",
        es: "Verifica si necesitas una visa de turista antes de reservar tu vuelo.",
      },
      category: { en: "Documents", es: "Documentos" },
      tip: { en: "Official entry permit to a country", es: "Permiso oficial de entrada" },
    },
    {
      id: 29,
      name: "Atlas",
      nameEs: "Atlas",
      icon: "📚",
      example: {
        en: "As a child, he spent hours tracing sea routes in his grandfather's atlas.",
        es: "De niño pasaba horas trazando rutas marítimas en el atlas de su abuelo.",
      },
      category: { en: "Navigation", es: "Navegación" },
      tip: { en: "A bound collection of maps", es: "Colección encuadernada de mapas" },
    },
    {
      id: 30,
      name: "Wanderlust",
      nameEs: "Pasión por Viajar",
      icon: "🌍",
      example: {
        en: "Reading travel memoirs filled her with an unstoppable sense of wanderlust.",
        es: "Leer crónicas de viajes la llenó de una pasión imparable por viajar.",
      },
      category: { en: "Culture", es: "Cultura" },
      tip: { en: "Strong desire to explore the world", es: "Fuerte deseo de explorar el mundo" },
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
      // Ignore speech synthesis errors
    }
  }

  /* ==========================================================================
     Rendering
     ========================================================================== */

  function renderStats() {
    const totalEl = document.getElementById("travel-total-count");
    const totalDenomEl = document.getElementById("travel-total-denom");
    const badgeEl = document.getElementById("travel-total-badge");
    const revealedEl = document.getElementById("travel-revealed-count");
    if (totalEl) totalEl.textContent = TRAVEL_DATA.length;
    if (totalDenomEl) totalDenomEl.textContent = TRAVEL_DATA.length;
    if (badgeEl) badgeEl.textContent = TRAVEL_DATA.length;
    if (revealedEl) revealedEl.textContent = flippedIds.size;
  }

  function getFilteredItems() {
    if (!searchTerm.trim()) return TRAVEL_DATA;
    const q = searchTerm.trim().toLowerCase();
    return TRAVEL_DATA.filter((item) => {
      return (
        item.name.toLowerCase().includes(q) ||
        item.nameEs.toLowerCase().includes(q) ||
        item.category.en.toLowerCase().includes(q) ||
        item.category.es.toLowerCase().includes(q) ||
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

    const exampleLabel = isEs ? "Ejemplo en contexto" : "Example in Context";
    const categoryLabel = isEs ? "Categoría" : "Category";
    const tipLabel = isEs ? "Clave rápida" : "Quick Note";

    return `
      <article
        class="flashcard ${isFlipped ? "is-flipped" : ""}"
        tabindex="0"
        role="button"
        aria-pressed="${isFlipped ? "true" : "false"}"
        aria-label="${item.name} (${item.nameEs}). ${isFlipped ? clickToHideHint : clickToRevealHint}"
        data-travel-id="${item.id}"
      >
        <div class="flashcard-inner">
          <div class="flashcard-front">
            <div class="flashcard-header">
              <span class="flashcard-number">#${item.id}</span>
              <button
                type="button"
                class="flashcard-audio-btn"
                data-speak-travel="${item.name}"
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
                data-speak-travel="${item.name}"
                aria-label="${isEs ? "Escuchar pronunciación" : "Listen to pronunciation"}: ${item.name}"
                title="${isEs ? "Escuchar pronunciación" : "Listen"}"
              >
                <span aria-hidden="true">🔊</span>
              </button>
            </div>

            <div class="flashcard-info-list">
              <div class="flashcard-info-item">
                <div class="flashcard-info-label">
                  <span aria-hidden="true">💬</span>
                  <strong>${exampleLabel}</strong>
                </div>
                <p class="flashcard-info-text">${t(item.example)}</p>
              </div>

              <div class="flashcard-info-grid">
                <div class="flashcard-info-item">
                  <div class="flashcard-info-label">
                    <span aria-hidden="true">🏷️</span>
                    <strong>${categoryLabel}</strong>
                  </div>
                  <p class="flashcard-info-text">${t(item.category)}</p>
                </div>

                <div class="flashcard-info-item">
                  <div class="flashcard-info-label">
                    <span aria-hidden="true">🧭</span>
                    <strong>${tipLabel}</strong>
                  </div>
                  <p class="flashcard-info-text">${t(item.tip)}</p>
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
    const grid = document.getElementById("travel-flashcards-grid");
    if (!grid) return;

    const searchInput = document.getElementById("travel-search-input");
    if (searchInput) {
      searchInput.placeholder =
        lang() === "es"
          ? "Buscar viajes (ej. Compass, Passport, Fjord)..."
          : "Search travel terms (e.g. Compass, Passport, Fjord)...";
    }

    const filtered = getFilteredItems();
    if (filtered.length === 0) {
      const isEs = lang() === "es";
      grid.innerHTML = `
        <div class="flashcards-empty-state">
          <span class="empty-icon" aria-hidden="true">🔍</span>
          <h4>${isEs ? "No se encontraron resultados" : "No travel terms found"}</h4>
          <p>${
            isEs
              ? `No hay tarjetas que coincidan con «${searchTerm}». Prueba con otro término.`
              : `No cards match "${searchTerm}". Try another search term.`
          }</p>
          <button type="button" id="travel-clear-search-btn" class="btn btn-light">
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

    const card = document.querySelector(`.flashcard[data-travel-id="${id}"]`);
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
    const grid = document.getElementById("travel-flashcards-grid");
    if (grid) {
      grid.addEventListener("click", (event) => {
        const audioBtn = event.target.closest("[data-speak-travel]");
        if (audioBtn) {
          event.stopPropagation();
          const word = audioBtn.getAttribute("data-speak-travel");
          if (word) speak(word);
          return;
        }

        const clearBtn = event.target.closest("#travel-clear-search-btn");
        if (clearBtn) {
          const searchInput = document.getElementById("travel-search-input");
          if (searchInput) {
            searchInput.value = "";
            searchTerm = "";
            renderGrid();
          }
          return;
        }

        const card = event.target.closest(".flashcard[data-travel-id]");
        if (card) {
          const id = Number(card.getAttribute("data-travel-id"));
          if (id) toggleFlip(id);
        }
      });

      grid.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          const card = event.target.closest(".flashcard[data-travel-id]");
          if (card && event.target === card) {
            event.preventDefault();
            const id = Number(card.getAttribute("data-travel-id"));
            if (id) toggleFlip(id);
          }
        }
      });
    }

    const flipAllBtn = document.getElementById("travel-flip-all-btn");
    if (flipAllBtn) {
      flipAllBtn.addEventListener("click", () => {
        TRAVEL_DATA.forEach((item) => flippedIds.add(item.id));
        renderGrid();
      });
    }

    const hideAllBtn = document.getElementById("travel-hide-all-btn");
    if (hideAllBtn) {
      hideAllBtn.addEventListener("click", () => {
        flippedIds.clear();
        renderGrid();
      });
    }

    const shuffleBtn = document.getElementById("travel-shuffle-btn");
    if (shuffleBtn) {
      shuffleBtn.addEventListener("click", () => {
        for (let i = TRAVEL_DATA.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [TRAVEL_DATA[i], TRAVEL_DATA[j]] = [TRAVEL_DATA[j], TRAVEL_DATA[i]];
        }
        renderGrid();
      });
    }

    const searchInput = document.getElementById("travel-search-input");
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
