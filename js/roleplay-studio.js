/**
 * LinguaVela — Voice-First Mock Call, Roleplay & Interview STAR Coach Engine
 * (js/roleplay-studio.js)
 *
 * Pure vanilla ES6+ JavaScript (zero external dependencies):
 *  - Web Speech API TTS (speechSynthesis) with Slow/Normal/Fast playback & Shadowing
 *  - Web Speech API STT (SpeechRecognition) with live interim transcript & intent matching
 *  - Seamless Tap & Type fallback for quiet places or browsers without STT
 *  - Optional Response Pressure Timer + Live Call Clock + Mission/STAR Checklist
 *  - MediaRecorder self-recording studio for Job Interview drills with Model Native comparison
 *  - Bilingual ES/EN UI synced automatically with <html lang>
 */

(() => {
  "use strict";

  const root = document.getElementById("roleplay-studio-root");
  const DATA = window.LINGUAVELA_ROLEPLAY_DATA;
  if (!root || !DATA) return;

  const STORAGE_KEY = "linguavela-roleplay-v1";
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const ttsSupported = "speechSynthesis" in window;
  const recorderSupported =
    typeof navigator !== "undefined" &&
    navigator.mediaDevices &&
    typeof navigator.mediaDevices.getUserMedia === "function" &&
    typeof window.MediaRecorder !== "undefined";

  /* ------------------------------------------------------------------------
     Bilingual helpers
     ------------------------------------------------------------------------ */
  const isEn = () => document.documentElement.lang === "en";
  const L = (es, en) => (isEn() ? en : es);
  const T = (obj) => {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return isEn() ? obj.en || obj.es || "" : obj.es || obj.en || "";
  };

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     Persistence (localStorage)
     ------------------------------------------------------------------------ */
  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { completed: {}, drills: {} };
    } catch {
      return { completed: {}, drills: {} };
    }
  }

  function saveProgress(prog) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prog));
    } catch {
      // ignore storage quota/privacy errors
    }
  }

  function recordScenarioScore(scenarioId, scorePct) {
    const prog = loadProgress();
    const prev = prog.completed[scenarioId] || 0;
    if (scorePct >= prev) {
      prog.completed[scenarioId] = scorePct;
      saveProgress(prog);
    }
  }

  function markDrillPracticed(drillId) {
    const prog = loadProgress();
    prog.drills = prog.drills || {};
    prog.drills[drillId] = (prog.drills[drillId] || 0) + 1;
    saveProgress(prog);
  }

  /* ------------------------------------------------------------------------
     TTS (speechSynthesis)
     ------------------------------------------------------------------------ */
  function stopSpeaking() {
    if (!ttsSupported) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
    if (state.call.status === "speaking") {
      state.call.status = "your-turn";
      updateCallStatusUI();
    }
  }

  function speakText(text, rate = 1.0, onEnd = null) {
    if (!ttsSupported || !text) {
      if (onEnd) onEnd();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      utter.rate = rate;
      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => v.lang === "en-US" && /natural|google|samantha|aria|guy/i.test(v.name)) ||
        voices.find((v) => v.lang === "en-US") ||
        voices.find((v) => v.lang && v.lang.startsWith("en"));
      if (preferred) utter.voice = preferred;
      utter.onend = () => {
        if (onEnd) onEnd();
      };
      utter.onerror = () => {
        if (onEnd) onEnd();
      };
      window.speechSynthesis.speak(utter);
    } catch {
      if (onEnd) onEnd();
    }
  }

  /* ------------------------------------------------------------------------
     Application State
     ------------------------------------------------------------------------ */
  const state = {
    studioTab: "scenarios", // "scenarios" | "interview-coach"
    categoryFilter: "all",
    levelFilter: "all", // "all" | "basic" (a0-a2) | "mid" (b1-b2) | "adv" (c1-c2)

    // View within scenarios tab: "lobby" | "briefing" | "active" | "scorecard"
    view: "lobby",
    selectedScenario: null,

    // User settings
    settings: {
      speechRate: 1.0,
      autoPlay: true,
      showCaptions: true,
      turnTimerSec: 0, // 0 = off, 15, 25
    },

    // Active call state
    call: {
      turnIdx: 0,
      status: "your-turn", // "speaking" | "listening" | "your-turn" | "transition"
      transcript: [], // { sender: "speaker"|"user", text, translation?, tone?, upgrade?, speakerLine? }
      completedChecklist: [],
      showHints: !SpeechRec, // Auto-show tap choices if browser lacks SpeechRecognition
      revealedTranslations: {},
      interimSpeech: "",
      speechError: "",
      timerLeft: 0,
      timerTimedOut: false,
      elapsedSec: 0,
      turnResults: [], // { turnIdx, userText, matchedChoice, score, method }
    },

    // Interview STAR Coach state
    coach: {
      selectedDrillIdx: 0,
      checkedItems: {}, // { `${drillId}:${idx}`: true }
      timerDuration: 60, // 0, 30, 60, 90
      timerRemaining: 60,
      timerRunning: false,
      isRecording: false,
      recordingSec: 0,
      recordingUrl: null,
      recordingError: "",
      showModelText: false,
      notes: "",
    },
  };

  // Runtime handles (timers, recognition, recorder)
  let callClockInterval = null;
  let turnTimerInterval = null;
  let recognitionInstance = null;
  let coachTimerInterval = null;
  let recorderInterval = null;
  let mediaRecorder = null;
  let mediaStream = null;
  let recordedChunks = [];

  function clearCallTimers() {
    if (callClockInterval) {
      clearInterval(callClockInterval);
      callClockInterval = null;
    }
    if (turnTimerInterval) {
      clearInterval(turnTimerInterval);
      turnTimerInterval = null;
    }
    stopVoiceRecognition();
  }

  function clearCoachTimers() {
    if (coachTimerInterval) {
      clearInterval(coachTimerInterval);
      coachTimerInterval = null;
    }
    state.coach.timerRunning = false;
    stopAudioRecording();
  }

  function formatClock(totalSec) {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  /* ------------------------------------------------------------------------
     Intent / Speech Matching Engine (Zero-Backend NLP Scoring)
     ------------------------------------------------------------------------ */
  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[^a-z0-9'\s-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function matchSpokenOrTypedReply(inputText, turn) {
    const clean = normalizeText(inputText);
    const words = new Set(clean.split(" ").filter((w) => w.length > 1));

    let bestChoice = turn.choices[0];
    let bestScore = -1;

    turn.choices.forEach((choice) => {
      let score = 0;
      // 1. Keyword hits (weighted strongly)
      (choice.keywords || []).forEach((kw) => {
        const normKw = normalizeText(kw);
        if (normKw && clean.includes(normKw)) {
          score += normKw.includes(" ") ? 3.5 : 2.0;
        }
      });
      // 2. Word overlap with choice text
      const choiceWords = normalizeText(choice.text).split(" ").filter((w) => w.length > 2);
      let overlap = 0;
      choiceWords.forEach((cw) => {
        if (words.has(cw)) overlap += 1;
      });
      if (choiceWords.length > 0) {
        score += (overlap / choiceWords.length) * 5;
      }
      // Small tie-breaker favoring polite/best choice when user speaks politely
      if (choice.tone.type === "best" && /\b(please|thank|thanks|could|would|sorry|appreciate)\b/.test(clean)) {
        score += 1.2;
      }
      if (score > bestScore) {
        bestScore = score;
        bestChoice = choice;
      }
    });

    // If the user gave a reasonable multi-word polite reply that didn't hit risky words, avoid penalizing harshly
    if (bestScore < 1.5 && words.size >= 4) {
      const okChoice = turn.choices.find((c) => c.tone.type === "ok") || turn.choices[0];
      return { choice: okChoice, points: 80 };
    }

    const points =
      bestChoice.tone.type === "best" ? 100 : bestChoice.tone.type === "ok" ? 78 : 48;
    return { choice: bestChoice, points };
  }

  /* ------------------------------------------------------------------------
     Web Speech Recognition (STT)
     ------------------------------------------------------------------------ */
  function stopVoiceRecognition() {
    if (recognitionInstance) {
      try {
        recognitionInstance.onend = null;
        recognitionInstance.onerror = null;
        recognitionInstance.onresult = null;
        recognitionInstance.stop();
      } catch {
        // ignore
      }
      recognitionInstance = null;
    }
    if (state.call.status === "listening") {
      state.call.status = "your-turn";
    }
  }

  function toggleVoiceRecognition() {
    if (!SpeechRec) return;
    if (state.call.status === "listening") {
      stopVoiceRecognition();
      render();
      return;
    }

    stopSpeaking();
    state.call.speechError = "";
    state.call.interimSpeech = "";

    try {
      const rec = new SpeechRec();
      rec.lang = "en-US";
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      rec.continuous = false;

      rec.onstart = () => {
        state.call.status = "listening";
        updateCallStatusUI();
        renderMicArea();
      };

      rec.onresult = (event) => {
        let interim = "";
        let finalText = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const piece = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalText += piece;
          } else {
            interim += piece;
          }
        }
        state.call.interimSpeech = (finalText || interim).trim();
        renderMicArea();

        if (finalText.trim()) {
          stopVoiceRecognition();
          submitUserReply(finalText.trim(), "voice");
        }
      };

      rec.onerror = (event) => {
        const code = event.error || "unknown";
        if (code === "not-allowed" || code === "service-not-allowed") {
          state.call.speechError = L(
            "Permiso de micrófono denegado. Puedes usar el modo Tocar o Escribir abajo.",
            "Microphone permission denied. You can seamlessly use Tap or Type mode below."
          );
        } else if (code === "no-speech") {
          state.call.speechError = L(
            "No escuchamos voz. Intenta de nuevo o toca una respuesta sugerida.",
            "No speech detected. Try again or tap a suggested reply."
          );
        } else {
          state.call.speechError = L(
            "No se pudo transcribir la voz. Usa Tocar o Escribir para continuar.",
            "Could not transcribe speech. Use Tap or Type to continue."
          );
        }
        stopVoiceRecognition();
        render();
      };

      rec.onend = () => {
        recognitionInstance = null;
        if (state.call.status === "listening") {
          state.call.status = "your-turn";
          render();
        }
      };

      recognitionInstance = rec;
      rec.start();
    } catch {
      state.call.speechError = L(
        "El micrófono no está disponible aquí. Usa Tocar o Escribir.",
        "Microphone unavailable here. Use Tap or Type mode."
      );
      render();
    }
  }

  /* ------------------------------------------------------------------------
     Scenario Flow Lifecycle
     ------------------------------------------------------------------------ */
  function openBriefing(scenarioId) {
    const found = DATA.scenarios.find((s) => s.id === scenarioId);
    if (!found) return;
    stopSpeaking();
    clearCallTimers();
    state.selectedScenario = found;
    state.view = "briefing";
    render();
    root.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function startScenarioCall() {
    const sc = state.selectedScenario;
    if (!sc) return;
    stopSpeaking();
    clearCallTimers();

    state.view = "active";
    state.call = {
      turnIdx: 0,
      status: "your-turn",
      transcript: [],
      completedChecklist: [],
      showHints: !SpeechRec,
      revealedTranslations: {},
      interimSpeech: "",
      speechError: "",
      timerLeft: state.settings.turnTimerSec,
      timerTimedOut: false,
      elapsedSec: 0,
      turnResults: [],
    };

    // Start live call duration clock
    callClockInterval = setInterval(() => {
      state.call.elapsedSec += 1;
      const clockEl = document.getElementById("rp-call-clock");
      if (clockEl) clockEl.textContent = formatClock(state.call.elapsedSec);
    }, 1000);

    playCurrentTurnSpeaker();
  }

  function playCurrentTurnSpeaker() {
    const sc = state.selectedScenario;
    const turn = sc.turns[state.call.turnIdx];
    if (!turn) return;

    state.call.transcript.push({
      sender: "speaker",
      text: turn.speakerLine,
      translation: turn.speakerTranslation,
      turnIdx: state.call.turnIdx,
    });
    state.call.interimSpeech = "";
    state.call.speechError = "";
    state.call.timerTimedOut = false;

    if (state.settings.autoPlay && ttsSupported) {
      state.call.status = "speaking";
      render();
      scrollTranscriptToBottom();
      speakText(turn.speakerLine, state.settings.speechRate, () => {
        if (state.view === "active" && state.call.status === "speaking") {
          state.call.status = "your-turn";
          startTurnCountdown();
          updateCallStatusUI();
        }
      });
    } else {
      state.call.status = "your-turn";
      render();
      scrollTranscriptToBottom();
      startTurnCountdown();
    }
  }

  function startTurnCountdown() {
    if (turnTimerInterval) {
      clearInterval(turnTimerInterval);
      turnTimerInterval = null;
    }
    const sec = state.settings.turnTimerSec;
    if (!sec || sec <= 0) return;

    state.call.timerLeft = sec;
    state.call.timerTimedOut = false;
    updateTurnTimerUI();

    turnTimerInterval = setInterval(() => {
      if (state.view !== "active" || state.call.status === "transition") {
        clearInterval(turnTimerInterval);
        turnTimerInterval = null;
        return;
      }
      state.call.timerLeft -= 1;
      if (state.call.timerLeft <= 0) {
        state.call.timerLeft = 0;
        state.call.timerTimedOut = true;
        state.call.showHints = true;
        clearInterval(turnTimerInterval);
        turnTimerInterval = null;
        render();
        return;
      }
      updateTurnTimerUI();
    }, 1000);
  }

  function submitUserReply(text, method = "tap", explicitChoiceIdx = null) {
    const sc = state.selectedScenario;
    const turn = sc.turns[state.call.turnIdx];
    if (!turn || state.call.status === "transition") return;

    stopSpeaking();
    stopVoiceRecognition();
    if (turnTimerInterval) {
      clearInterval(turnTimerInterval);
      turnTimerInterval = null;
    }

    let matchedChoice;
    let points;
    if (explicitChoiceIdx !== null && turn.choices[explicitChoiceIdx]) {
      matchedChoice = turn.choices[explicitChoiceIdx];
      points = matchedChoice.tone.type === "best" ? 100 : matchedChoice.tone.type === "ok" ? 78 : 48;
    } else {
      const res = matchSpokenOrTypedReply(text, turn);
      matchedChoice = res.choice;
      points = res.points;
    }

    // Add user message
    state.call.transcript.push({
      sender: "user",
      text,
      tone: matchedChoice.tone,
      method,
    });

    // Update checklist
    if (typeof turn.checklistIdx === "number" && !state.call.completedChecklist.includes(turn.checklistIdx)) {
      state.call.completedChecklist.push(turn.checklistIdx);
    }

    // Record result for scorecard
    const bestChoice = turn.choices.find((c) => c.tone.type === "best") || turn.choices[0];
    state.call.turnResults.push({
      turnIdx: state.call.turnIdx,
      speakerLine: turn.speakerLine,
      userText: text,
      matchedTone: matchedChoice.tone,
      upgrade: matchedChoice.upgrade,
      bestLine: bestChoice.text,
      points,
      method,
    });

    // Add immediate in-character reaction
    state.call.status = "transition";
    state.call.transcript.push({
      sender: "speaker",
      text: matchedChoice.reaction,
      isReaction: true,
    });

    render();
    scrollTranscriptToBottom();

    const advance = () => {
      if (state.view !== "active") return;
      if (state.call.turnIdx + 1 < sc.turns.length) {
        state.call.turnIdx += 1;
        state.call.showHints = !SpeechRec;
        playCurrentTurnSpeaker();
      } else {
        finishScenarioCall();
      }
    };

    if (state.settings.autoPlay && ttsSupported) {
      speakText(matchedChoice.reaction, state.settings.speechRate, () => {
        setTimeout(advance, 550);
      });
    } else {
      setTimeout(advance, 950);
    }
  }

  function finishScenarioCall() {
    clearCallTimers();
    stopSpeaking();
    const results = state.call.turnResults;
    const avgScore = results.length
      ? Math.round(results.reduce((sum, r) => sum + r.points, 0) / results.length)
      : 0;
    recordScenarioScore(state.selectedScenario.id, avgScore);
    state.view = "scorecard";
    render();
    root.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function exitToLobby() {
    clearCallTimers();
    stopSpeaking();
    state.view = "lobby";
    state.selectedScenario = null;
    render();
  }

  function scrollTranscriptToBottom() {
    const box = document.getElementById("rp-transcript-box");
    if (box) {
      box.scrollTop = box.scrollHeight;
    }
  }

  function updateCallStatusUI() {
    const pill = document.getElementById("rp-status-pill");
    const wave = document.getElementById("rp-waveform");
    if (pill) {
      pill.textContent = getStatusLabel(state.call.status);
      pill.className = `rp-status-pill is-${state.call.status}`;
    }
    if (wave) {
      wave.className = `rp-waveform is-${state.call.status}`;
    }
  }

  function updateTurnTimerUI() {
    const bar = document.getElementById("rp-turn-timer-fill");
    const label = document.getElementById("rp-turn-timer-text");
    const total = state.settings.turnTimerSec;
    if (!total) return;
    if (bar) {
      const pct = Math.max(0, Math.min(100, (state.call.timerLeft / total) * 100));
      bar.style.width = `${pct}%`;
    }
    if (label) {
      label.textContent = `${state.call.timerLeft}s`;
    }
  }

  function renderMicArea() {
    const liveEl = document.getElementById("rp-interim-text");
    const micBtn = document.getElementById("rp-mic-btn");
    if (liveEl) {
      liveEl.textContent = state.call.interimSpeech
        ? `“${state.call.interimSpeech}”`
        : state.call.status === "listening"
        ? L("Escuchando... habla en inglés ahora", "Listening... speak in English now")
        : "";
    }
    if (micBtn) {
      const active = state.call.status === "listening";
      micBtn.classList.toggle("is-recording", active);
      micBtn.setAttribute("aria-pressed", String(active));
      micBtn.innerHTML = active
        ? `🛑 ${L("Detener micrófono", "Stop Listening")}`
        : `🎙️ ${L("Hablar respuesta", "Speak Answer")}`;
    }
  }

  function getStatusLabel(status) {
    if (status === "speaking") return L("🔊 Hablando...", "🔊 Speaking...");
    if (status === "listening") return L("🎙️ Escuchando...", "🎙️ Listening...");
    if (status === "transition") return L("💬 Respondiendo...", "💬 Replying...");
    return L("✨ Tu turno", "✨ Your Turn");
  }

  /* ------------------------------------------------------------------------
     Interview STAR Coach — Timer & MediaRecorder Self-Recording
     ------------------------------------------------------------------------ */
  function toggleCoachTimer() {
    if (state.coach.timerRunning) {
      clearInterval(coachTimerInterval);
      coachTimerInterval = null;
      state.coach.timerRunning = false;
      render();
      return;
    }
    if (state.coach.timerDuration <= 0) return;
    if (state.coach.timerRemaining <= 0) {
      state.coach.timerRemaining = state.coach.timerDuration;
    }
    state.coach.timerRunning = true;
    render();
    coachTimerInterval = setInterval(() => {
      state.coach.timerRemaining -= 1;
      const el = document.getElementById("rp-coach-timer-display");
      if (el) el.textContent = formatClock(Math.max(0, state.coach.timerRemaining));
      if (state.coach.timerRemaining <= 0) {
        clearInterval(coachTimerInterval);
        coachTimerInterval = null;
        state.coach.timerRunning = false;
        render();
      }
    }, 1000);
  }

  function resetCoachTimer() {
    if (coachTimerInterval) {
      clearInterval(coachTimerInterval);
      coachTimerInterval = null;
    }
    state.coach.timerRunning = false;
    state.coach.timerRemaining = state.coach.timerDuration;
    render();
  }

  async function toggleAudioRecording() {
    if (!recorderSupported) return;
    if (state.coach.isRecording) {
      stopAudioRecording();
      return;
    }

    stopSpeaking();
    state.coach.recordingError = "";

    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordedChunks = [];
      mediaRecorder = new MediaRecorder(mediaStream);

      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) recordedChunks.push(e.data);
      };

      mediaRecorder.onstop = () => {
        if (state.coach.recordingUrl) {
          URL.revokeObjectURL(state.coach.recordingUrl);
        }
        const blob = new Blob(recordedChunks, { type: mediaRecorder.mimeType || "audio/webm" });
        state.coach.recordingUrl = URL.createObjectURL(blob);
        const drill = DATA.interviewDrills[state.coach.selectedDrillIdx];
        if (drill) markDrillPracticed(drill.id);
        cleanupStream();
        render();
      };

      mediaRecorder.start();
      state.coach.isRecording = true;
      state.coach.recordingSec = 0;

      // Auto-start countdown timer if configured and not running
      if (state.coach.timerDuration > 0 && !state.coach.timerRunning) {
        state.coach.timerRemaining = state.coach.timerDuration;
        toggleCoachTimer();
      } else {
        render();
      }

      recorderInterval = setInterval(() => {
        state.coach.recordingSec += 1;
        const recClock = document.getElementById("rp-rec-clock");
        if (recClock) recClock.textContent = formatClock(state.coach.recordingSec);
      }, 1000);
    } catch {
      cleanupStream();
      state.coach.isRecording = false;
      state.coach.recordingError = L(
        "No pudimos acceder al micrófono. Revisa los permisos del navegador o practica usando el bloc de notas y el audio modelo.",
        "Could not access the microphone. Check browser permissions or practice using the scratchpad and model audio."
      );
      render();
    }
  }

  function stopAudioRecording() {
    if (recorderInterval) {
      clearInterval(recorderInterval);
      recorderInterval = null;
    }
    state.coach.isRecording = false;
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      try {
        mediaRecorder.stop();
      } catch {
        cleanupStream();
      }
    } else {
      cleanupStream();
    }
  }

  function cleanupStream() {
    if (mediaStream) {
      mediaStream.getTracks().forEach((t) => t.stop());
      mediaStream = null;
    }
    mediaRecorder = null;
  }

  /* ------------------------------------------------------------------------
     Filtering helpers
     ------------------------------------------------------------------------ */
  function getFilteredScenarios() {
    return DATA.scenarios.filter((sc) => {
      if (state.categoryFilter !== "all" && sc.category !== state.categoryFilter) return false;
      if (state.levelFilter === "basic" && !["a0", "a1", "a2"].includes(sc.level)) return false;
      if (state.levelFilter === "mid" && !["b1", "b2"].includes(sc.level)) return false;
      if (state.levelFilter === "adv" && !["c1", "c2"].includes(sc.level)) return false;
      return true;
    });
  }

  function getModeBadge(mode) {
    if (mode === "call") return { icon: "📞", label: L("Llamada Mock", "Mock Call"), cls: "badge-teal" };
    if (mode === "interview") return { icon: "💼", label: L("Entrevista", "Interview"), cls: "badge-warm" };
    return { icon: "🎭", label: L("Escena en Vivo", "Live Scene"), cls: "badge-neutral" };
  }

  /* ------------------------------------------------------------------------
     Renderers
     ------------------------------------------------------------------------ */
  function renderStudioTabs() {
    const prog = loadProgress();
    const doneCount = Object.keys(prog.completed || {}).length;
    const totalCount = DATA.scenarios.length;

    return `
      <div class="rp-top-switcher" role="tablist" aria-label="${L("Modos del Estudio", "Studio Modes")}">
        <button type="button" role="tab" class="rp-mode-tab ${state.studioTab === "scenarios" ? "active" : ""}"
          aria-selected="${state.studioTab === "scenarios"}" data-action="switch-tab" data-tab="scenarios">
          <span>📞</span>
          <span>${L("Llamadas Mock y Escenas", "Mock Calls & Scenes")}</span>
          <span class="rp-tab-count">${doneCount}/${totalCount}</span>
        </button>
        <button type="button" role="tab" class="rp-mode-tab ${state.studioTab === "interview-coach" ? "active" : ""}"
          aria-selected="${state.studioTab === "interview-coach"}" data-action="switch-tab" data-tab="interview-coach">
          <span>🎙️</span>
          <span>${L("Coach de Entrevistas (STAR + Grabadora)", "Interview STAR Coach + Recorder")}</span>
          <span class="rp-tab-count">${DATA.interviewDrills.length}</span>
        </button>
      </div>
    `;
  }

  function renderLobby() {
    const prog = loadProgress();
    const list = getFilteredScenarios();

    const catPills = DATA.categories
      .map(
        (c) => `
        <button type="button" class="rp-filter-pill ${state.categoryFilter === c.id ? "active" : ""}"
          data-action="filter-cat" data-cat="${c.id}">
          <span aria-hidden="true">${c.icon}</span>
          <span>${T(c)}</span>
        </button>`
      )
      .join("");

    const levelOptions = [
      { id: "all", es: "Todos los niveles", en: "All Levels" },
      { id: "basic", es: "A0–A2 Básico", en: "A0–A2 Starter" },
      { id: "mid", es: "B1–B2 Intermedio", en: "B1–B2 Intermediate" },
      { id: "adv", es: "C1–C2 Avanzado", en: "C1–C2 Advanced" },
    ];

    const levelPills = levelOptions
      .map(
        (lv) => `
        <button type="button" class="rp-level-pill ${state.levelFilter === lv.id ? "active" : ""}"
          data-action="filter-level" data-level="${lv.id}">
          ${T(lv)}
        </button>`
      )
      .join("");

    const voiceBanner = SpeechRec
      ? `<div class="rp-capability-pill is-ready">🎙️ ${L(
          "Voz activa: responde hablando por micrófono o usando Tocar/Escribir.",
          "Voice Ready: reply out loud via microphone or switch to Tap/Type anytime."
        )}</div>`
      : `<div class="rp-capability-pill is-fallback">⌨️ ${L(
          "Modo Tocar y Escribir activo (tu navegador no soporta SpeechRecognition; el audio TTS sí funciona).",
          "Tap & Type Mode active (SpeechRecognition isn't available in this browser; TTS audio still works)."
        )}</div>`;

    const cards = list.length
      ? list
          .map((sc) => {
            const mb = getModeBadge(sc.mode);
            const best = prog.completed[sc.id];
            return `
            <article class="rp-scenario-card">
              <div class="rp-card-top">
                <span class="rp-avatar" aria-hidden="true">${sc.avatar}</span>
                <div class="rp-card-badges">
                  <span class="badge ${mb.cls}">${mb.icon} ${mb.label}</span>
                  <span class="badge badge-neutral">${escapeHtml(sc.levelBadge)}</span>
                  ${
                    best
                      ? `<span class="badge rp-badge-done">✓ ${best}%</span>`
                      : ""
                  }
                </div>
              </div>
              <h3 class="rp-card-title">${escapeHtml(T(sc.title))}</h3>
              <p class="rp-card-persona">${escapeHtml(sc.persona.name)} · ${escapeHtml(T(sc.persona.role))}</p>
              <p class="rp-card-desc">${escapeHtml(T(sc.setting))}</p>
              <div class="rp-card-footer">
                <span class="rp-card-meta">⏱️ ${escapeHtml(sc.duration)} · ${sc.turns.length} ${L("turnos", "turns")}</span>
                <button type="button" class="btn btn-dark rp-btn-sm" data-action="open-briefing" data-id="${sc.id}">
                  ${L("Preparar escena →", "Brief & Start →")}
                </button>
              </div>
            </article>`;
          })
          .join("")
      : `<p class="rp-empty-msg">${L(
          "No hay escenas para esta combinación de filtros. Prueba cambiando el nivel o categoría.",
          "No scenes match this filter combination. Try switching the level or category."
        )}</p>`;

    return `
      <div class="rp-lobby">
        ${voiceBanner}
        <div class="rp-filters-bar">
          <div class="rp-filter-group" role="group" aria-label="${L("Categorías", "Categories")}">
            ${catPills}
          </div>
          <div class="rp-filter-group" role="group" aria-label="${L("Nivel", "Level")}">
            ${levelPills}
          </div>
        </div>
        <div class="rp-scenario-grid">${cards}</div>
      </div>
    `;
  }

  function renderBriefing() {
    const sc = state.selectedScenario;
    const mb = getModeBadge(sc.mode);

    const phrasesHtml = sc.keyPhrases
      .map(
        (p, idx) => `
        <button type="button" class="rp-phrase-chip" data-action="speak-phrase" data-idx="${idx}" title="${L("Escuchar pronunciación", "Listen to pronunciation")}">
          <span class="rp-phrase-en">🔊 ${escapeHtml(p.en)}</span>
          <span class="rp-phrase-es">${escapeHtml(p.es)}</span>
        </button>`
      )
      .join("");

    const checklistHtml = sc.checklist
      .map((item) => `<li>${escapeHtml(T(item))}</li>`)
      .join("");

    return `
      <section class="rp-briefing-card" aria-label="${L("Preparación previa a la llamada", "Pre-Call Briefing")}">
        <div class="rp-briefing-header">
          <button type="button" class="btn btn-light rp-btn-sm" data-action="back-lobby">
            ← ${L("Volver a escenas", "Back to Scenes")}
          </button>
          <div class="rp-card-badges">
            <span class="badge ${mb.cls}">${mb.icon} ${mb.label}</span>
            <span class="badge badge-neutral">${escapeHtml(sc.levelBadge)}</span>
            <span class="badge badge-neutral">⏱️ ${escapeHtml(sc.duration)}</span>
          </div>
        </div>

        <div class="rp-briefing-hero">
          <div class="rp-avatar-lg" aria-hidden="true">${sc.avatar}</div>
          <div>
            <h2 class="rp-briefing-title">${escapeHtml(T(sc.title))}</h2>
            <p class="rp-briefing-persona">
              <strong>${escapeHtml(sc.persona.name)}</strong> — ${escapeHtml(T(sc.persona.role))}
            </p>
          </div>
        </div>

        <div class="rp-briefing-grid">
          <div class="rp-briefing-box">
            <h3>📍 ${L("Contexto de la escena", "Scene Setting")}</h3>
            <p>${escapeHtml(T(sc.setting))}</p>
            <h3 style="margin-top: 1rem;">🎯 ${L("Tu Misión", "Your Mission")}</h3>
            <p>${escapeHtml(T(sc.goal))}</p>
          </div>
          <div class="rp-briefing-box">
            <h3>✅ ${L("Checklist en vivo", "Live Call Checklist")}</h3>
            <ul class="rp-briefing-list">${checklistHtml}</ul>
          </div>
        </div>

        <div class="rp-briefing-phrases">
          <h3>💬 ${L("Frases clave (toca para escuchar)", "Key Phrases (tap to listen)")}</h3>
          <div class="rp-phrase-grid">${phrasesHtml}</div>
        </div>

        <div class="rp-settings-strip">
          <div class="rp-setting-item">
            <label for="rp-speed-select">${L("Velocidad de voz:", "Voice Speed:")}</label>
            <select id="rp-speed-select" data-action="set-speed">
              <option value="0.8" ${state.settings.speechRate === 0.8 ? "selected" : ""}>0.8× ${L("Lento", "Slow")}</option>
              <option value="1" ${state.settings.speechRate === 1 ? "selected" : ""}>1.0× ${L("Normal", "Normal")}</option>
              <option value="1.15" ${state.settings.speechRate === 1.15 ? "selected" : ""}>1.15× ${L("Natural Rápido", "Natural Fast")}</option>
            </select>
          </div>

          <div class="rp-setting-item">
            <label for="rp-timer-select">${L("Temporizador de presión:", "Response Timer:")}</label>
            <select id="rp-timer-select" data-action="set-timer">
              <option value="0" ${state.settings.turnTimerSec === 0 ? "selected" : ""}>${L("Sin límite (Relajado)", "Off (Relaxed)")}</option>
              <option value="25" ${state.settings.turnTimerSec === 25 ? "selected" : ""}>25s (${L("Moderado", "Moderate")})</option>
              <option value="15" ${state.settings.turnTimerSec === 15 ? "selected" : ""}>15s (${L("Presión Real", "Live Pressure")})</option>
            </select>
          </div>

          <label class="rp-toggle-label">
            <input type="checkbox" data-action="toggle-captions" ${state.settings.showCaptions ? "checked" : ""} />
            <span>${L("Mostrar subtítulos (CC)", "Show Live Captions (CC)")}</span>
          </label>
        </div>

        <div class="rp-briefing-cta">
          <button type="button" class="btn btn-primary rp-start-btn" data-action="start-call">
            ${sc.mode === "call" ? "📞 " + L("Contestar Llamada", "Answer Mock Call") : sc.mode === "interview" ? "💼 " + L("Iniciar Entrevista", "Start Interview") : "🎭 " + L("Entrar a la Escena", "Enter Scene")}
          </button>
        </div>
      </section>
    `;
  }

  function renderActiveCall() {
    const sc = state.selectedScenario;
    const turn = sc.turns[state.call.turnIdx];
    const progressPct = Math.round(((state.call.turnIdx) / sc.turns.length) * 100);

    const transcriptHtml = state.call.transcript
      .map((msg, idx) => {
        if (msg.sender === "speaker") {
          const showTrans = Boolean(state.call.revealedTranslations[idx]);
          return `
            <div class="rp-bubble is-speaker ${msg.isReaction ? "is-reaction" : ""}">
              <div class="rp-bubble-head">
                <strong>${escapeHtml(sc.persona.name)}</strong>
                <div class="rp-bubble-actions">
                  <button type="button" class="rp-icon-btn" data-action="replay-msg" data-idx="${idx}" title="${L("Escuchar de nuevo", "Replay audio")}" aria-label="${L("Escuchar de nuevo", "Replay audio")}">🔊</button>
                  <button type="button" class="rp-icon-btn" data-action="shadow-msg" data-idx="${idx}" title="${L("Shadowing lento 0.8x", "Slow shadowing 0.8x")}" aria-label="${L("Shadowing lento 0.8x", "Slow shadowing 0.8x")}">🐢</button>
                  ${
                    msg.translation
                      ? `<button type="button" class="rp-icon-btn" data-action="toggle-trans" data-idx="${idx}" title="${L("Ver traducción", "Toggle translation")}">ES</button>`
                      : ""
                  }
                </div>
              </div>
              <p class="rp-bubble-text">${
                state.settings.showCaptions
                  ? escapeHtml(msg.text)
                  : `<span class="rp-hidden-caption">${L("Subtítulos ocultos — escucha el audio o activa CC arriba", "Captions hidden — listen to audio or enable CC above")}</span>`
              }</p>
              ${
                showTrans && msg.translation
                  ? `<p class="rp-bubble-trans">${escapeHtml(msg.translation)}</p>`
                  : ""
              }
            </div>`;
        }

        const toneCls = msg.tone ? `is-${msg.tone.type}` : "";
        return `
          <div class="rp-bubble is-user">
            <div class="rp-bubble-head">
              <strong>${L("Tú", "You")} ${msg.method === "voice" ? "🎙️" : msg.method === "type" ? "⌨️" : "👆"}</strong>
              ${msg.tone ? `<span class="rp-tone-tag ${toneCls}">${escapeHtml(T(msg.tone))}</span>` : ""}
            </div>
            <p class="rp-bubble-text">${escapeHtml(msg.text)}</p>
          </div>`;
      })
      .join("");

    const checklistHtml = sc.checklist
      .map((item, idx) => {
        const done = state.call.completedChecklist.includes(idx);
        const current = turn && turn.checklistIdx === idx && !done;
        return `
          <li class="rp-check-item ${done ? "is-done" : ""} ${current ? "is-current" : ""}">
            <span class="rp-check-icon" aria-hidden="true">${done ? "✓" : current ? "▸" : "○"}</span>
            <span>${escapeHtml(T(item))}</span>
          </li>`;
      })
      .join("");

    const timerHtml =
      state.settings.turnTimerSec > 0 && state.call.status !== "transition"
        ? `
        <div class="rp-turn-timer">
          <div class="rp-turn-timer-head">
            <span>⏱️ ${L("Tiempo sugerido para responder", "Suggested response window")}</span>
            <strong id="rp-turn-timer-text">${state.call.timerLeft}s</strong>
          </div>
          <div class="rp-turn-timer-track">
            <div id="rp-turn-timer-fill" class="rp-turn-timer-fill" style="width:${Math.max(
              0,
              Math.min(100, (state.call.timerLeft / state.settings.turnTimerSec) * 100)
            )}%"></div>
          </div>
          ${
            state.call.timerTimedOut
              ? `<p class="rp-timer-nudge">💡 ${L(
                  "¡Sin presión! Abrimos las ideas de respuesta abajo para ayudarte a continuar.",
                  "No stress! We opened the reply ideas below to help you keep going."
                )}</p>`
              : ""
          }
        </div>`
        : "";

    const choicesHtml =
      turn && state.call.showHints
        ? `
        <div class="rp-choices-drawer">
          <p class="rp-drawer-label">${L(
            "Toca una respuesta (o léela en voz alta con el micrófono):",
            "Tap a reply (or read it aloud with your microphone):"
          )}</p>
          <div class="rp-choice-list">
            ${turn.choices
              .map(
                (ch, cIdx) => `
                <button type="button" class="rp-choice-btn" data-action="pick-choice" data-cidx="${cIdx}"
                  ${state.call.status === "transition" ? "disabled" : ""}>
                  <span class="rp-choice-text">${escapeHtml(ch.text)}</span>
                </button>`
              )
              .join("")}
          </div>
        </div>`
        : "";

    return `
      <div class="rp-active-layout">
        <!-- Main Call / Scene Stage -->
        <section class="rp-stage-card" aria-label="${L("Escena activa", "Active Scene")}">
          <div class="rp-call-header">
            <div class="rp-caller-info">
              <span class="rp-avatar" aria-hidden="true">${sc.avatar}</span>
              <div>
                <h2 class="rp-caller-name">${escapeHtml(sc.persona.name)}</h2>
                <p class="rp-caller-role">${escapeHtml(T(sc.persona.role))} · ${L("Turno", "Turn")} ${state.call.turnIdx + 1}/${sc.turns.length}</p>
              </div>
            </div>

            <div class="rp-call-controls">
              <div id="rp-waveform" class="rp-waveform is-${state.call.status}" aria-hidden="true">
                <span></span><span></span><span></span><span></span><span></span>
              </div>
              <span id="rp-status-pill" class="rp-status-pill is-${state.call.status}">${getStatusLabel(state.call.status)}</span>
              <span id="rp-call-clock" class="rp-call-clock">${formatClock(state.call.elapsedSec)}</span>
              <button type="button" class="rp-mini-ctrl ${state.settings.showCaptions ? "active" : ""}" data-action="toggle-captions-live" title="${L("Subtítulos", "Toggle Captions")}">CC</button>
              <button type="button" class="rp-mini-ctrl is-danger" data-action="end-call" title="${L("Terminar llamada", "End Call")}">✕</button>
            </div>
          </div>

          <div class="rp-progress-track" aria-hidden="true">
            <div class="rp-progress-fill" style="width:${progressPct}%"></div>
          </div>

          <!-- Transcript -->
          <div id="rp-transcript-box" class="rp-transcript-box" aria-live="polite">
            ${transcriptHtml}
          </div>

          <!-- Current Turn Coaching Hint -->
          ${
            turn && state.call.status !== "transition"
              ? `
            <div class="rp-input-deck">
              ${timerHtml}
              <div class="rp-turn-prompt">
                ${turn.starStage ? `<span class="badge badge-warm">${escapeHtml(turn.starStage)}</span>` : ""}
                <span>💡 ${escapeHtml(T(turn.promptHint))}</span>
              </div>

              <div class="rp-voice-row">
                ${
                  SpeechRec
                    ? `<button type="button" id="rp-mic-btn" class="btn btn-primary rp-mic-btn ${state.call.status === "listening" ? "is-recording" : ""}"
                        data-action="toggle-mic" aria-pressed="${state.call.status === "listening"}">
                        ${state.call.status === "listening" ? `🛑 ${L("Detener micrófono", "Stop Listening")}` : `🎙️ ${L("Hablar respuesta", "Speak Answer")}`}
                      </button>`
                    : ""
                }
                <button type="button" class="btn btn-light rp-btn-sm" data-action="toggle-hints">
                  ${state.call.showHints ? `🙈 ${L("Ocultar opciones", "Hide Reply Options")}` : `🆘 ${L("¿Sin ideas? Ver opciones", "Need a hint? Show Replies")}`}
                </button>
                <button type="button" class="btn btn-light rp-btn-sm" data-action="shadow-current">
                  🐢 ${L("Repetir lento (Shadowing)", "Slow Replay (Shadowing)")}
                </button>
              </div>

              <div id="rp-interim-text" class="rp-interim-text">${
                state.call.interimSpeech ? `“${escapeHtml(state.call.interimSpeech)}”` : ""
              }</div>
              ${state.call.speechError ? `<p class="rp-error-note">${escapeHtml(state.call.speechError)}</p>` : ""}

              ${choicesHtml}

              <form class="rp-type-form" data-action="submit-typed">
                <input type="text" id="rp-type-input" class="rp-type-input"
                  placeholder="${L("O escribe tu respuesta en inglés aquí...", "Or type your English reply here...")}"
                  autocomplete="off" />
                <button type="submit" class="btn btn-dark rp-btn-sm">${L("Enviar", "Send")}</button>
              </form>
            </div>`
              : ""
          }
        </section>

        <!-- Sidebar: Live Mission & STAR Checklist -->
        <aside class="rp-sidebar-card" aria-label="${L("Checklist de Misión", "Mission Checklist")}">
          <h3>🎯 ${L("Checklist en vivo", "Live Checklist")}</h3>
          <ul class="rp-check-list">${checklistHtml}</ul>

          <div class="rp-sidebar-phrases">
            <h4>💬 ${L("Frases de rescate", "Lifeline Phrases")}</h4>
            <ul>
              ${sc.keyPhrases
                .map(
                  (p, i) => `
                  <li>
                    <button type="button" class="rp-mini-phrase-btn" data-action="speak-phrase" data-idx="${i}">
                      🔊 ${escapeHtml(p.en)}
                    </button>
                  </li>`
                )
                .join("")}
            </ul>
          </div>
        </aside>
      </div>
    `;
  }

  function renderScorecard() {
    const sc = state.selectedScenario;
    const results = state.call.turnResults;
    const avgScore = results.length
      ? Math.round(results.reduce((sum, r) => sum + r.points, 0) / results.length)
      : 0;
    const voiceTurns = results.filter((r) => r.method === "voice").length;

    const gradeMsg =
      avgScore >= 90
        ? L("¡Llamada impecable! Sonaste natural, claro y seguro.", "Outstanding call! You sounded natural, clear, and confident.")
        : avgScore >= 72
        ? L("¡Muy buen trabajo! Lograste el objetivo con buena fluidez.", "Great job! You achieved the goal smoothly.")
        : L("¡Escena completada! Revisa las mejoras nativas abajo e inténtalo de nuevo.", "Scene completed! Review the native upgrades below and try another round.");

    const reviewRows = results
      .map(
        (r, i) => `
        <div class="rp-review-item">
          <div class="rp-review-head">
            <span>${L("Turno", "Turn")} ${i + 1}</span>
            <span class="rp-tone-tag is-${r.matchedTone.type}">${escapeHtml(T(r.matchedTone))}</span>
          </div>
          <p class="rp-review-user"><strong>${L("Dijiste:", "You said:")}</strong> “${escapeHtml(r.userText)}”</p>
          <p class="rp-review-upgrade">💡 ${escapeHtml(r.upgrade)}</p>
          <div class="rp-review-native">
            <span><strong>${L("Versión nativa ideal:", "Native model:")}</strong> “${escapeHtml(r.bestLine)}”</span>
            <button type="button" class="rp-icon-btn" data-action="speak-text-raw" data-text="${escapeHtml(r.bestLine)}" title="${L("Escuchar", "Listen")}">🔊</button>
          </div>
        </div>`
      )
      .join("");

    return `
      <section class="rp-scorecard" aria-label="${L("Resumen de la llamada", "Post-Call Scorecard")}">
        <div class="rp-score-hero">
          <span class="rp-score-badge">${avgScore}%</span>
          <div>
            <h2>🎉 ${L("¡Escena Completada!", "Scene Complete!")} — ${escapeHtml(T(sc.title))}</h2>
            <p>${escapeHtml(gradeMsg)}</p>
          </div>
        </div>

        <div class="rp-score-metrics">
          <div class="rp-metric-box">
            <span class="rp-metric-val">${state.call.completedChecklist.length}/${sc.checklist.length}</span>
            <span class="rp-metric-label">${L("Objetivos logrados", "Goals Hit")}</span>
          </div>
          <div class="rp-metric-box">
            <span class="rp-metric-val">${formatClock(state.call.elapsedSec)}</span>
            <span class="rp-metric-label">${L("Duración", "Call Duration")}</span>
          </div>
          <div class="rp-metric-box">
            <span class="rp-metric-val">${voiceTurns}/${results.length}</span>
            <span class="rp-metric-label">${L("Turnos por voz", "Spoken Turns")}</span>
          </div>
        </div>

        <h3 class="rp-review-title">✨ ${L("Mejoras Nativas y Retroalimentación", "Native Upgrades & Feedback")}</h3>
        <div class="rp-review-list">${reviewRows}</div>

        <div class="rp-score-actions">
          <button type="button" class="btn btn-primary" data-action="retry-call">🔁 ${L("Repetir llamada", "Retry Call")}</button>
          <button type="button" class="btn btn-light" data-action="back-lobby">← ${L("Elegir otra escena", "Choose Another Scene")}</button>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     Tab 2: Interview STAR Coach & Self-Recorder
     ------------------------------------------------------------------------ */
  function renderInterviewCoach() {
    const drills = DATA.interviewDrills;
    const drill = drills[state.coach.selectedDrillIdx] || drills[0];
    const prog = loadProgress();

    const drillListHtml = drills
      .map((d, idx) => {
        const practiced = (prog.drills || {})[d.id] || 0;
        return `
          <button type="button" class="rp-drill-item ${idx === state.coach.selectedDrillIdx ? "active" : ""}"
            data-action="select-drill" data-idx="${idx}">
            <div class="rp-drill-item-top">
              <span class="badge badge-neutral">${escapeHtml(d.levelBadge)}</span>
              <span class="rp-drill-cat">${escapeHtml(T(d.category))}</span>
              ${practiced ? `<span class="badge rp-badge-done">✓ ×${practiced}</span>` : ""}
            </div>
            <span class="rp-drill-q">${escapeHtml(d.question)}</span>
          </button>`;
      })
      .join("");

    const checklistHtml = drill.checklist
      .map((item, idx) => {
        const key = `${drill.id}:${idx}`;
        const checked = Boolean(state.coach.checkedItems[key]);
        return `
          <label class="rp-star-check ${checked ? "is-checked" : ""}">
            <input type="checkbox" data-action="toggle-star-check" data-key="${key}" ${checked ? "checked" : ""} />
            <span class="rp-star-tag">${escapeHtml(item.tag)}</span>
            <span>${escapeHtml(T(item))}</span>
          </label>`;
      })
      .join("");

    const powerPhrasesHtml = drill.powerPhrases
      .map(
        (ph) => `
        <button type="button" class="rp-mini-phrase-btn" data-action="speak-text-raw" data-text="${escapeHtml(ph)}">
          🔊 ${escapeHtml(ph)}
        </button>`
      )
      .join("");

    return `
      <div class="rp-coach-layout">
        <aside class="rp-drill-sidebar" aria-label="${L("Preguntas de entrevista", "Interview Questions")}">
          <h3>💼 ${L("Banco de Preguntas", "Interview Prompts")}</h3>
          <div class="rp-drill-list">${drillListHtml}</div>
        </aside>

        <section class="rp-coach-stage">
          <div class="rp-coach-prompt-box">
            <div class="rp-card-badges" style="margin-bottom:0.5rem;">
              <span class="badge badge-warm">${escapeHtml(T(drill.category))}</span>
              <span class="badge badge-neutral">${escapeHtml(drill.levelBadge)}</span>
              <span class="badge badge-teal">⏱️ ${L("Ideal:", "Target:")} ~${drill.recommendedSeconds}s</span>
            </div>
            <h2 class="rp-coach-question">“${escapeHtml(drill.question)}”</h2>
            <p class="rp-coach-question-es">${escapeHtml(drill.questionEs)}</p>
            <div class="rp-coach-audio-row">
              <button type="button" class="btn btn-light rp-btn-sm" data-action="speak-text-raw" data-text="${escapeHtml(drill.question)}">
                🔊 ${L("Escuchar entrevistador", "Hear Interviewer")}
              </button>
              <button type="button" class="btn btn-light rp-btn-sm" data-action="speak-text-slow" data-text="${escapeHtml(drill.question)}">
                🐢 ${L("Escuchar lento (0.8×)", "Listen Slowly (0.8×)")}
              </button>
            </div>
          </div>

          <div class="rp-coach-grid">
            <!-- STAR Checklist -->
            <div class="rp-coach-panel">
              <h3>⭐ ${L("Checklist de Estructura / STAR", "Structure / STAR Checklist")}</h3>
              <p class="rp-panel-sub">${L("Marca cada bloque mientras hablas o revisas tu grabación:", "Check off each element as you speak or review your recording:")}</p>
              <div class="rp-star-list">${checklistHtml}</div>
              <h4 style="margin-top:1rem;">💡 ${L("Frases de arranque (toca para oír)", "Power Openers (tap to hear)")}</h4>
              <div class="rp-power-list">${powerPhrasesHtml}</div>
            </div>

            <!-- Timer & Voice Recorder -->
            <div class="rp-coach-panel">
              <h3>🎙️ ${L("Temporizador y Grabadora de Voz", "Timer & Self-Recorder")}</h3>

              <div class="rp-coach-timer-bar">
                <span id="rp-coach-timer-display" class="rp-coach-timer-clock">
                  ${state.coach.timerDuration > 0 ? formatClock(state.coach.timerRemaining) : "∞"}
                </span>
                <select class="rp-coach-select" data-action="set-coach-timer" aria-label="${L("Duración del temporizador", "Timer duration")}">
                  <option value="0" ${state.coach.timerDuration === 0 ? "selected" : ""}>${L("Sin límite", "No timer")}</option>
                  <option value="30" ${state.coach.timerDuration === 30 ? "selected" : ""}>30s</option>
                  <option value="60" ${state.coach.timerDuration === 60 ? "selected" : ""}>60s</option>
                  <option value="90" ${state.coach.timerDuration === 90 ? "selected" : ""}>90s</option>
                </select>
                <button type="button" class="btn btn-light rp-btn-sm" data-action="toggle-coach-timer" ${state.coach.timerDuration === 0 ? "disabled" : ""}>
                  ${state.coach.timerRunning ? "⏸" : "▶"}
                </button>
                <button type="button" class="btn btn-light rp-btn-sm" data-action="reset-coach-timer" ${state.coach.timerDuration === 0 ? "disabled" : ""}>↺</button>
              </div>

              <div class="rp-recorder-box">
                ${
                  recorderSupported
                    ? `
                    <button type="button" class="btn btn-primary rp-mic-btn ${state.coach.isRecording ? "is-recording" : ""}" data-action="toggle-record">
                      ${
                        state.coach.isRecording
                          ? `🛑 ${L("Detener grabación", "Stop Recording")} (<span id="rp-rec-clock">${formatClock(state.coach.recordingSec)}</span>)`
                          : `🎙️ ${L("Grabar mi respuesta", "Record My Answer")}`
                      }
                    </button>`
                    : `<p class="rp-error-note">${L("Tu navegador no soporta grabación de audio local. Usa el bloc de notas abajo.", "Your browser doesn't support local audio recording. Use the notes scratchpad below.")}</p>`
                }
                ${state.coach.recordingError ? `<p class="rp-error-note">${escapeHtml(state.coach.recordingError)}</p>` : ""}

                ${
                  state.coach.recordingUrl
                    ? `
                    <div class="rp-playback-card">
                      <p><strong>🎧 ${L("Tu grabación (escúchate y compárate):", "Your Recording (listen & compare):")}</strong></p>
                      <audio controls src="${state.coach.recordingUrl}" class="rp-audio-player"></audio>
                    </div>`
                    : ""
                }
              </div>

              <div class="rp-model-box">
                <div class="rp-model-head">
                  <h4>🗣️ ${L("Respuesta Modelo Nativa", "Native Model Answer")}</h4>
                  <div class="rp-model-btns">
                    <button type="button" class="btn btn-dark rp-btn-sm" data-action="speak-model">🔊 ${L("Oír modelo", "Play Model")}</button>
                    <button type="button" class="btn btn-light rp-btn-sm" data-action="toggle-model-text">
                      ${state.coach.showModelText ? L("Ocultar texto", "Hide Script") : L("Ver texto", "Show Script")}
                    </button>
                  </div>
                </div>
                ${
                  state.coach.showModelText
                    ? `<p class="rp-model-script">“${escapeHtml(drill.modelAnswer)}”</p>`
                    : `<p class="rp-panel-sub">${L("Escucha primero el audio modelo y luego compara con el texto.", "Listen to the model audio first, then reveal the script to compare.")}</p>`
                }
              </div>

              <div class="rp-notes-box">
                <label for="rp-coach-notes">${L("Tus notas / guion rápido (opcional):", "Your quick bullet notes (optional):")}</label>
                <textarea id="rp-coach-notes" rows="3" placeholder="${L("S: ...  T: ...  A: ...  R: ...", "S: ...  T: ...  A: ...  R: ...")}">${escapeHtml(state.coach.notes)}</textarea>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Master Render
     ------------------------------------------------------------------------ */
  function render() {
    let bodyHtml = "";
    if (state.studioTab === "interview-coach") {
      bodyHtml = renderInterviewCoach();
    } else if (state.view === "briefing" && state.selectedScenario) {
      bodyHtml = renderBriefing();
    } else if (state.view === "active" && state.selectedScenario) {
      bodyHtml = renderActiveCall();
    } else if (state.view === "scorecard" && state.selectedScenario) {
      bodyHtml = renderScorecard();
    } else {
      bodyHtml = renderLobby();
    }

    root.innerHTML = `${renderStudioTabs()}${bodyHtml}`;
  }

  /* ------------------------------------------------------------------------
     Event Delegation
     ------------------------------------------------------------------------ */
  root.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.getAttribute("data-action");

    switch (action) {
      case "switch-tab": {
        const tab = btn.getAttribute("data-tab");
        if (tab && tab !== state.studioTab) {
          stopSpeaking();
          clearCallTimers();
          clearCoachTimers();
          state.studioTab = tab;
          render();
        }
        break;
      }
      case "filter-cat":
        state.categoryFilter = btn.getAttribute("data-cat") || "all";
        render();
        break;
      case "filter-level":
        state.levelFilter = btn.getAttribute("data-level") || "all";
        render();
        break;
      case "open-briefing":
        openBriefing(btn.getAttribute("data-id"));
        break;
      case "back-lobby":
      case "end-call":
        exitToLobby();
        break;
      case "start-call":
      case "retry-call":
        startScenarioCall();
        break;
      case "speak-phrase": {
        const idx = Number(btn.getAttribute("data-idx"));
        const p = state.selectedScenario && state.selectedScenario.keyPhrases[idx];
        if (p) speakText(p.en, state.settings.speechRate);
        break;
      }
      case "speak-text-raw": {
        const txt = btn.getAttribute("data-text");
        if (txt) speakText(txt, 1.0);
        break;
      }
      case "speak-text-slow": {
        const txt = btn.getAttribute("data-text");
        if (txt) speakText(txt, 0.8);
        break;
      }
      case "replay-msg": {
        const idx = Number(btn.getAttribute("data-idx"));
        const msg = state.call.transcript[idx];
        if (msg) speakText(msg.text, state.settings.speechRate);
        break;
      }
      case "shadow-msg": {
        const idx = Number(btn.getAttribute("data-idx"));
        const msg = state.call.transcript[idx];
        if (msg) speakText(msg.text, 0.78);
        break;
      }
      case "shadow-current": {
        const sc = state.selectedScenario;
        const turn = sc && sc.turns[state.call.turnIdx];
        if (turn) speakText(turn.speakerLine, 0.78);
        break;
      }
      case "toggle-trans": {
        const idx = Number(btn.getAttribute("data-idx"));
        state.call.revealedTranslations[idx] = !state.call.revealedTranslations[idx];
        render();
        break;
      }
      case "toggle-captions-live":
        state.settings.showCaptions = !state.settings.showCaptions;
        render();
        break;
      case "toggle-hints":
        state.call.showHints = !state.call.showHints;
        render();
        break;
      case "toggle-mic":
        toggleVoiceRecognition();
        break;
      case "pick-choice": {
        const cIdx = Number(btn.getAttribute("data-cidx"));
        const sc = state.selectedScenario;
        const turn = sc && sc.turns[state.call.turnIdx];
        if (turn && turn.choices[cIdx]) {
          submitUserReply(turn.choices[cIdx].text, "tap", cIdx);
        }
        break;
      }
      // Interview Coach actions
      case "select-drill": {
        const idx = Number(btn.getAttribute("data-idx"));
        stopSpeaking();
        clearCoachTimers();
        state.coach.selectedDrillIdx = idx;
        const drill = DATA.interviewDrills[idx];
        state.coach.timerDuration = drill ? drill.recommendedSeconds : 60;
        state.coach.timerRemaining = state.coach.timerDuration;
        state.coach.showModelText = false;
        state.coach.recordingError = "";
        render();
        break;
      }
      case "toggle-coach-timer":
        toggleCoachTimer();
        break;
      case "reset-coach-timer":
        resetCoachTimer();
        break;
      case "toggle-record":
        toggleAudioRecording();
        break;
      case "speak-model": {
        const drill = DATA.interviewDrills[state.coach.selectedDrillIdx];
        if (drill) speakText(drill.modelAnswer, 0.96);
        break;
      }
      case "toggle-model-text":
        state.coach.showModelText = !state.coach.showModelText;
        render();
        break;
      default:
        break;
    }
  });

  root.addEventListener("change", (e) => {
    const el = e.target;
    const action = el.getAttribute("data-action");
    if (!action) return;

    if (action === "set-speed") {
      state.settings.speechRate = Number(el.value) || 1.0;
    } else if (action === "set-timer") {
      state.settings.turnTimerSec = Number(el.value) || 0;
    } else if (action === "toggle-captions") {
      state.settings.showCaptions = Boolean(el.checked);
    } else if (action === "toggle-star-check") {
      const key = el.getAttribute("data-key");
      state.coach.checkedItems[key] = Boolean(el.checked);
      render();
    } else if (action === "set-coach-timer") {
      clearCoachTimers();
      state.coach.timerDuration = Number(el.value) || 0;
      state.coach.timerRemaining = state.coach.timerDuration;
      render();
    }
  });

  root.addEventListener("input", (e) => {
    if (e.target && e.target.id === "rp-coach-notes") {
      state.coach.notes = e.target.value;
    }
  });

  root.addEventListener("submit", (e) => {
    const form = e.target.closest("[data-action='submit-typed']");
    if (!form) return;
    e.preventDefault();
    const input = form.querySelector("#rp-type-input");
    const val = input ? input.value.trim() : "";
    if (!val) return;
    submitUserReply(val, "type");
  });

  // Re-render smoothly when user switches global ES/EN language toggle
  const langObserver = new MutationObserver(() => render());
  langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  // Clean up media/speech on page leave
  window.addEventListener("beforeunload", () => {
    stopSpeaking();
    clearCallTimers();
    clearCoachTimers();
  });

  render();
})();
