/**
 * LinguaVela — Reusable Interactive Vocabulary Scene Engine
 * Powers clickable SVG vocabulary rooms (Living Room, Bathroom, Bedroom, Gym, etc.).
 * Pure Vanilla JavaScript (ES6+).
 * Features:
 *   - Explore Mode (click object -> English word, IPA, Spanish, audio, example sentence)
 *   - Find-It Challenge Mode ("Click this object in the room" with score & streak)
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
      items,
      buildSvg,
    } = config;

    const itemMap = new Map(items.map((item) => [item.id, item]));

    let mode = "explore"; // "explore" | "quiz"
    let selectedId = null;
    let autoSpeak = true;
    const discoveredIds = new Set();

    let quizQueue = [];
    let quizTarget = null;
    let quizScore = 0;
    let quizStreak = 0;
    let quizFeedback = null;

    const lang = () => (document.documentElement.lang === "en" ? "en" : "es");
    const t = (obj) => (obj && obj[lang()] ? obj[lang()] : obj?.en || "");

    function itemAttrs(id) {
      const item = itemMap.get(id);
      const isEs = lang() === "es";
      const isSelected = selectedId === id;
      const isDiscovered = discoveredIds.has(id);
      const cls = [
        "kitchen-hotspot",
        isSelected ? "is-selected" : "",
        isDiscovered ? "is-discovered" : "",
      ]
        .filter(Boolean)
        .join(" ");
      const label =
        mode === "quiz"
          ? isEs
            ? `Objeto interactivo en ${sceneNameEs}`
            : `Interactive object in ${sceneNameEn}`
          : item
            ? `${item.word} (${item.es})`
            : id;
      return `class="${cls}" data-scene-id="${id}" tabindex="0" role="button" aria-label="${label}"`;
    }

    function renderInspector() {
      const isEs = lang() === "es";

      if (mode === "quiz") {
        if (!quizTarget) {
          return `
            <div class="kitchen-inspector-empty">
              <span class="kitchen-inspector-emoji" aria-hidden="true">🎉</span>
              <h3>${isEs ? `¡${sceneNameEs} completado!` : `${sceneNameEn} Completed!`}</h3>
              <p>${
                isEs
                  ? `Encontraste todos los objetos con una puntuación de <strong>${quizScore} / ${items.length}</strong>.`
                  : `You found all objects with a score of <strong>${quizScore} / ${items.length}</strong>.`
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
              <span class="badge badge-warm">${isEs ? "🎯 Reto: Encuéntralo" : "🎯 Find-It Challenge"}</span>
              <span class="kitchen-quiz-score">
                ${isEs ? "Aciertos:" : "Score:"} <strong>${quizScore}</strong> ·
                ${isEs ? "Racha:" : "Streak:"} <strong>${quizStreak}🔥</strong>
              </span>
            </div>

            <p class="kitchen-quiz-prompt-label">${isEs ? "Haz clic en el objeto dentro de la escena:" : "Click this object in the scene:"}</p>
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
                      ? `Restantes: ${quizQueue.length + 1} objetos`
                      : `Remaining: ${quizQueue.length + 1} objects`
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
          const isDiscovered = discoveredIds.has(item.id);
          const isSelected = selectedId === item.id;
          return `
            <button
              type="button"
              class="kitchen-chip ${isDiscovered ? "is-discovered" : ""} ${isSelected ? "is-selected" : ""}"
              data-scene-chip="${item.id}"
              ${mode === "quiz" ? "disabled" : ""}
              title="${isEs ? item.es : item.word}"
            >
              <span aria-hidden="true">${item.icon}</span>
              <span>${mode === "quiz" && !isDiscovered ? "???" : item.word}</span>
            </button>
          `;
        })
        .join("");
    }

    function render() {
      const root = document.getElementById(rootId);
      if (!root) return;

      const isEs = lang() === "es";
      const pct = Math.round((discoveredIds.size / items.length) * 100);

      if (badgeId) {
        const badgeEl = document.getElementById(badgeId);
        if (badgeEl) badgeEl.textContent = items.length;
      }

      root.innerHTML = `
        <div class="kitchen-toolbar">
          <div class="kitchen-mode-switch" role="group" aria-label="${isEs ? "Modo de práctica" : "Practice mode"}">
            <button
              type="button"
              data-action="mode-explore"
              class="kitchen-mode-btn ${mode === "explore" ? "active" : ""}"
            >
              <span aria-hidden="true">🔍</span>
              <span>${isEs ? "Modo Explorar" : "Explore Mode"}</span>
            </button>
            <button
              type="button"
              data-action="mode-quiz"
              class="kitchen-mode-btn ${mode === "quiz" ? "active" : ""}"
            >
              <span aria-hidden="true">🎯</span>
              <span>${isEs ? "Reto: Encuéntralo" : "Find-It Challenge"}</span>
            </button>
          </div>

          <div class="kitchen-progress-wrap">
            <span class="kitchen-progress-label">
              <strong>${isEs ? "Descubiertos:" : "Discovered:"}</strong>
              <span class="badge badge-teal">${discoveredIds.size} / ${items.length}</span>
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
              <span aria-hidden="true">${mode === "quiz" ? "🎯" : "✨"}</span>
              <span>${
                mode === "quiz"
                  ? isEs
                    ? "Haz clic en el objeto correcto dentro de la escena."
                    : "Click the matching object inside the scene."
                  : isEs
                    ? `Haz clic en cualquier objeto en ${sceneNameEs} para aprender su palabra en inglés.`
                    : `Click any object in the ${sceneNameEn} to learn its English word.`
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
                ? `Lista de objetos — ${sceneNameEs} (${items.length})`
                : `${sceneNameEn} Objects Checklist (${items.length})`
            }</h4>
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
      const root = document.getElementById(rootId);
      if (!root) return;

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
            render();
          } else if (action === "mode-quiz" || action === "restart-quiz") {
            startQuiz();
          } else if (action === "skip-word" && quizTarget) {
            quizQueue.unshift(quizTarget);
            quizTarget = quizQueue.pop() || null;
            quizStreak = 0;
            quizFeedback = null;
            render();
            if (autoSpeak && quizTarget) speak(quizTarget.word);
          } else if (action === "toggle-autospeak") {
            autoSpeak = !autoSpeak;
            render();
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
