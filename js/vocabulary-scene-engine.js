/**
 * LinguaVela — Reusable Interactive Vocabulary Scene Engine
 * Powers clickable SVG vocabulary scenes (Living Room, Bathroom, Bedroom, Gym, Car Engine, Safari, etc.).
 * Pure Vanilla JavaScript (ES6+).
 * Features:
 *   - Explore Mode (point/click item -> English word, IPA, Spanish, audio, example sentence)
 *   - Find-It Challenge Mode ("Point to / click this item in the scene" with score & streak)
 *   - List Mode ("Spot & list what you see in English" by typing freely or clicking an item to name it)
 *   - Web Speech API pronunciation (US English) with auto-speak toggle
 *   - Bilingual ES/EN UI reacting to <html lang> changes
 *   - Keyboard accessible (Tab + Enter/Space on SVG hotspots)
 */

(() => {
  "use strict";

  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    } catch {
      // Ignore speech synthesis errors on unsupported environments
    }
  }

  function normalizeAnswer(str) {
    return String(str || "")
      .toLowerCase()
      .trim()
      .replace(/^(a|an|the)\s+/i, "")
      .replace(/[-_/.(),]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function buildAcceptedVariants(item) {
    const rawList = [item.word];
    if (item.alt) {
      rawList.push(...String(item.alt).split("/"));
    }
    if (Array.isArray(item.aliases)) {
      rawList.push(...item.aliases);
    }
    const variants = new Set();
    for (const entry of rawList) {
      const norm = normalizeAnswer(entry);
      if (!norm) continue;
      variants.add(norm);
      if (norm.endsWith("es") && norm.length > 4) {
        variants.add(norm.slice(0, -2));
      }
      if (norm.endsWith("s") && norm.length > 3) {
        variants.add(norm.slice(0, -1));
      } else {
        variants.add(`${norm}s`);
        variants.add(`${norm}es`);
      }
    }
    return variants;
  }

  function mount(config) {
    const {
      rootId,
      badgeId,
      sceneNameEn,
      sceneNameEs,
      exploreTitleEn,
      exploreTitleEs,
      explorePromptEn,
      explorePromptEs,
      itemNounEn = "object",
      itemNounPluralEn = "objects",
      itemNounEs = "objeto",
      itemNounPluralEs = "objetos",
      inSceneEn = `in the ${sceneNameEn}`,
      inSceneEs = `en ${sceneNameEs}`,
      listPlaceholderEn,
      listPlaceholderEs,
      items,
      buildSvg,
    } = config;

    const itemMap = new Map(items.map((item) => [item.id, item]));
    const variantsMap = new Map(items.map((item) => [item.id, buildAcceptedVariants(item)]));

    let mode = "explore"; // "explore" | "quiz" | "list"
    let selectedId = null;
    let autoSpeak = true;
    const discoveredIds = new Set();

    let quizQueue = [];
    let quizTarget = null;
    let quizScore = 0;
    let quizStreak = 0;
    let quizFeedback = null;

    const listedIds = []; // Ordered list of IDs named by the learner in List Mode
    let listFeedback = null;
    let listHintShownFor = null;

    const lang = () => (document.documentElement.lang === "en" ? "en" : "es");
    const t = (obj) => (obj && obj[lang()] ? obj[lang()] : obj?.en || "");

    function isListed(id) {
      return listedIds.includes(id);
    }

    function itemAttrs(id) {
      const item = itemMap.get(id);
      const isEs = lang() === "es";
      const isSelected = selectedId === id;
      const isDiscovered =
        mode === "list" ? isListed(id) : discoveredIds.has(id);
      const cls = [
        "kitchen-hotspot",
        isSelected ? "is-selected" : "",
        isDiscovered ? "is-discovered" : "",
      ]
        .filter(Boolean)
        .join(" ");
      const hideSecret =
        mode === "quiz" || (mode === "list" && !isListed(id));
      const label = hideSecret
        ? isEs
          ? `Elemento interactivo ${inSceneEs}`
          : `Interactive ${itemNounEn} ${inSceneEn}`
        : item
          ? `${item.word} (${item.es})`
          : id;
      return `class="${cls}" data-scene-id="${id}" tabindex="0" role="button" aria-label="${label}"`;
    }

    function maskWordHint(word) {
      return String(word || "")
        .split(" ")
        .map((part) =>
          part.length <= 1
            ? part
            : `${part[0]}${" _".repeat(part.length - 1)}`
        )
        .join("   ");
    }

    function renderListInspector() {
      const isEs = lang() === "es";
      const inputId = `${rootId}-list-input`;
      const focusedItem =
        selectedId && !isListed(selectedId) ? itemMap.get(selectedId) : null;

      if (listedIds.length === items.length) {
        return `
          <div class="kitchen-inspector-empty">
            <span class="kitchen-inspector-emoji" aria-hidden="true">🏆</span>
            <h3>${isEs ? `¡Lista completa (${items.length}/${items.length})!` : `Full List Completed (${items.length}/${items.length})!`}</h3>
            <p>${
              isEs
                ? `Nombraste todos los ${itemNounPluralEs} ${inSceneEs} correctamente en inglés.`
                : `You named all ${items.length} ${itemNounPluralEn} ${inSceneEn} in English!`
            }</p>
            <button type="button" data-action="reset-list" class="btn btn-dark">
              ${isEs ? "🔄 Vaciar lista y practicar de nuevo" : "🔄 Reset List & Practice Again"}
            </button>
          </div>
        `;
      }

      const sampleWords = items
        .slice(0, 2)
        .map((it) => it.word)
        .join(", ");
      const placeholder = isEs
        ? listPlaceholderEs || `Ej. ${sampleWords}...`
        : listPlaceholderEn || `e.g. ${sampleWords}...`;

      const recentListedMarkup =
        listedIds.length === 0
          ? `<p class="scene-list-empty-note">${
              isEs
                ? `Aún no has agregado ${itemNounPluralEs}. Mira la imagen y escribe los que reconozcas, o haz clic en uno para enfocarte en él.`
                : `No ${itemNounPluralEn} listed yet. Look at the scene and type any you recognize, or click one to focus on it.`
            }</p>`
          : `<div class="scene-listed-pills">
              ${listedIds
                .slice()
                .reverse()
                .map((id, idx) => {
                  const it = itemMap.get(id);
                  if (!it) return "";
                  const num = listedIds.length - idx;
                  return `
                    <button
                      type="button"
                      class="scene-listed-pill ${selectedId === id ? "is-selected" : ""}"
                      data-scene-chip="${id}"
                      title="${isEs ? "Ver y escuchar" : "Highlight & listen"}: ${it.word}"
                    >
                      <span class="scene-listed-num">#${num}</span>
                      <span aria-hidden="true">${it.icon}</span>
                      <strong>${it.word}</strong>
                      <span class="scene-listed-es">(${it.es})</span>
                    </button>
                  `;
                })
                .join("")}
            </div>`;

      return `
        <div class="kitchen-quiz-panel scene-list-panel">
          <div class="kitchen-quiz-header">
            <span class="badge badge-teal">${isEs ? "📝 Modo Lista" : "📝 List What You See"}</span>
            <span class="kitchen-quiz-score">
              ${isEs ? "En tu lista:" : "Listed:"} <strong>${listedIds.length} / ${items.length}</strong>
            </span>
          </div>

          ${
            focusedItem
              ? `
              <div class="scene-list-spotlight">
                <div class="scene-list-spotlight-top">
                  <span class="scene-list-spotlight-icon" aria-hidden="true">📍</span>
                  <div>
                    <strong>${isEs ? "¿Cómo se llama esto en inglés?" : "What is this called in English?"}</strong>
                    <span class="scene-list-spotlight-cat">${t(focusedItem.category)}</span>
                  </div>
                  <button
                    type="button"
                    data-action="list-hint"
                    class="btn btn-light"
                    style="margin-left: auto; padding: 0.3rem 0.65rem; font-size: 0.78rem;"
                  >
                    💡 ${isEs ? "Pista" : "Hint"}
                  </button>
                </div>
                ${
                  listHintShownFor === focusedItem.id
                    ? `<p class="scene-list-hint-box">
                        <span>🇪🇸 <strong>${focusedItem.es}</strong></span>
                        <code>${maskWordHint(focusedItem.word)}</code>
                      </p>`
                    : ""
                }
              </div>
            `
              : `<p class="kitchen-quiz-prompt-label">${
                  isEs
                    ? `Escribe en inglés cualquier ${itemNounEs} que veas en la escena (o señálalo con clic):`
                    : `Type any ${itemNounEn} you spot in the scene (or click one to point at it):`
                }</p>`
          }

          <form class="scene-list-form" data-scene-list-form="true" autocomplete="off">
            <input
              type="text"
              id="${inputId}"
              class="scene-list-input"
              placeholder="${placeholder.replace(/"/g, "&quot;")}"
              aria-label="${isEs ? `Escribir ${itemNounEs} en inglés` : `Type ${itemNounEn} in English`}"
            />
            <button type="submit" class="btn btn-dark scene-list-submit-btn">
              ${isEs ? "Agregar" : "Add"}
            </button>
          </form>

          ${
            listFeedback
              ? `<div class="kitchen-feedback is-${listFeedback.type}" role="status">${listFeedback.text}</div>`
              : ""
          }

          <div class="scene-listed-log">
            <div class="scene-listed-log-head">
              <strong>${isEs ? "Tu lista encontrada" : "Your Spotted List"}</strong>
              ${
                listedIds.length > 0
                  ? `<button type="button" data-action="reset-list" class="scene-list-reset-link">
                      ${isEs ? "Reiniciar" : "Reset"}
                    </button>`
                  : ""
              }
            </div>
            ${recentListedMarkup}
          </div>
        </div>
      `;
    }

    function renderInspector() {
      const isEs = lang() === "es";

      if (mode === "list") {
        return renderListInspector();
      }

      if (mode === "quiz") {
        if (!quizTarget) {
          return `
            <div class="kitchen-inspector-empty">
              <span class="kitchen-inspector-emoji" aria-hidden="true">🎉</span>
              <h3>${isEs ? `¡${sceneNameEs} completado!` : `${sceneNameEn} Completed!`}</h3>
              <p>${
                isEs
                  ? `Señalaste todos los ${itemNounPluralEs} con una puntuación de <strong>${quizScore} / ${items.length}</strong>.`
                  : `You found all ${itemNounPluralEn} with a score of <strong>${quizScore} / ${items.length}</strong>.`
              }</p>
              <button type="button" data-action="restart-quiz" class="btn btn-dark">
                ${isEs ? "🔄 Jugar de nuevo" : "🔄 Play Again"}
              </button>
            </div>
          `;
        }

        return `
          <div class="kitchen-quiz-panel">
            <div class="kitchen-quiz-header">
              <span class="badge badge-warm">${isEs ? "🎯 Reto: Señálalo" : "🎯 Point & Find"}</span>
              <span class="kitchen-quiz-score">
                ${isEs ? "Aciertos:" : "Score:"} <strong>${quizScore}</strong> ·
                ${isEs ? "Racha:" : "Streak:"} <strong>${quizStreak}🔥</strong>
              </span>
            </div>

            <p class="kitchen-quiz-prompt-label">${
              isEs
                ? `Señala con clic este ${itemNounEs} dentro de la escena:`
                : `Point to / click this ${itemNounEn} in the scene:`
            }</p>
            <div class="kitchen-quiz-target-row">
              <h3 class="kitchen-quiz-target-word">${quizTarget.word}</h3>
              <button
                type="button"
                class="flashcard-audio-btn"
                data-scene-speak="${quizTarget.word}"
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
                      ? `Restantes: ${quizQueue.length + 1} ${itemNounPluralEs}`
                      : `Remaining: ${quizQueue.length + 1} ${itemNounPluralEn}`
                  }</p>`
            }

            <div class="kitchen-quiz-actions">
              <button type="button" data-action="skip-word" class="btn btn-light" style="padding: 0.45rem 0.9rem; font-size: 0.85rem;">
                ${isEs ? "Saltar palabra →" : "Skip word →"}
              </button>
            </div>
          </div>
        `;
      }

      const item = selectedId ? itemMap.get(selectedId) : null;
      if (!item) {
        return `
          <div class="kitchen-inspector-empty">
            <span class="kitchen-inspector-emoji" aria-hidden="true">👆</span>
            <h3>${isEs ? exploreTitleEs : exploreTitleEn}</h3>
            <p>${isEs ? explorePromptEs : explorePromptEn}</p>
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
              data-scene-speak="${item.word}"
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
                data-scene-speak="${item.example.en.replace(/"/g, "&quot;")}"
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
      return items
        .map((item) => {
          const isDiscovered =
            mode === "list" ? isListed(item.id) : discoveredIds.has(item.id);
          const isSelected = selectedId === item.id;
          const hideSecret =
            (mode === "quiz" && !isDiscovered) ||
            (mode === "list" && !isDiscovered);
          const chipDisabled =
            mode === "quiz" || (mode === "list" && !isDiscovered);
          return `
            <button
              type="button"
              class="kitchen-chip ${isDiscovered ? "is-discovered" : ""} ${isSelected ? "is-selected" : ""}"
              data-scene-chip="${item.id}"
              ${chipDisabled ? "disabled" : ""}
              title="${hideSecret ? (isEs ? "Oculto" : "Hidden") : isEs ? item.es : item.word}"
            >
              <span aria-hidden="true">${hideSecret ? "❔" : item.icon}</span>
              <span>${hideSecret ? "???" : item.word}</span>
            </button>
          `;
        })
        .join("");
    }

    function render(focusListInput = false) {
      const root = document.getElementById(rootId);
      if (!root) return;

      const isEs = lang() === "es";
      const progressCount =
        mode === "list" ? listedIds.length : discoveredIds.size;
      const pct = Math.round((progressCount / items.length) * 100);

      if (badgeId) {
        const badgeEl = document.getElementById(badgeId);
        if (badgeEl) badgeEl.textContent = items.length;
      }

      const capPluralEn =
        itemNounPluralEn.charAt(0).toUpperCase() + itemNounPluralEn.slice(1);

      root.innerHTML = `
        <div class="kitchen-toolbar">
          <div class="kitchen-mode-switch" role="group" aria-label="${isEs ? "Modo de práctica" : "Practice mode"}">
            <button
              type="button"
              data-action="mode-explore"
              class="kitchen-mode-btn ${mode === "explore" ? "active" : ""}"
            >
              <span aria-hidden="true">🔍</span>
              <span>${isEs ? "Explorar" : "Explore"}</span>
            </button>
            <button
              type="button"
              data-action="mode-quiz"
              class="kitchen-mode-btn ${mode === "quiz" ? "active" : ""}"
            >
              <span aria-hidden="true">🎯</span>
              <span>${isEs ? "Señálalo" : "Point & Find"}</span>
            </button>
            <button
              type="button"
              data-action="mode-list"
              class="kitchen-mode-btn ${mode === "list" ? "active" : ""}"
            >
              <span aria-hidden="true">📝</span>
              <span>${isEs ? "Modo Lista" : "List Mode"}</span>
            </button>
          </div>

          <div class="kitchen-progress-wrap">
            <span class="kitchen-progress-label">
              <strong>${
                mode === "list"
                  ? isEs
                    ? "En lista:"
                    : "Listed:"
                  : isEs
                    ? "Descubiertos:"
                    : "Discovered:"
              }</strong>
              <span class="badge badge-teal">${progressCount} / ${items.length}</span>
            </span>
            <div class="kitchen-progress-bar" aria-hidden="true">
              <div class="kitchen-progress-fill" style="width: ${pct}%;"></div>
            </div>
          </div>

          <div class="kitchen-toolbar-actions">
            <button
              type="button"
              data-action="toggle-autospeak"
              class="btn btn-light"
              aria-pressed="${autoSpeak ? "true" : "false"}"
              style="padding: 0.5rem 0.85rem; font-size: 0.84rem;"
            >
              <span aria-hidden="true">${autoSpeak ? "🔊" : "🔇"}</span>
              <span>${isEs ? (autoSpeak ? "Audio automático" : "Audio apagado") : autoSpeak ? "Auto-pronounce" : "Audio off"}</span>
            </button>
          </div>
        </div>

        <div class="kitchen-workspace">
          <div class="kitchen-stage-card">
            <div class="kitchen-stage-hint">
              <span aria-hidden="true">${mode === "quiz" ? "🎯" : mode === "list" ? "📝" : "✨"}</span>
              <span>${
                mode === "quiz"
                  ? isEs
                    ? `Señala con clic el ${itemNounEs} correcto dentro de la escena.`
                    : `Point to / click the matching ${itemNounEn} inside the scene.`
                  : mode === "list"
                    ? isEs
                      ? `Observa la escena y escribe los ${itemNounPluralEs} en inglés (o haz clic en uno para pedir pista).`
                      : `Observe the scene and list the ${itemNounPluralEn} in English (or click one to spotlight it).`
                    : isEs
                      ? `Haz clic en cualquier ${itemNounEs} ${inSceneEs} para aprender su nombre en inglés.`
                      : `Click any ${itemNounEn} ${inSceneEn} to learn its English word.`
              }</span>
            </div>
            <div class="kitchen-svg-wrap">
              ${buildSvg(itemAttrs, isEs)}
            </div>
          </div>

          <aside class="kitchen-inspector-card" aria-live="polite">
            ${renderInspector()}
          </aside>
        </div>

        <div class="kitchen-chips-section">
          <div class="kitchen-chips-header">
            <h4>${
              isEs
                ? `Lista de ${itemNounPluralEs} — ${sceneNameEs} (${items.length})`
                : `${sceneNameEn} ${capPluralEn} Checklist (${items.length})`
            }</h4>
            <span class="kitchen-chips-sub">${
              mode === "quiz"
                ? isEs
                  ? "Oculto durante el reto de señalar"
                  : "Hidden during Point & Find Challenge"
                : mode === "list"
                  ? isEs
                    ? "Se revelan conforme escribes cada nombre en tu lista"
                    : "Revealed as you type and list each name"
                  : isEs
                    ? "Haz clic en una palabra para señalarla en la escena"
                    : "Click a word to point to it in the scene"
            }</span>
          </div>
          <div class="kitchen-chips-grid">
            ${renderChips()}
          </div>
        </div>
      `;

      if (focusListInput && mode === "list") {
        const inputEl = document.getElementById(`${rootId}-list-input`);
        if (inputEl) inputEl.focus();
      }
    }

    function startQuiz() {
      mode = "quiz";
      selectedId = null;
      quizScore = 0;
      quizStreak = 0;
      quizFeedback = null;
      quizQueue = [...items];
      for (let i = quizQueue.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [quizQueue[i], quizQueue[j]] = [quizQueue[j], quizQueue[i]];
      }
      quizTarget = quizQueue.pop() || null;
      render();
      if (autoSpeak && quizTarget) speak(quizTarget.word);
    }

    function startListMode() {
      mode = "list";
      selectedId = null;
      listFeedback = null;
      listHintShownFor = null;
      render(true);
    }

    function handleListSubmit(rawValue) {
      const query = normalizeAnswer(rawValue);
      const isEs = lang() === "es";
      if (!query) return;

      let matchedItem = null;
      // Check currently spotlighted item first if it hasn't been listed yet
      if (selectedId && !isListed(selectedId)) {
        const focusedVariants = variantsMap.get(selectedId);
        if (focusedVariants && focusedVariants.has(query)) {
          matchedItem = itemMap.get(selectedId);
        }
      }

      if (!matchedItem) {
        for (const item of items) {
          const variants = variantsMap.get(item.id);
          if (variants && variants.has(query)) {
            matchedItem = item;
            break;
          }
        }
      }

      if (!matchedItem) {
        listFeedback = {
          type: "wrong",
          text: isEs
            ? `❌ No encontramos "${rawValue.trim()}" ${inSceneEs}. ¡Haz clic en un ${itemNounEs} si necesitas una pista!`
            : `❌ "${rawValue.trim()}" isn't one of the ${itemNounPluralEn} ${inSceneEn}. Click one if you want a hint!`,
        };
        render(true);
        return;
      }

      if (isListed(matchedItem.id)) {
        selectedId = matchedItem.id;
        listFeedback = {
          type: "correct",
          text: isEs
            ? `ℹ️ Ya habías anotado "${matchedItem.word}" (${matchedItem.es}) en tu lista.`
            : `ℹ️ You already listed "${matchedItem.word}"!`,
        };
        render(true);
        if (autoSpeak) speak(matchedItem.word);
        return;
      }

      listedIds.push(matchedItem.id);
      discoveredIds.add(matchedItem.id);
      selectedId = matchedItem.id;
      listHintShownFor = null;
      listFeedback = {
        type: "correct",
        text: isEs
          ? `✅ ¡Excelente! Agregaste "${matchedItem.word}" (${matchedItem.es}) — ${listedIds.length}/${items.length}.`
          : `✅ Great eye! Added "${matchedItem.word}" (${matchedItem.es}) — ${listedIds.length}/${items.length}.`,
      };
      render(listedIds.length < items.length);
      if (autoSpeak) speak(matchedItem.word);
    }

    function handleSelectObject(id) {
      const item = itemMap.get(id);
      if (!item) return;

      if (mode === "explore") {
        selectedId = id;
        discoveredIds.add(id);
        render();
        if (autoSpeak) speak(item.word);
        return;
      }

      if (mode === "list") {
        selectedId = id;
        listFeedback = null;
        if (isListed(id)) {
          render(true);
          if (autoSpeak) speak(item.word);
        } else {
          render(true);
        }
        return;
      }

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
            ? `❌ Ese ${itemNounEs} es "${item.word}" (${item.es}). ¡Intenta de nuevo!`
            : `❌ That's the "${item.word}". Try again!`,
        };
        render();
      }
    }

    function setupEvents() {
      const root = document.getElementById(rootId);
      if (!root) return;

      root.addEventListener("submit", (event) => {
        const form = event.target.closest("[data-scene-list-form]");
        if (!form) return;
        event.preventDefault();
        const inputEl = document.getElementById(`${rootId}-list-input`);
        if (inputEl) {
          handleListSubmit(inputEl.value);
        }
      });

      root.addEventListener("click", (event) => {
        const speakBtn = event.target.closest("[data-scene-speak]");
        if (speakBtn) {
          event.stopPropagation();
          const phrase = speakBtn.getAttribute("data-scene-speak");
          if (phrase) speak(phrase);
          return;
        }

        const actionBtn = event.target.closest("[data-action]");
        if (actionBtn) {
          const action = actionBtn.getAttribute("data-action");
          if (action === "mode-explore") {
            mode = "explore";
            quizFeedback = null;
            listFeedback = null;
            render();
          } else if (action === "mode-quiz" || action === "restart-quiz") {
            startQuiz();
          } else if (action === "mode-list") {
            startListMode();
          } else if (action === "reset-list") {
            listedIds.length = 0;
            selectedId = null;
            listFeedback = null;
            listHintShownFor = null;
            render(true);
          } else if (action === "list-hint" && selectedId) {
            listHintShownFor = selectedId;
            render(true);
          } else if (action === "skip-word" && quizTarget) {
            quizQueue.unshift(quizTarget);
            quizTarget = quizQueue.pop() || null;
            quizStreak = 0;
            quizFeedback = null;
            render();
            if (autoSpeak && quizTarget) speak(quizTarget.word);
          } else if (action === "toggle-autospeak") {
            autoSpeak = !autoSpeak;
            render(mode === "list");
          }
          return;
        }

        const chip = event.target.closest("[data-scene-chip]");
        if (chip && !chip.disabled) {
          const id = chip.getAttribute("data-scene-chip");
          if (id) handleSelectObject(id);
          return;
        }

        const hotspot = event.target.closest("[data-scene-id]");
        if (hotspot) {
          const id = hotspot.getAttribute("data-scene-id");
          if (id) handleSelectObject(id);
        }
      });

      root.addEventListener("keydown", (event) => {
        if (event.target && event.target.tagName === "INPUT") return;
        if (event.key === "Enter" || event.key === " ") {
          const hotspot = event.target.closest("[data-scene-id]");
          if (hotspot) {
            event.preventDefault();
            const id = hotspot.getAttribute("data-scene-id");
            if (id) handleSelectObject(id);
          }
        }
      });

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
  }

  window.LinguaVelaScene = { mount };
})();
