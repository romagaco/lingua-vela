/**
 * LinguaVela — Professional English Level & Diagnostic Exams Engine (js/exams.js)
 *
 * Features:
 *   - Draws a balanced random sample per level from the 49-item bank on every run
 *   - Shuffles both question sequence and MCQ option order (Fisher-Yates)
 *   - Presents one question at a time with live timer & question navigator dots
 *   - 3 Assessment Modes:
 *       1. Standard Placement Assessment (14 items, 2 per level a0–c2)
 *       2. Quick Level Check (7 items, 1 per level a0–c2)
 *       3. Error Detection Focus (10 randomized proofreading items)
 *   - Measures CEFR level (Pre-A1 to C2), Crew Rank, and School Grade Equivalent
 *   - Generates an executive Resume of Strengths & Points of Development
 */

(() => {
  "use strict";

  const root = document.getElementById("exams-root");
  if (!root) return;

  const DATA = window.LINGUAVELA_EXAMS_DATA;
  if (!DATA) return;

  const STORAGE_KEY = "linguavela-exams-v1";
  const speechSupported = "speechSynthesis" in window;

  const state = {
    phase: "intro", // "intro" | "active" | "results"
    mode: "full", // "full" | "quick" | "error_focus"
    items: [],
    currentIdx: 0,
    answers: {}, // { [questionId]: value }
    startedAt: 0,
    elapsedSec: 0,
    timerId: null,
    report: null,
  };

  const lang = () => (document.documentElement.lang === "en" ? "en" : "es");
  const L = (es, en) => (lang() === "en" ? en : es);
  const T = (obj) =>
    obj && typeof obj === "object"
      ? obj[lang()] || obj.en || obj.es || ""
      : String(obj || "");

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function prepareQuestion(rawQ) {
    if (
      (rawQ.type === "mcq" || rawQ.type === "reading" || rawQ.type === "listening") &&
      Array.isArray(rawQ.options)
    ) {
      const indexed = rawQ.options.map((text, idx) => ({
        text,
        isCorrect: idx === rawQ.correct,
      }));
      const shuffled = shuffleArray(indexed);
      return {
        ...rawQ,
        options: shuffled.map((o) => o.text),
        correct: shuffled.findIndex((o) => o.isCorrect),
      };
    }
    return { ...rawQ };
  }

  function buildSessionItems(mode) {
    let selected = [];
    if (mode === "error_focus") {
      const errorPool = DATA.questions.filter((q) => q.type === "error");
      selected = shuffleArray(errorPool).slice(0, 10);
    } else {
      const perLevel = mode === "quick" ? 1 : 2;
      for (const lvl of DATA.levelOrder) {
        const pool = DATA.questions.filter((q) => q.level === lvl);
        // Prefer at least one error-spotting or non-MCQ item when picking 2 per level
        const picked = shuffleArray(pool).slice(0, perLevel);
        selected.push(...picked);
      }
      selected = shuffleArray(selected);
    }
    return selected.map(prepareQuestion);
  }

  function formatTime(totalSec) {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function startTimer() {
    stopTimer();
    state.startedAt = Date.now();
    state.elapsedSec = 0;
    state.timerId = window.setInterval(() => {
      if (state.phase !== "active") return;
      state.elapsedSec = Math.floor((Date.now() - state.startedAt) / 1000);
      const timerEl = document.getElementById("exam-live-timer");
      if (timerEl) timerEl.textContent = formatTime(state.elapsedSec);
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function speak(text, rate = 0.9) {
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

  function loadHistory() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null;
    } catch {
      return null;
    }
  }

  function saveHistory(report) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          level: report.measuredLevel,
          scorePct: report.overallPct,
          correct: report.totalCorrect,
          total: report.totalQuestions,
          elapsedSec: report.elapsedSec,
          mode: state.mode,
          date: new Date().toISOString().slice(0, 10),
        })
      );
    } catch {
      // ignore
    }
  }

  function normalizeText(val) {
    return String(val || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
  }

  function isAnswerCorrect(q, userVal) {
    if (userVal === undefined || userVal === null || userVal === "") return false;
    if (q.type === "mcq" || q.type === "reading" || q.type === "listening") {
      return Number(userVal) === q.correct;
    }
    if (q.type === "error") {
      return Number(userVal) === q.errorIdx;
    }
    if (q.type === "fill") {
      const norm = normalizeText(userVal);
      return (q.acceptableAnswers || []).some((a) => normalizeText(a) === norm);
    }
    return false;
  }

  function formatUserAnswer(q, userVal) {
    if (userVal === undefined || userVal === null || userVal === "") {
      return L("Sin respuesta", "No answer");
    }
    if (q.type === "mcq" || q.type === "reading" || q.type === "listening") {
      return q.options[Number(userVal)] || L("Sin respuesta", "No answer");
    }
    if (q.type === "error") {
      return q.segments[Number(userVal)] || L("Sin respuesta", "No answer");
    }
    return String(userVal);
  }

  function formatCorrectAnswer(q) {
    if (q.type === "mcq" || q.type === "reading" || q.type === "listening") {
      return q.options[q.correct];
    }
    if (q.type === "error") {
      return `${q.segments[q.errorIdx]} → ${q.correction}`;
    }
    if (q.type === "fill") {
      return (q.acceptableAnswers || [])[0] || "";
    }
    return "";
  }

  function computeReport() {
    stopTimer();
    const levelStats = {};
    for (const lvl of DATA.levelOrder) {
      levelStats[lvl] = { total: 0, correct: 0 };
    }

    const domainStats = {};
    for (const dom of Object.keys(DATA.domains)) {
      domainStats[dom] = { total: 0, correct: 0 };
    }

    const details = state.items.map((q) => {
      const userVal = state.answers[q.id];
      const correct = isAnswerCorrect(q, userVal);
      levelStats[q.level].total += 1;
      if (correct) levelStats[q.level].correct += 1;
      domainStats[q.domain].total += 1;
      if (correct) domainStats[q.domain].correct += 1;
      return { q, userVal, correct };
    });

    const totalQuestions = details.length;
    const totalCorrect = details.filter((d) => d.correct).length;
    const overallPct = totalQuestions
      ? Math.round((totalCorrect / totalQuestions) * 100)
      : 0;

    let weightedPoints = 0;
    let maxWeighted = 0;
    DATA.levelOrder.forEach((lvl, idx) => {
      const weight = idx + 1;
      const st = levelStats[lvl];
      if (st.total > 0) {
        weightedPoints += (st.correct / st.total) * weight;
        maxWeighted += weight;
      }
    });

    const ratio = maxWeighted > 0 ? weightedPoints / maxWeighted : 0;
    let measuredLevel = "a0";
    if (ratio >= 0.86) measuredLevel = "c2";
    else if (ratio >= 0.72) measuredLevel = "c1";
    else if (ratio >= 0.57) measuredLevel = "b2";
    else if (ratio >= 0.43) measuredLevel = "b1";
    else if (ratio >= 0.29) measuredLevel = "a2";
    else if (ratio >= 0.15) measuredLevel = "a1";

    const activeDomains = Object.entries(domainStats)
      .filter(([, st]) => st.total > 0)
      .map(([id, st]) => ({
        id,
        ...st,
        pct: Math.round((st.correct / st.total) * 100),
      }))
      .sort((a, b) => b.pct - a.pct);

    const strengths = activeDomains.filter((d) => d.pct >= 65);
    if (strengths.length === 0 && activeDomains.length > 0) {
      strengths.push(activeDomains[0]);
    }

    const developments = activeDomains
      .filter((d) => d.pct < 75)
      .sort((a, b) => a.pct - b.pct);

    const report = {
      measuredLevel,
      totalCorrect,
      totalQuestions,
      overallPct,
      elapsedSec: state.elapsedSec,
      levelStats,
      activeDomains,
      strengths,
      developments,
      details,
    };

    saveHistory(report);
    return report;
  }

  function startExam(mode) {
    state.mode = mode;
    state.items = buildSessionItems(mode);
    state.currentIdx = 0;
    state.answers = {};
    state.report = null;
    state.phase = "active";
    startTimer();
    render();
  }

  /* ==========================================================================
     Renderers
     ========================================================================== */

  function renderIntro() {
    const history = loadHistory();
    const totalBank = DATA.questions.length;
    const errorCount = DATA.questions.filter((q) => q.type === "error").length;

    const historyCard = history
      ? (() => {
          const info = DATA.levels[history.level] || DATA.levels.a0;
          return `
            <div class="card" style="margin-bottom: 1.5rem; padding: 1.15rem 1.4rem; border: 1px solid var(--border-strong); display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap;">
              <div>
                <span class="badge badge-teal">${escapeHtml(L("Último Resultado Guardado", "Latest Saved Assessment"))} · ${escapeHtml(history.date)}</span>
                <p style="margin: 0.45rem 0 0; font-weight: 700; color: var(--text-primary); font-size: 1.02rem;">
                  ${info.badge} ${escapeHtml(info.cefr)} — ${escapeHtml(lang() === "en" ? info.rankEn : info.rankEs)}
                  <span style="font-weight: 500; color: var(--text-secondary);">(${history.correct}/${history.total} · ${history.scorePct}%)</span>
                </p>
              </div>
              <a href="${escapeHtml(info.lessonHref)}" class="btn btn-light">
                ${escapeHtml(L("Estudiar mi nivel →", "Study my level →"))}
              </a>
            </div>`;
        })()
      : "";

    return `
      ${historyCard}

      <div class="card" style="padding: 1.15rem 1.4rem; margin-bottom: 1.5rem; border: 1px solid var(--border-strong); display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap;">
        <div style="display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap;">
          <span class="badge badge-teal">🔀 ${escapeHtml(L("Banco Aleatorio Dinámico", "Dynamic Randomized Bank"))}</span>
          <span style="font-size: 0.94rem; color: var(--text-secondary);">
            ${escapeHtml(
              L(
                `${totalBank} reactivos (${errorCount} de detección de errores). Cada intento mezcla preguntas y opciones para evaluar tu inglés real, no tu memoria.`,
                `${totalBank}-item pool (${errorCount} error-detection items). Every attempt shuffles questions and options to test real proficiency, not memorization.`
              )
            )}
          </span>
        </div>
      </div>

      <div class="hub-grid" style="grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); margin-bottom: 2rem;">
        <article class="card lesson-card" style="display: flex; flex-direction: column; justify-content: space-between; gap: 1rem; border-top: 4px solid var(--accent, #0d9488);">
          <div>
            <span class="badge badge-warm">${escapeHtml(L("CERTIFICACIÓN • 14 ÍTEMS", "PLACEMENT • 14 ITEMS"))}</span>
            <h2 class="theory-title" style="margin-top: 0.65rem;">${escapeHtml(L("Evaluación Completa de Nivel", "Standard Placement Exam"))}</h2>
            <p class="theory-explanation">
              ${escapeHtml(
                L(
                  "Selecciona aleatoriamente 2 reactivos por cada nivel CEFR (Pre-A1 → C2) combinando gramática, detección de errores, completar espacios, lectura y audio.",
                  "Randomly draws 2 balanced items per CEFR tier (Pre-A1 → C2) across grammar, error detection, cloze, reading, and listening."
                )
              )}
            </p>
          </div>
          <button type="button" class="btn btn-dark" data-exam-start="full">
            🚀 ${escapeHtml(L("Iniciar Evaluación (14)", "Start Placement Exam (14)"))}
          </button>
        </article>

        <article class="card lesson-card" style="display: flex; flex-direction: column; justify-content: space-between; gap: 1rem;">
          <div>
            <span class="badge badge-teal">${escapeHtml(L("DIAGNÓSTICO ÁGIL • 7 ÍTEMS", "QUICK CHECK • 7 ITEMS"))}</span>
            <h2 class="theory-title" style="margin-top: 0.65rem;">${escapeHtml(L("Chequeo Rápido de Nivel", "Quick Level Check"))}</h2>
            <p class="theory-explanation">
              ${escapeHtml(
                L(
                  "1 pregunta aleatoria por cada nivel (Pre-A1 → C2) para estimar tu rango en menos de 3 minutos.",
                  "1 randomized item per CEFR level (Pre-A1 → C2) to estimate your level in under 3 minutes."
                )
              )}
            </p>
          </div>
          <button type="button" class="btn btn-primary" data-exam-start="quick">
            ⚡ ${escapeHtml(L("Iniciar Chequeo Rápido (7)", "Start Quick Check (7)"))}
          </button>
        </article>

        <article class="card lesson-card" style="display: flex; flex-direction: column; justify-content: space-between; gap: 1rem;">
          <div>
            <span class="badge badge-neutral">${escapeHtml(L("ESPECIALIZADO • 10 ÍTEMS", "PROOFREADING • 10 ITEMS"))}</span>
            <h2 class="theory-title" style="margin-top: 0.65rem;">${escapeHtml(L("Examen de Detección de Errores", "Error Detection Challenge"))}</h2>
            <p class="theory-explanation">
              ${escapeHtml(
                L(
                  "10 oraciones reales seleccionadas al azar para identificar errores de tiempos, preposiciones, paralelismo, caso pronominal y estilo.",
                  "10 randomized sentences testing your ability to pinpoint tense, preposition, parallelism, pronoun case, and style errors."
                )
              )}
            </p>
          </div>
          <button type="button" class="btn btn-light" data-exam-start="error_focus">
            🔍 ${escapeHtml(L("Iniciar Detección de Errores (10)", "Start Error Challenge (10)"))}
          </button>
        </article>
      </div>
    `;
  }

  function renderActive() {
    const q = state.items[state.currentIdx];
    const total = state.items.length;
    const answeredCount = state.items.filter((it) => {
      const v = state.answers[it.id];
      return v !== undefined && v !== null && v !== "";
    }).length;
    const pct = Math.round(((state.currentIdx + 1) / total) * 100);
    const domainMeta = DATA.domains[q.domain];
    const userVal = state.answers[q.id];

    const typeBadges = {
      mcq: L("Opción Múltiple", "Multiple Choice"),
      fill: L("Completar Espacio", "Cloze Fill-in"),
      error: L("Detectar el Error", "Error Detection"),
      reading: L("Comprensión de Lectura", "Reading Comprehension"),
      listening: L("Comprensión Auditiva", "Listening Comprehension"),
    };

    const stepperDots = state.items
      .map((it, idx) => {
        const isCurrent = idx === state.currentIdx;
        const val = state.answers[it.id];
        const isAnswered = val !== undefined && val !== null && val !== "";
        const cls = [
          "exercise-step-btn",
          isCurrent ? "active" : "",
          isAnswered ? "completed" : "",
        ]
          .filter(Boolean)
          .join(" ");
        return `<button type="button" class="${cls}" data-exam-jump="${idx}" aria-label="Item ${idx + 1}">${idx + 1}</button>`;
      })
      .join("");

    let bodyHtml = "";

    if (q.type === "reading") {
      bodyHtml += `
        <div style="padding: 1.05rem 1.25rem; border-radius: 10px; background: var(--bg-pill); border: 1px solid var(--border-strong); margin-bottom: 1.1rem; line-height: 1.65; font-size: 1rem;" lang="en">
          ${escapeHtml(q.passage)}
        </div>`;
    }

    if (q.type === "listening") {
      bodyHtml += `
        <div style="display: flex; gap: 0.65rem; flex-wrap: wrap; margin-bottom: 1.1rem; padding: 0.9rem 1rem; border-radius: 10px; background: var(--bg-pill); border: 1px solid var(--border-strong);">
          <button type="button" class="btn btn-dark" data-exam-speak="${escapeHtml(q.audioText)}" data-rate="0.95">
            🔊 ${escapeHtml(L("Escuchar Audio (1.0x)", "Play Audio (1.0x)"))}
          </button>
          <button type="button" class="btn btn-light" data-exam-speak="${escapeHtml(q.audioText)}" data-rate="0.72">
            🐢 ${escapeHtml(L("Velocidad Lenta (0.75x)", "Slow Speed (0.75x)"))}
          </button>
        </div>`;
    }

    if (q.type === "mcq" || q.type === "reading" || q.type === "listening") {
      const LETTERS = ["A", "B", "C", "D"];
      bodyHtml += `
        <div class="options-list" role="group" aria-label="${escapeHtml(L("Opciones", "Options"))}">
          ${q.options
            .map((opt, idx) => {
              const selected = userVal !== undefined && Number(userVal) === idx;
              return `
                <button
                  type="button"
                  class="option-btn ${selected ? "selected-correct" : ""}"
                  data-exam-opt="${idx}"
                  style="${selected ? "border-color: var(--accent, #0d9488); box-shadow: 0 0 0 2px rgba(13,148,136,0.2);" : ""}"
                >
                  <span class="option-letter" aria-hidden="true">${LETTERS[idx]}</span>
                  <span lang="en">${escapeHtml(opt)}</span>
                </button>`;
            })
            .join("")}
        </div>`;
    } else if (q.type === "error") {
      bodyHtml += `
        <div class="proofread-message-card" style="margin: 0.5rem 0 0.75rem;">
          <p class="proofread-prompt-hint">👆 ${escapeHtml(L("Haz clic directamente en la palabra o frase incorrecta:", "Click directly on the flawed word or phrase:"))}</p>
          <div class="proofread-prose">
            ${q.segments
              .map((seg, sIdx) => {
                const isPicked = userVal !== undefined && Number(userVal) === sIdx;
                return `
                  <button
                    type="button"
                    class="proofread-token ${isPicked ? "is-spotted" : ""}"
                    data-exam-seg="${sIdx}"
                    lang="en"
                  >${escapeHtml(seg)}</button>`;
              })
              .join(" ")}
          </div>
        </div>`;
    } else if (q.type === "fill") {
      bodyHtml += `
        <div style="display: flex; align-items: center; gap: 0.55rem; flex-wrap: wrap; font-size: 1.1rem; margin: 0.75rem 0; padding: 1rem 1.15rem; border-radius: 10px; background: var(--bg-pill); border: 1px solid var(--border-strong);">
          <span lang="en">${escapeHtml(q.sentenceBefore)}</span>
          <input
            type="text"
            id="exam-fill-input"
            class="scene-list-input"
            style="width: 175px; display: inline-block;"
            value="${escapeHtml(userVal || "")}"
            placeholder="${escapeHtml(q.placeholder || "")}"
            autocomplete="off"
            lang="en"
          />
          <span lang="en">${escapeHtml(q.sentenceAfter)}</span>
        </div>`;
    }

    const isLast = state.currentIdx >= total - 1;

    return `
      <article class="card lesson-card">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; flex-wrap: wrap; padding-bottom: 0.85rem; border-bottom: 1px solid var(--border-subtle); margin-bottom: 0.9rem;">
          <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; align-items: center;">
            <span class="badge badge-teal">${escapeHtml(L(`Ítem ${state.currentIdx + 1} de ${total}`, `Item ${state.currentIdx + 1} of ${total}`))}</span>
            <span class="badge badge-warm">${escapeHtml(typeBadges[q.type])}</span>
            <span class="badge badge-neutral">${escapeHtml(T(domainMeta))}</span>
          </div>
          <div style="display: flex; align-items: center; gap: 0.9rem; font-size: 0.88rem; color: var(--text-secondary); font-family: 'JetBrains Mono', monospace;">
            <span>${escapeHtml(L("Respondidas", "Answered"))}: ${answeredCount}/${total}</span>
            <span>⏱ <strong id="exam-live-timer">${formatTime(state.elapsedSec)}</strong></span>
          </div>
        </div>

        <div class="kitchen-progress-bar" aria-hidden="true" style="margin-bottom: 0.9rem;">
          <div class="kitchen-progress-fill" style="width: ${pct}%;"></div>
        </div>

        <div class="exercise-stepper extra-stepper" style="margin-bottom: 1.15rem;" role="navigation" aria-label="${escapeHtml(L("Navegador de preguntas", "Question navigator"))}">
          ${stepperDots}
        </div>

        <h2 class="theory-title" style="font-size: 1.24rem; margin-bottom: 1rem;">${escapeHtml(T(q.prompt))}</h2>

        ${bodyHtml}

        <div class="dnd-actions-row" style="margin-top: 1.65rem; display: flex; justify-content: space-between; gap: 0.75rem; flex-wrap: wrap; padding-top: 1rem; border-top: 1px solid var(--border-subtle);">
          <button type="button" class="btn btn-light" data-exam-prev="true" ${state.currentIdx === 0 ? "disabled" : ""}>
            ← ${escapeHtml(L("Anterior", "Previous"))}
          </button>

          <div style="display: flex; gap: 0.65rem; flex-wrap: wrap;">
            ${
              !isLast
                ? `<button type="button" class="btn btn-dark" data-exam-next="true">
                    ${escapeHtml(L("Siguiente →", "Next →"))}
                  </button>`
                : ""
            }
            <button type="button" class="btn ${isLast ? "btn-dark" : "btn-primary"}" data-exam-finish="true">
              ✓ ${escapeHtml(L("Finalizar y Evaluar", "Finish & Grade Exam"))}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderResults() {
    const r = state.report;
    const lvlInfo = DATA.levels[r.measuredLevel] || DATA.levels.a0;

    const levelBarsHtml = DATA.levelOrder
      .map((lvl) => {
        const st = r.levelStats[lvl];
        if (!st || st.total === 0) return "";
        const pct = Math.round((st.correct / st.total) * 100);
        const info = DATA.levels[lvl];
        return `
          <div style="display: grid; grid-template-columns: 115px 1fr 70px; align-items: center; gap: 0.75rem; margin-bottom: 0.6rem;">
            <span style="font-weight: 600; font-size: 0.9rem;">${info.badge} ${info.cefr}</span>
            <div class="kitchen-progress-bar" style="height: 10px;"><div class="kitchen-progress-fill" style="width: ${pct}%;"></div></div>
            <span style="font-size: 0.85rem; text-align: right; color: var(--text-secondary);">${st.correct}/${st.total} (${pct}%)</span>
          </div>`;
      })
      .join("");

    const domainBarsHtml = r.activeDomains
      .map((d) => {
        const meta = DATA.domains[d.id];
        return `
          <div style="display: grid; grid-template-columns: 195px 1fr 70px; align-items: center; gap: 0.75rem; margin-bottom: 0.6rem;">
            <span style="font-weight: 600; font-size: 0.9rem;">${escapeHtml(T(meta))}</span>
            <div class="kitchen-progress-bar" style="height: 10px;"><div class="kitchen-progress-fill" style="width: ${d.pct}%;"></div></div>
            <span style="font-size: 0.85rem; text-align: right; color: var(--text-secondary);">${d.correct}/${d.total} (${d.pct}%)</span>
          </div>`;
      })
      .join("");

    const strengthsHtml = r.strengths
      .map((d) => {
        const meta = DATA.domains[d.id];
        return `<li style="margin-bottom: 0.45rem;"><strong>${escapeHtml(T(meta))} (${d.pct}%):</strong> ${escapeHtml(
          L("Sólido desempeño en esta competencia.", "Strong command demonstrated in this skill area.")
        )}</li>`;
      })
      .join("");

    const devHtml = r.developments.length
      ? r.developments
          .map((d) => {
            const meta = DATA.domains[d.id];
            const tip = lang() === "en" ? meta.tipEn : meta.tipEs;
            return `
              <li style="margin-bottom: 0.55rem;">
                <strong>${escapeHtml(T(meta))} (${d.pct}%):</strong> ${escapeHtml(tip)}
                <a href="${escapeHtml(meta.practiceHref)}" style="margin-left: 0.35rem; font-weight: 600;">
                  ${escapeHtml(L("Practicar →", "Practice →"))}
                </a>
              </li>`;
          })
          .join("")
      : `<li>${escapeHtml(
          L(
            "¡Excelente equilibrio en todas las áreas! Continúa al siguiente rango para seguir avanzando.",
            "Excellent balance across all skill areas! Advance to the next rank to keep growing."
          )
        )}</li>`;

    const reviewHtml = r.details
      .map((item, idx) => {
        const { q, userVal, correct } = item;
        const lvl = DATA.levels[q.level];
        return `
          <div style="padding: 0.9rem 1.05rem; border-radius: 10px; border: 1px solid var(--border-strong); margin-bottom: 0.65rem; background: var(--bg-pill);">
            <div style="display: flex; justify-content: space-between; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 0.35rem;">
              <strong>#${idx + 1} · ${lvl.cefr} · ${escapeHtml(T(DATA.domains[q.domain]))}</strong>
              <span class="badge ${correct ? "badge-teal" : "badge-warm"}">${correct ? L("✓ Correcta", "✓ Correct") : L("✕ Por mejorar", "✕ Needs review")}</span>
            </div>
            <p style="margin: 0 0 0.35rem;">${escapeHtml(T(q.prompt))}</p>
            <div style="font-size: 0.88rem;">
              <span>${escapeHtml(L("Tu respuesta:", "Your answer:"))} <strong lang="en">${escapeHtml(formatUserAnswer(q, userVal))}</strong></span>
              ${
                !correct
                  ? ` · <span style="color: #16a34a;">${escapeHtml(L("Correcta:", "Correct:"))} <strong lang="en">${escapeHtml(formatCorrectAnswer(q))}</strong></span>`
                  : ""
              }
            </div>
            <p style="margin: 0.35rem 0 0; font-size: 0.86rem; color: var(--text-secondary);">${escapeHtml(T(q.explanation))}</p>
          </div>`;
      })
      .join("");

    return `
      <article class="card lesson-card" style="margin-bottom: 1.5rem; border-top: 4px solid var(--accent, #0d9488);">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.75rem; flex-wrap: wrap;">
          <span class="card-eyebrow">${escapeHtml(L("INFORME OFICIAL DE DIAGNÓSTICO", "OFFICIAL DIAGNOSTIC REPORT"))}</span>
          <span class="badge badge-neutral" style="font-family: 'JetBrains Mono', monospace;">⏱ ${formatTime(r.elapsedSec)}</span>
        </div>

        <div style="display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; margin-top: 0.6rem;">
          <div>
            <h2 class="theory-title" style="margin: 0;">
              ${lvlInfo.badge} ${escapeHtml(L("Nivel Medido:", "Measured Level:"))} ${escapeHtml(lvlInfo.cefr)} — ${escapeHtml(lang() === "en" ? lvlInfo.rankEn : lvlInfo.rankEs)}
            </h2>
            <p style="margin: 0.4rem 0 0; color: var(--text-secondary);">
              <strong>${escapeHtml(T(lvlInfo.grades))}</strong> · ${escapeHtml(T(lvlInfo.summary))}
            </p>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 2rem; font-weight: 800; color: var(--text-primary);">${r.overallPct}%</div>
            <div style="font-size: 0.88rem; color: var(--text-secondary);">${r.totalCorrect} / ${r.totalQuestions} ${escapeHtml(L("correctas", "correct"))}</div>
          </div>
        </div>

        <div style="margin-top: 1.25rem; display: flex; gap: 0.75rem; flex-wrap: wrap;">
          <a href="${escapeHtml(lvlInfo.lessonHref)}" class="btn btn-dark">
            📘 ${escapeHtml(L(`Estudiar Lecciones ${lvlInfo.cefr}`, `Study ${lvlInfo.cefr} Lessons`))}
          </a>
          <button type="button" class="btn btn-primary" data-exam-start="${escapeHtml(state.mode)}">
            🔀 ${escapeHtml(L("Nuevo Intento Aleatorio", "New Randomized Attempt"))}
          </button>
          <button type="button" class="btn btn-light" data-exam-retake="true">
            ← ${escapeHtml(L("Cambiar Modalidad", "Change Exam Mode"))}
          </button>
        </div>
      </article>

      <div class="hub-grid" style="grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); margin-bottom: 1.5rem;">
        <section class="card" style="padding: 1.35rem;">
          <h3 style="margin: 0 0 0.75rem; color: #16a34a;">💪 ${escapeHtml(L("Fortalezas (Strengths)", "Strengths"))}</h3>
          <ul class="tip-list" style="margin: 0;">${strengthsHtml}</ul>
        </section>

        <section class="card" style="padding: 1.35rem;">
          <h3 style="margin: 0 0 0.75rem; color: #d97706;">🎯 ${escapeHtml(L("Puntos de Desarrollo (Points of Development)", "Points of Development"))}</h3>
          <ul class="tip-list" style="margin: 0;">${devHtml}</ul>
        </section>
      </div>

      <div class="hub-grid" style="grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); margin-bottom: 1.5rem;">
        <section class="card" style="padding: 1.35rem;">
          <h3 style="margin: 0 0 0.9rem;">📊 ${escapeHtml(L("Desempeño por Nivel CEFR", "Accuracy by CEFR Level"))}</h3>
          ${levelBarsHtml}
        </section>

        <section class="card" style="padding: 1.35rem;">
          <h3 style="margin: 0 0 0.9rem;">🧠 ${escapeHtml(L("Desempeño por Habilidad", "Performance by Skill Domain"))}</h3>
          ${domainBarsHtml}
        </section>
      </div>

      <details class="card" style="padding: 1.25rem;">
        <summary style="cursor: pointer; font-weight: 700;">
          🔎 ${escapeHtml(L("Ver revisión detallada pregunta por pregunta", "View Question-by-Question Review"))}
        </summary>
        <div style="margin-top: 1rem;">
          ${reviewHtml}
        </div>
      </details>
    `;
  }

  function render() {
    if (state.phase === "intro") {
      stopTimer();
      root.innerHTML = renderIntro();
    } else if (state.phase === "active") {
      root.innerHTML = renderActive();
    } else if (state.phase === "results") {
      root.innerHTML = renderResults();
    }
  }

  /* ==========================================================================
     Events
     ========================================================================== */

  root.addEventListener("click", (event) => {
    const startBtn = event.target.closest("[data-exam-start]");
    if (startBtn) {
      startExam(startBtn.getAttribute("data-exam-start"));
      return;
    }

    const jumpBtn = event.target.closest("[data-exam-jump]");
    if (jumpBtn && state.phase === "active") {
      state.currentIdx = Number(jumpBtn.getAttribute("data-exam-jump")) || 0;
      render();
      return;
    }

    const speakBtn = event.target.closest("[data-exam-speak]");
    if (speakBtn) {
      speak(
        speakBtn.getAttribute("data-exam-speak"),
        Number(speakBtn.getAttribute("data-rate")) || 0.9
      );
      return;
    }

    const optBtn = event.target.closest("[data-exam-opt]");
    if (optBtn && state.phase === "active") {
      const q = state.items[state.currentIdx];
      state.answers[q.id] = Number(optBtn.getAttribute("data-exam-opt"));
      render();
      return;
    }

    const segBtn = event.target.closest("[data-exam-seg]");
    if (segBtn && state.phase === "active") {
      const q = state.items[state.currentIdx];
      state.answers[q.id] = Number(segBtn.getAttribute("data-exam-seg"));
      render();
      return;
    }

    if (event.target.closest("[data-exam-prev]") && state.currentIdx > 0) {
      state.currentIdx -= 1;
      render();
      return;
    }

    if (event.target.closest("[data-exam-next]") && state.currentIdx < state.items.length - 1) {
      state.currentIdx += 1;
      render();
      return;
    }

    if (event.target.closest("[data-exam-finish]")) {
      state.report = computeReport();
      state.phase = "results";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (event.target.closest("[data-exam-retake]")) {
      state.phase = "intro";
      render();
    }
  });

  root.addEventListener("input", (event) => {
    if (event.target && event.target.id === "exam-fill-input" && state.phase === "active") {
      const q = state.items[state.currentIdx];
      state.answers[q.id] = event.target.value;
    }
  });

  new MutationObserver(render).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });

  render();
})();
