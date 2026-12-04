/**
 * LinguaVela — Complete Grammar Curriculum Renderer (js/grammar-lessons.js)
 *
 * Renders the CEFR + School-Grade aligned Grammar Curriculum for each level (a0–c2).
 * Hooked into window.LinguaLevelSections so it appears on every level page
 * (both in "View All" and as its own dedicated "Grammar Curriculum" tab).
 */

(() => {
  "use strict";

  const STORAGE_KEY = "linguavela-grammar-curriculum-v1";
  const speechSupported = "speechSynthesis" in window;
  const stateByLevel = {};

  function getState(levelId) {
    if (!stateByLevel[levelId]) {
      stateByLevel[levelId] = {
        activeTopic: "all",
        quizAnswers: {},
      };
    }
    return stateByLevel[levelId];
  }

  function loadBest(levelId) {
    try {
      const all = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
      return all[levelId] || 0;
    } catch {
      return 0;
    }
  }

  function saveBest(levelId, score) {
    try {
      const all = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
      if (!all[levelId] || score > all[levelId]) {
        all[levelId] = score;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
      }
    } catch {
      // ignore storage errors
    }
  }

  function speak(text, rate = 0.88) {
    if (!speechSupported || !text) return;
    try {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      utt.lang = "en-US";
      utt.rate = rate;
      const voices = window.speechSynthesis.getVoices();
      const voice =
        voices.find((v) => v.lang === "en-US") ||
        voices.find((v) => v.lang && v.lang.startsWith("en"));
      if (voice) utt.voice = voice;
      window.speechSynthesis.speak(utt);
    } catch {
      // ignore
    }
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const isGlobalEn = () => document.documentElement.lang === "en";

  function L(levelId, es, en) {
    if (window.LinguaSpanglish) {
      return window.LinguaSpanglish.pair(es, en, levelId);
    }
    const useEn = isGlobalEn() || levelId === "c1" || levelId === "c2";
    return useEn ? en : es;
  }

  function T(levelId, obj) {
    if (!obj) return "";
    if (window.LinguaSpanglish && typeof obj === "object") {
      return window.LinguaSpanglish.resolve(obj, levelId);
    }
    if (typeof obj === "object") {
      const useEn = isGlobalEn() || levelId === "c1" || levelId === "c2";
      return (useEn ? obj.en : obj.es) || obj.en || obj.es || "";
    }
    return String(obj);
  }

  function renderSection(levelId) {
    const DATA = window.LINGUAVELA_GRAMMAR_CURRICULUM || {};
    const lvl = DATA[levelId];
    if (!lvl) return "";

    const st = getState(levelId);
    const lessons = lvl.lessons || [];
    const quiz = lvl.quiz || [];

    const filterBtns = [
      `<button type="button" class="btn ${st.activeTopic === "all" ? "btn-dark" : "btn-light"}" data-gc-filter="all" style="padding: 0.4rem 0.85rem; font-size: 0.85rem;">
        ${escapeHtml(L(levelId, `Todas (${lessons.length})`, `All (${lessons.length})`))}
      </button>`,
      ...lessons.map(
        (ls) => `
        <button type="button" class="btn ${st.activeTopic === ls.id ? "btn-dark" : "btn-light"}" data-gc-filter="${escapeHtml(ls.id)}" style="padding: 0.4rem 0.85rem; font-size: 0.85rem;">
          ${escapeHtml(T(levelId, ls.tag))}
        </button>`
      ),
    ].join("");

    const visibleLessons =
      st.activeTopic === "all"
        ? lessons
        : lessons.filter((ls) => ls.id === st.activeTopic);

    const cardsHtml = visibleLessons
      .map((ls) => {
        const examplesHtml = (ls.examples || [])
          .map(
            (ex) => `
            <li style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; flex-wrap: wrap; padding: 0.45rem 0; border-bottom: 1px dashed var(--border-subtle);">
              <div>
                <strong lang="en" style="color: var(--text-primary);">${escapeHtml(ex.en)}</strong>
                <div style="font-size: 0.88rem; color: var(--text-secondary);">${escapeHtml(ex.es)}</div>
              </div>
              <button type="button" class="btn btn-light" data-gc-speak="${escapeHtml(ex.en)}" style="padding: 0.3rem 0.7rem; font-size: 0.82rem;" aria-label="Listen">
                🔊 ${escapeHtml(L(levelId, "Escuchar", "Listen"))}
              </button>
            </li>`
          )
          .join("");

        const mistakeHtml = ls.mistake
          ? `
            <div style="margin-top: 0.9rem; padding: 0.75rem 0.95rem; border-radius: 10px; background: var(--bg-pill); border: 1px solid var(--border-strong); font-size: 0.9rem; display: grid; gap: 0.35rem;">
              <div><span style="color: #dc2626; font-weight: 700;">✕ ${escapeHtml(L(levelId, "Evita:", "Avoid:"))}</span> <span lang="en">${escapeHtml(ls.mistake.bad)}</span></div>
              <div><span style="color: #16a34a; font-weight: 700;">✓ ${escapeHtml(L(levelId, "Correcto:", "Correct:"))}</span> <strong lang="en">${escapeHtml(ls.mistake.good)}</strong></div>
            </div>`
          : "";

        return `
          <article class="card" style="padding: 1.35rem; border: 1px solid var(--border-strong); margin-bottom: 1rem;">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 0.5rem;">
              <h3 style="margin: 0; font-size: 1.15rem; color: var(--text-primary);">${escapeHtml(T(levelId, ls.title))}</h3>
              <span class="badge badge-teal">${escapeHtml(T(levelId, ls.tag))}</span>
            </div>
            <div style="margin: 0.5rem 0 0.75rem; padding: 0.55rem 0.85rem; border-radius: 8px; background: var(--bg-subtle, rgba(127,127,127,0.08)); font-family: 'JetBrains Mono', monospace; font-size: 0.86rem; overflow-x: auto;">
              ${escapeHtml(ls.formula)}
            </div>
            <p style="margin: 0 0 0.75rem; color: var(--text-secondary); line-height: 1.55;">
              ${escapeHtml(T(levelId, ls.explanation))}
            </p>
            <ul style="list-style: none; padding: 0; margin: 0;">
              ${examplesHtml}
            </ul>
            ${mistakeHtml}
          </article>`;
      })
      .join("");

    const LETTER_LABELS = ["A", "B", "C", "D"];
    const correctCount = Object.values(st.quizAnswers).filter((a) => a.correct).length;
    const best = loadBest(levelId);

    const quizHtml = quiz.length
      ? `
        <div class="lesson-quiz" style="margin-top: 1.5rem;">
          <div class="quiz-header">
            <div>
              <span class="card-eyebrow">${escapeHtml(L(levelId, "COMPROBACIÓN DE GRAMÁTICA", "GRAMMAR CHECK"))}</span>
              <h3 class="quiz-title">${escapeHtml(L(levelId, "Mini-Evaluación del Nivel", "Level Grammar Check"))}</h3>
            </div>
            <div class="quiz-score" aria-live="polite">
              <span class="badge badge-teal">${escapeHtml(L(levelId, "Correctas", "Correct"))}: ${correctCount} / ${quiz.length}</span>
              <span class="badge badge-neutral">${escapeHtml(L(levelId, "Mejor", "Best"))}: ${best} / ${quiz.length}</span>
            </div>
          </div>
          <ol class="quiz-list">
            ${quiz
              .map((q, qIdx) => {
                const ans = st.quizAnswers[qIdx];
                const opts = q.options
                  .map((opt, oIdx) => {
                    let cls = "option-btn";
                    if (ans && ans.picked === oIdx) {
                      cls += ans.correct ? " selected-correct" : " selected-wrong";
                    }
                    return `
                      <button type="button" class="${cls}" data-gc-q="${qIdx}" data-gc-opt="${oIdx}">
                        <span class="option-letter" aria-hidden="true">${LETTER_LABELS[oIdx]}</span>
                        <span>${escapeHtml(T(levelId, opt))}</span>
                      </button>`;
                  })
                  .join("");

                let fb = "";
                if (ans) {
                  fb = ans.correct
                    ? `<div class="feedback-banner visible success" role="status">✓ ${escapeHtml(T(levelId, q.feedback))}</div>`
                    : `<div class="feedback-banner visible error" role="status">✕ ${escapeHtml(L(levelId, "Aún no. Revisa la regla arriba e inténtalo de nuevo.", "Not quite. Review the rule above and try again."))}</div>`;
                }

                return `
                  <li class="quiz-item">
                    <p class="quiz-prompt"><span class="quiz-num">${qIdx + 1}</span>${escapeHtml(T(levelId, q.prompt))}</p>
                    <div class="options-list" role="group">${opts}</div>
                    ${fb}
                  </li>`;
              })
              .join("")}
          </ol>
          <button type="button" class="btn btn-light" data-gc-reset="true" style="margin-top: 0.85rem;">
            ↺ ${escapeHtml(L(levelId, "Reiniciar comprobación", "Reset check"))}
          </button>
        </div>`
      : "";

    return `
      <section id="grammar-curriculum-section" class="lesson-section" style="margin-bottom: 2.5rem;">
        <div class="card lesson-card">
          <header class="lesson-card-header">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; flex-wrap: wrap;">
              <span class="card-eyebrow">${escapeHtml(L(levelId, "CURRÍCULO COMPLETO DE GRAMÁTICA • GUÍA POR GRADOS", "COMPLETE GRAMMAR CURRICULUM • GRADE-ALIGNED GUIDE"))}</span>
              <span class="badge badge-warm">${escapeHtml(T(levelId, lvl.gradeLabel))}</span>
            </div>
            <h2 class="theory-title" style="margin-top: 0.5rem;">${escapeHtml(T(levelId, lvl.title))}</h2>
            <p class="theory-explanation">${escapeHtml(T(levelId, lvl.subtitle))}</p>
          </header>

          <div style="display: flex; flex-wrap: wrap; gap: 0.45rem; margin-bottom: 1.25rem;" role="group" aria-label="${escapeHtml(L(levelId, "Filtrar temas de gramática", "Filter grammar topics"))}">
            ${filterBtns}
          </div>

          <div class="grammar-curriculum-list">
            ${cardsHtml}
          </div>

          ${quizHtml}
        </div>
      </section>
    `;
  }

  function handleClick(event, levelId, rerender) {
    const DATA = window.LINGUAVELA_GRAMMAR_CURRICULUM || {};
    const lvl = DATA[levelId];
    if (!lvl) return false;
    const st = getState(levelId);

    const speakEl = event.target.closest("[data-gc-speak]");
    if (speakEl) {
      speak(speakEl.getAttribute("data-gc-speak"), 0.88);
      return true;
    }

    const filterEl = event.target.closest("[data-gc-filter]");
    if (filterEl) {
      st.activeTopic = filterEl.getAttribute("data-gc-filter") || "all";
      if (typeof rerender === "function") rerender();
      return true;
    }

    const optEl = event.target.closest("[data-gc-q][data-gc-opt]");
    if (optEl) {
      const qIdx = Number(optEl.getAttribute("data-gc-q"));
      const picked = Number(optEl.getAttribute("data-gc-opt"));
      const q = (lvl.quiz || [])[qIdx];
      if (!q) return true;
      const correct = picked === q.correct;
      st.quizAnswers[qIdx] = { picked, correct };
      const score = Object.values(st.quizAnswers).filter((a) => a.correct).length;
      saveBest(levelId, score);
      if (typeof rerender === "function") rerender();
      return true;
    }

    if (event.target.closest("[data-gc-reset]")) {
      st.quizAnswers = {};
      if (typeof rerender === "function") rerender();
      return true;
    }

    return false;
  }

  window.LinguaGrammarLessons = {
    renderSection,
    handleClick,
  };
})();
