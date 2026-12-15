/**
 * LinguaVela — Unified "My Ship" Progress Aggregator & JSON Backup/Restore
 * (js/ship-sync.js)
 *
 * Pure vanilla ES6+ module:
 *  - Aggregates learner progress across all 18+ linguavela-* localStorage keys
 *  - Displays a live cross-module summary card on pages/ship.html
 *  - Provides 1-click Export Progress (.json) and validated Import Progress (.json)
 *  - Syncs bilingual ES/EN labels automatically with <html lang>
 */

(() => {
  "use strict";

  const root = document.getElementById("ship-unified-sync-root");
  if (!root) return;

  const isEn = () => document.documentElement.lang === "en";
  const L = (es, en) => (isEn() ? en : es);

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function safeReadJson(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function countLeafValues(obj) {
    if (!obj || typeof obj !== "object") return 0;
    if (Array.isArray(obj)) return obj.length;
    let total = 0;
    for (const val of Object.values(obj)) {
      if (val && typeof val === "object" && !Array.isArray(val)) {
        total += Object.keys(val).length;
      } else if (Array.isArray(val)) {
        total += val.length;
      } else if (val) {
        total += 1;
      }
    }
    return total;
  }

  function gatherUnifiedStats() {
    // 1. Lessons (a0..c2 + level-sections + grammar-curriculum)
    const lessonKeys = [
      "linguavela-lesson-a0-scores",
      "linguavela-lesson-a1-scores",
      "linguavela-lesson-a2-scores",
      "linguavela-lesson-b1-scores",
      "linguavela-lesson-b2-scores",
      "linguavela-lesson-c1-scores",
      "linguavela-lesson-c2-scores",
      "linguavela-level-sections-v1",
      "linguavela-grammar-curriculum-v1",
    ];
    let lessonsDone = 0;
    lessonKeys.forEach((k) => {
      lessonsDone += countLeafValues(safeReadJson(k));
    });

    // 2. Practice Labs (core progress + extra + listening + builder + realworld)
    const practiceKeys = [
      "linguavela-progress",
      "linguavela-extra-practice-v1",
      "linguavela-listening-extra-v1",
      "linguavela-builder-lab-v1",
      "linguavela-realworld-lab-v1",
    ];
    let practiceDone = 0;
    practiceKeys.forEach((k) => {
      practiceDone += countLeafValues(safeReadJson(k));
    });

    // 3. Mock Calls & Interview STAR Studio
    const rp = safeReadJson("linguavela-roleplay-v1") || {};
    const roleplayScenes = Object.keys(rp.completed || {}).length;
    const roleplayDrills = Object.keys(rp.drills || {}).length;

    // 4. Books
    const books = safeReadJson("linguavela-books-progress");
    const booksDone = countLeafValues(books);

    // 5. Exams
    const exams = safeReadJson("linguavela-exams-v1");
    const examsDone = countLeafValues(exams);

    // Count all active linguavela-* keys in localStorage
    let activeKeys = 0;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith("linguavela-")) activeKeys++;
      }
    } catch {
      // ignore
    }

    return {
      lessonsDone,
      practiceDone,
      roleplayScenes,
      roleplayDrills,
      booksDone,
      examsDone,
      activeKeys,
    };
  }

  let statusMsg = "";
  let statusType = "info"; // "info" | "success" | "error"

  function exportProgress() {
    try {
      const payload = {
        app: "LinguaVela",
        schemaVersion: 1,
        exportedAt: new Date().toISOString(),
        data: {},
      };
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith("linguavela-") && key !== "linguavela-port-visit-counted") {
          payload.data[key] = localStorage.getItem(key);
        }
      }
      const keyCount = Object.keys(payload.data).length;
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const stamp = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `linguavela-progress-${stamp}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);

      statusType = "success";
      statusMsg = L(
        `Respaldo descargado con ${keyCount} módulos guardados.`,
        `Backup downloaded with ${keyCount} saved progress modules.`
      );
    } catch {
      statusType = "error";
      statusMsg = L(
        "No se pudo exportar tu progreso en este navegador.",
        "Could not export your progress in this browser."
      );
    }
    render();
  }

  function importProgressFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        if (!parsed || parsed.app !== "LinguaVela" || !parsed.data || typeof parsed.data !== "object") {
          throw new Error("Invalid LinguaVela backup format");
        }
        let restored = 0;
        for (const [key, val] of Object.entries(parsed.data)) {
          // Strict allowlist: only restore linguavela-* string keys
          if (key.startsWith("linguavela-") && typeof val === "string") {
            localStorage.setItem(key, val);
            restored++;
          }
        }
        statusType = "success";
        statusMsg = L(
          `¡Progreso restaurado! Se importaron ${restored} módulos. Recarga la página si quieres ver cambios en tema o avatar.`,
          `Progress restored! Imported ${restored} modules. Refresh the page to apply theme or avatar updates.`
        );
      } catch {
        statusType = "error";
        statusMsg = L(
          "Archivo inválido. Selecciona un respaldo .json exportado desde LinguaVela.",
          "Invalid file. Please select a .json backup exported from LinguaVela."
        );
      }
      render();
    };
    reader.onerror = () => {
      statusType = "error";
      statusMsg = L("Error al leer el archivo.", "Failed to read the selected file.");
      render();
    };
    reader.readAsText(file);
  }

  function render() {
    const stats = gatherUnifiedStats();

    const cards = [
      {
        icon: "⚓",
        val: stats.lessonsDone,
        label: L("Actividades de Lecciones", "Lesson Milestones"),
        href: "lessons.html",
      },
      {
        icon: "🧩",
        val: stats.practiceDone,
        label: L("Ejercicios de Práctica", "Practice Lab Items"),
        href: "practice.html",
      },
      {
        icon: "📞",
        val: `${stats.roleplayScenes}/12`,
        label: L("Escenas Mock & Roleplay", "Mock Calls & Scenes"),
        href: "roleplay.html",
      },
      {
        icon: "📚",
        val: stats.booksDone,
        label: L("Lecturas y Quizzes", "Book Readings & Quizzes"),
        href: "books.html",
      },
      {
        icon: "📝",
        val: stats.examsDone,
        label: L("Exámenes CEFR", "CEFR Exams Logged"),
        href: "exams.html",
      },
    ];

    root.innerHTML = `
      <section class="card ship-sync-card" aria-labelledby="ship-sync-heading">
        <div class="ship-sync-header">
          <div>
            <span class="section-eyebrow">${L("PROGRESO UNIFICADO Y RESPALDO", "UNIFIED PROGRESS & BACKUP")}</span>
            <h2 id="ship-sync-heading" class="card-serif-title">${L("Panel General de toda la Plataforma", "All-Modules Progress Overview")}</h2>
            <p class="card-subtext">${L(
              "Tu progreso se guarda en este dispositivo. Exporta un archivo .json para respaldarlo o moverlo a otro navegador.",
              "Your progress is stored locally on this device. Export a .json backup to safeguard or transfer it to another browser."
            )}</p>
          </div>
          <div class="ship-sync-actions">
            <button type="button" class="btn btn-dark rp-btn-sm" data-action="export-json">
              💾 ${L("Exportar Progreso (.json)", "Export Progress (.json)")}
            </button>
            <label class="btn btn-light rp-btn-sm ship-import-label">
              📂 ${L("Importar Respaldo", "Import Backup")}
              <input type="file" id="ship-import-input" accept="application/json,.json" class="sr-only" />
            </label>
          </div>
        </div>

        ${
          statusMsg
            ? `<p class="ship-sync-status is-${statusType}" role="status">${escapeHtml(statusMsg)}</p>`
            : ""
        }

        <div class="ship-sync-grid">
          ${cards
            .map(
              (c) => `
              <a href="${c.href}" class="ship-sync-tile">
                <span class="ship-sync-icon" aria-hidden="true">${c.icon}</span>
                <strong class="ship-sync-val">${escapeHtml(String(c.val))}</strong>
                <span class="ship-sync-label">${escapeHtml(c.label)}</span>
              </a>`
            )
            .join("")}
        </div>
      </section>
    `;
  }

  root.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action='export-json']");
    if (btn) exportProgress();
  });

  root.addEventListener("change", (e) => {
    if (e.target && e.target.id === "ship-import-input" && e.target.files && e.target.files[0]) {
      importProgressFile(e.target.files[0]);
      e.target.value = "";
    }
  });

  const langObserver = new MutationObserver(() => render());
  langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  render();
})();
