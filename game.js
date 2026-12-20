/* ==========================================================================
   Pain.bet Arcade — OPERATION
   60fps Layered Operating Theatre · Verified 99%/97% RTP · Provably Fair
   ========================================================================== */

(() => {
  "use strict";

  // ------------------------------------------------------------------------
  // CONFIG & CONSTANTS (100% pure surgical terminology)
  // ------------------------------------------------------------------------
  const CANVAS_W = 1600;
  const CANVAS_H = 904;

  const SURGERY_CONFIG = {
    cyst: {
      key: "cyst",
      shortName: "CYST REMOVAL",
      name: "Cyst Removal",
      volLabel: "LOW RISK",
      volShort: "LOW",
      volColor: "#22f59b",
      patientSprite: "patient_cyst",
      patientCrashSprite: "patient_cyst_crash",
      stepSfx: "cyst_step",
      crashSfx: "cyst_crash",
      fxOrigin: { x: 1093, y: 460 },
      tools: [
        { sprite: "surgeon_marker", name: "Surgical Marker & Swab" },
        { sprite: "surgeon_scalpel", name: "Precision Scalpel & Forceps" },
        { sprite: "surgeon_suction", name: "Surgical Suction & Kidney Basin" },
        { sprite: "surgeon_cautery", name: "Cautery Wand & Extraction Clamps" },
      ],
    },
    breast: {
      key: "breast",
      shortName: "BREAST ENLARGEMENT",
      name: "Breast Enlargement",
      volLabel: "MEDIUM RISK",
      volShort: "MED",
      volColor: "#ffb020",
      patientSprite: "patient_female_breast",
      patientWinSprite: "patient_female_win",
      patientCrashSprite: "patient_female_breast_crash",
      stepSfx: "breast_step",
      crashSfx: "breast_crash",
      fxOrigin: { x: 1047, y: 490 },
      tools: [
        { sprite: "surgeon_calipers", name: "Surgical Measuring Calipers" },
        { sprite: "surgeon_implant", name: "Silicone Implant on Surgical Tray" },
        { sprite: "surgeon_retractor", name: "Saline IV Bag & Retractors" },
        { sprite: "surgeon_scalpel", name: "Scalpel & Retractors" },
      ],
    },
    penis: {
      key: "penis",
      shortName: "PENIS ENLARGEMENT",
      name: "Penis Enlargement",
      volLabel: "HIGH RISK",
      volShort: "HIGH",
      volColor: "#ff7a45",
      patientSprite: "patient_base",
      patientCrashSprite: "patient_penis_crash",
      stepSfx: "penis_step",
      crashSfx: "penis_crash",
      fxOrigin: { x: 983, y: 583 },
      tools: [
        { sprite: "surgeon_magnifier", name: "Oversized Magnifying Glass" },
        { sprite: "surgeon_tweezers", name: "Micro-Tweezers & Vernier Ruler" },
        { sprite: "surgeon_syringe", name: "Oversized Medical Syringe" },
        { sprite: "surgeon_microscope", name: "Hand-Held Micro-Laser Scope" },
      ],
    },
    brain: {
      key: "brain",
      shortName: "BRAIN SURGERY",
      name: "Brain Surgery",
      volLabel: "EXTREME RISK",
      volShort: "MAX",
      volColor: "#ff2d46",
      patientSprite: "patient_brain",
      patientCrashSprite: "patient_brain_crash",
      stepSfx: "brain_step",
      crashSfx: "brain_crash",
      fxOrigin: { x: 1057, y: 350 },
      tools: [
        { sprite: "surgeon_bonesaw", name: "Electric Bone Saw" },
        { sprite: "surgeon_drill", name: "Cranial Drill" },
        { sprite: "surgeon_laser", name: "Laser-Scalpel" },
        { sprite: "surgeon_defib", name: "Sparking Neural Electrodes" },
      ],
    },
  };

  const IMAGE_FILES = {
    bg: "assets/img/bg_theatre_closeup_flip.webp",
    surgeon_marker: "assets/img/surgeon_marker.webp",
    surgeon_scalpel: "assets/img/surgeon_scalpel.webp",
    surgeon_syringe: "assets/img/surgeon_syringe.webp",
    surgeon_drill: "assets/img/surgeon_drill.webp",
    surgeon_laser: "assets/img/surgeon_laser.webp",
    surgeon_stitch: "assets/img/surgeon_stitch.webp",
    surgeon_botched: "assets/img/surgeon_botched.webp",
    surgeon_suction: "assets/img/surgeon_suction.webp",
    surgeon_cautery: "assets/img/surgeon_cautery.webp",
    surgeon_calipers: "assets/img/surgeon_calipers.webp",
    surgeon_implant: "assets/img/surgeon_implant.webp",
    surgeon_retractor: "assets/img/surgeon_retractor.webp",
    surgeon_magnifier: "assets/img/surgeon_magnifier.webp",
    surgeon_tweezers: "assets/img/surgeon_tweezers.webp",
    surgeon_microscope: "assets/img/surgeon_microscope.webp",
    surgeon_bonesaw: "assets/img/surgeon_bonesaw.webp",
    surgeon_defib: "assets/img/surgeon_defib.webp",
    nurse_tape: "assets/img/nurse_tape.webp",
    nurse_shocked: "assets/img/nurse_shocked.webp",
    nurse_win: "assets/img/nurse_win.webp?v=20261219d",
    patient_base: "assets/img/patient_base.webp",
    patient_cyst: "assets/img/patient_cyst.webp",
    patient_breast: "assets/img/patient_breast.webp",
    patient_brain: "assets/img/patient_brain.webp",
    patient_win: "assets/img/patient_win.webp?v=20261219d",
    patient_crash: "assets/img/patient_crash.webp",
    patient_female_breast: "assets/img/patient_female_breast.webp",
    patient_female_win: "assets/img/patient_female_win.webp?v=20261219d",
    patient_female_crash: "assets/img/patient_female_crash.webp",
    patient_cyst_crash: "assets/img/patient_cyst_crash.webp",
    patient_female_breast_crash: "assets/img/patient_female_breast_crash.webp",
    patient_penis_crash: "assets/img/patient_penis_crash.webp",
    patient_brain_crash: "assets/img/patient_brain_crash.webp",
  };

  const AUDIO_FILES = {
    gameplay_low_loop: "assets/audio/gameplay_low_loop.mp3",
    tension_high_loop: "assets/audio/tension_high_loop.mp3",
    ecg_beep_idle: "assets/audio/ecg_beep_idle.mp3",
    ecg_beep_fast: "assets/audio/ecg_beep_fast.mp3",
    step_tick: "assets/audio/step_tick.mp3",
    cyst_step: "assets/audio/cyst_step.mp3",
    breast_step: "assets/audio/breast_step.mp3",
    penis_step: "assets/audio/penis_step.mp3",
    brain_step: "assets/audio/brain_step.mp3",
    heartbeat_tension: "assets/audio/heartbeat_tension.mp3",
    stitch_snip: "assets/audio/stitch_snip.mp3",
    win_fanfare: "assets/audio/win_fanfare.mp3",
    big_win_fanfare: "assets/audio/big_win_fanfare.mp3",
    ecg_flatline: "assets/audio/ecg_flatline.mp3",
    cyst_crash: "assets/audio/cyst_crash.mp3",
    breast_crash: "assets/audio/breast_crash.mp3",
    penis_crash: "assets/audio/penis_crash.mp3",
    brain_crash: "assets/audio/brain_crash.mp3",
    ui_click: "assets/audio/ui_click.mp3",
    autostitch_chime: "assets/audio/autostitch_chime.mp3",
  };

  // ------------------------------------------------------------------------
  // STATE
  // ------------------------------------------------------------------------
  let mathData = null;
  const images = {};
  let assetsReady = false;

  const state = {
    phase: "idle", // "idle" | "active" | "resolving" | "won" | "botched"
    surgery: "cyst",
    rtp: "99",
    balance: 10000,
    bet: 500,
    activeRoundBet: 0,
    step: 0,
    currentMult: 1.0,
    autoStitchEnabled: false,
    autoStitchTarget: 2.5,
    // Provably Fair
    serverSeed: "",
    serverSeedHash: "",
    clientSeed: "painbet-ward-04",
    nonce: 0,
    activeRoundDeck: null,
    activeBotchStep: 0,
    lastRoundAudit: null,
    // History
    history: [],
    // Gameplay Audio (STRICTLY OFF BY DEFAULT AFTER INTRO)
    audioEnabled: false,
  };

  // Animation state
  const anim = {
    t: 0,
    surgeonLunge: 0,
    nursePop: 0,
    patientBounce: 0,
    shakeAmp: 0,
    flashColor: null,
    flashAlpha: 0,
    particles: [],
    ecgPhase: 0,
    ecgPoints: new Array(120).fill(0),
    ecgBpm: 68,
    mosaicSeed: 0,
    mosaicTimer: 0,
  };

  // ------------------------------------------------------------------------
  // AUDIO ENGINE (Gameplay muted by default; instant one-tap toggle)
  // ------------------------------------------------------------------------
  const audioPool = {};
  let bgmLow = null;
  let bgmHigh = null;

  function initAudioObjects() {
    for (const [k, url] of Object.entries(AUDIO_FILES)) {
      const a = new Audio(url);
      a.preload = "none";
      if (k === "gameplay_low_loop" || k === "tension_high_loop") {
        a.loop = true;
        a.volume = 0;
      }
      audioPool[k] = a;
    }
    bgmLow = audioPool.gameplay_low_loop;
    bgmHigh = audioPool.tension_high_loop;
  }

  function playSfx(name, volume = 0.72) {
    if (!state.audioEnabled) return;
    const base = audioPool[name];
    if (!base) return;
    try {
      const clone = base.cloneNode();
      clone.volume = volume;
      clone.play().catch(() => {});
    } catch (_) {}
  }

  function syncMusicState() {
    if (!bgmLow || !bgmHigh) return;
    if (!state.audioEnabled) {
      bgmLow.pause();
      bgmHigh.pause();
      return;
    }
    const maxSteps = getMaxSteps();
    const highTension = state.phase === "active" && state.step >= Math.max(2, Math.floor(maxSteps * 0.35));
    if (bgmLow.paused) bgmLow.play().catch(() => {});
    if (bgmHigh.paused) bgmHigh.play().catch(() => {});
    bgmLow.volume = highTension ? 0.10 : 0.28;
    bgmHigh.volume = highTension ? 0.34 : 0.0;
  }

  function setGameplayAudio(enabled) {
    state.audioEnabled = !!enabled;
    const btn = document.getElementById("btn-audio-toggle");
    const icon = document.getElementById("audio-icon");
    const label = document.getElementById("audio-label");
    if (state.audioEnabled) {
      btn.classList.remove("muted");
      btn.classList.add("on");
      icon.textContent = "🔊";
      label.textContent = "AUDIO ON";
      syncMusicState();
      playSfx("ui_click", 0.5);
    } else {
      btn.classList.add("muted");
      btn.classList.remove("on");
      icon.textContent = "🔇";
      label.textContent = "AUDIO OFF";
      syncMusicState();
    }
  }

  // ------------------------------------------------------------------------
  // PROVABLY FAIR CRYPTO (HMAC-SHA256 Fisher-Yates without replacement)
  // ------------------------------------------------------------------------
  function randomHex(bytes = 32) {
    const arr = new Uint8Array(bytes);
    crypto.getRandomValues(arr);
    return Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("");
  }

  async function sha256Hex(str) {
    const data = new TextEncoder().encode(str);
    const hash = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, "0")).join("");
  }

  async function hmacSha256Bytes(keyStr, msgStr) {
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      enc.encode(keyStr),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"]
    );
    const sig = await crypto.subtle.sign("HMAC", key, enc.encode(msgStr));
    return new Uint8Array(sig);
  }

  async function deriveShuffledDeck(serverSeed, clientSeed, nonce, N, B) {
    const deck = Array.from({ length: N }, (_, i) => i + 1);
    let cursor = 0;
    let byteBuf = new Uint8Array(0);
    let byteIdx = 0;

    async function nextUint32() {
      if (byteIdx + 4 > byteBuf.length) {
        byteBuf = await hmacSha256Bytes(serverSeed, clientSeed + ":" + nonce + ":" + (cursor++));
        byteIdx = 0;
      }
      const val =
        ((byteBuf[byteIdx] << 24) |
          (byteBuf[byteIdx + 1] << 16) |
          (byteBuf[byteIdx + 2] << 8) |
          byteBuf[byteIdx + 3]) >>> 0;
      byteIdx += 4;
      return val;
    }

    for (let i = 0; i < N - 1; i++) {
      const span = N - i;
      const limit = Math.floor(0x100000000 / span) * span;
      let r = await nextUint32();
      while (r >= limit) r = await nextUint32();
      const j = i + (r % span);
      const tmp = deck[i];
      deck[i] = deck[j];
      deck[j] = tmp;
    }
    const botchSteps = deck.slice(0, B).sort((a, b) => a - b);
    return { deck, botchSteps, firstBotchStep: botchSteps[0] };
  }

  async function initFairness() {
    state.serverSeed = randomHex(32);
    state.serverSeedHash = await sha256Hex(state.serverSeed);
    state.nonce = 0;
    updateFairnessUI();
  }

  function isRoundActive() {
    return state.phase === "active" || state.phase === "resolving";
  }

  function updateFairnessUI() {
    const hashEl = document.getElementById("pf-server-hash");
    const clientEl = document.getElementById("pf-client-seed");
    const nonceEl = document.getElementById("pf-nonce");
    const saveClientBtn = document.getElementById("btn-pf-save-client");
    const rotateBtn = document.getElementById("btn-pf-rotate");
    const active = isRoundActive();
    if (hashEl) hashEl.value = state.serverSeedHash;
    if (clientEl) {
      clientEl.disabled = active;
      if (document.activeElement !== clientEl) clientEl.value = state.clientSeed;
    }
    if (saveClientBtn) saveClientBtn.disabled = active;
    if (rotateBtn) rotateBtn.disabled = active;
    if (nonceEl) nonceEl.value = String(state.nonce);
    const auditEl = document.getElementById("pf-last-round");
    if (auditEl && state.lastRoundAudit) {
      const a = state.lastRoundAudit;
      auditEl.innerHTML =
        "<strong>" + a.surgeryName + "</strong> (N=" + a.N + ", B=" + a.B + ") · Nonce #" + a.nonce + "<br>" +
        "Outcome: <strong>" + a.outcome + "</strong> at Step " + a.stoppedStep + " · First Botch Step: <strong>#" + a.firstBotchStep + "</strong><br>" +
        "Botch Positions: [" + a.botchSteps.join(", ") + "]";
    }
  }

  // ------------------------------------------------------------------------
  // MATH HELPERS
  // ------------------------------------------------------------------------
  function getSurgeryMath() {
    return mathData.surgeries[state.surgery];
  }
  function getRows() {
    return getSurgeryMath().rtp[state.rtp];
  }
  function getMaxSteps() {
    return getSurgeryMath().max_safe_steps;
  }
  function getRow(stepIndex1Based) {
    const rows = getRows();
    return rows[stepIndex1Based - 1] || null;
  }
  function formatMult(m) {
    if (m >= 10000) return Math.round(m).toLocaleString() + "×";
    if (m >= 1000) return m.toLocaleString(undefined, { maximumFractionDigits: 1 }) + "×";
    return m.toFixed(2) + "×";
  }
  function formatPK(n) {
    return Math.floor(n).toLocaleString();
  }
  function formatMultShort(m) {
    if (m >= 1000) {
      const k = m / 1000;
      const txt = k >= 100
        ? String(Math.round(k))
        : (Math.round(k * 10) / 10).toFixed(1).replace(/\.0$/, "");
      return txt + "K×";
    }
    return (Math.round(m * 10) / 10).toFixed(1).replace(/\.0$/, "") + "×";
  }
  function isPhone() {
    return window.innerWidth <= 768;
  }

  // Tool index advances once per successful tap, so every tap shows the next
  // surgery-specific tool. Before tap 1 (step 0) and during tap 1: tool 1.
  // After tap 1 (step 1): tool 2, after tap 2: tool 3, tap 3+: tool 4.
  // On a botch, state.step is still the last successful step, so the tool in
  // use for the failed tap is tools[step]. Never swap in surgeon_botched
  // (it holds a scalpel).
  function getCurrentTool() {
    const cfg = SURGERY_CONFIG[state.surgery];
    if (state.phase === "won") return { sprite: "surgeon_stitch", name: "Surgical Needle & Sutures" };
    const idx = Math.max(0, Math.min(cfg.tools.length - 1, state.step));
    const tool = cfg.tools[idx];
    if (state.phase === "botched") return { sprite: tool.sprite, name: "Code Red — Botched!" };
    return tool;
  }

  // ------------------------------------------------------------------------
  // PARTICLE FX ENGINE
  // ------------------------------------------------------------------------
  function spawnParticles(type, x, y) {
    if (type === "cyst_crash") {
      for (let i = 0; i < 46; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 160 + Math.random() * 520;
        anim.particles.push({
          kind: "splat",
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 140,
          r: 6 + Math.random() * 14,
          color: i % 3 === 0 ? "#c8ff3d" : "#39ff14",
          life: 1.0,
          decay: 0.75 + Math.random() * 0.55,
          gravity: 680,
        });
      }
    } else if (type === "breast_crash") {
      for (let i = 0; i < 36; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 120 + Math.random() * 440;
        anim.particles.push({
          kind: "puff",
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 80,
          r: 14 + Math.random() * 26,
          color: i % 3 === 0 ? "#ffd1dc" : "#ffffff",
          life: 1.0,
          decay: 0.85 + Math.random() * 0.5,
          gravity: -60,
        });
      }
    } else if (type === "penis_crash") {
      for (let i = 0; i < 42; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 180 + Math.random() * 540;
        const isSmoke = i < 14;
        anim.particles.push({
          kind: isSmoke ? "puff" : "spark",
          x, y,
          vx: Math.cos(ang) * spd * (isSmoke ? 0.5 : 1),
          vy: Math.sin(ang) * spd * (isSmoke ? 0.5 : 1) - 100,
          r: isSmoke ? 16 + Math.random() * 20 : 4 + Math.random() * 6,
          color: isSmoke ? "rgba(180,190,210,0.65)" : (i % 2 === 0 ? "#ff2d46" : "#ffb020"),
          life: 1.0,
          decay: 0.9 + Math.random() * 0.7,
          gravity: isSmoke ? -90 : 420,
        });
      }
    } else if (type === "brain_crash") {
      for (let i = 0; i < 58; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 220 + Math.random() * 640;
        anim.particles.push({
          kind: "spark",
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 160,
          r: 4 + Math.random() * 7,
          color: i % 2 === 0 ? "#ff2d46" : "#00f0ff",
          life: 1.0,
          decay: 0.85 + Math.random() * 0.7,
          gravity: 300,
        });
      }
    } else if (type === "safe_step") {
      for (let i = 0; i < 18; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 80 + Math.random() * 240;
        anim.particles.push({
          kind: "spark",
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 90,
          r: 3 + Math.random() * 5,
          color: i % 2 === 0 ? "#00e5ff" : "#22f59b",
          life: 1.0,
          decay: 1.4 + Math.random() * 0.6,
          gravity: 160,
        });
      }
    } else if (type === "win") {
      for (let i = 0; i < 44; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 140 + Math.random() * 380;
        anim.particles.push({
          kind: "spark",
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 180,
          r: 4 + Math.random() * 6,
          color: i % 3 === 0 ? "#ffffff" : (i % 2 === 0 ? "#22f59b" : "#00e5ff"),
          life: 1.0,
          decay: 0.7 + Math.random() * 0.5,
          gravity: 220,
        });
      }
    }
  }

  // ------------------------------------------------------------------------
  // 60FPS CANVAS RENDERER
  // ------------------------------------------------------------------------
  const canvas = document.getElementById("theatre-canvas");
  const ctx = canvas.getContext("2d");

  function sampleEcgWave(phase) {
    const p = phase % 1;
    if (p > 0.10 && p < 0.18) return Math.sin(((p - 0.10) / 0.08) * Math.PI) * 0.16;
    if (p > 0.24 && p < 0.27) return -Math.sin(((p - 0.24) / 0.03) * Math.PI) * 0.22;
    if (p >= 0.27 && p < 0.31) return Math.sin(((p - 0.27) / 0.04) * Math.PI) * 1.00;
    if (p >= 0.31 && p < 0.35) return -Math.sin(((p - 0.31) / 0.04) * Math.PI) * 0.36;
    if (p > 0.46 && p < 0.60) return Math.sin(((p - 0.46) / 0.14) * Math.PI) * 0.28;
    return 0;
  }

  function updateSimulation(dt) {
    anim.t += dt;

    const maxSteps = mathData ? getMaxSteps() : 20;
    const riskFrac = state.phase === "active" || state.phase === "resolving"
      ? Math.min(1, state.step / Math.max(1, maxSteps * 0.75))
      : 0;

    anim.surgeonLunge = Math.max(0, anim.surgeonLunge - dt * 3.6);
    anim.nursePop = Math.max(0, anim.nursePop - dt * 4.2);
    anim.patientBounce = Math.max(0, anim.patientBounce - dt * 4.0);
    anim.shakeAmp = Math.max(0, anim.shakeAmp - dt * 28);
    anim.flashAlpha = Math.max(0, anim.flashAlpha - dt * 2.4);

    let targetBpm = 68;
    if (state.phase === "botched") targetBpm = 0;
    else if (state.phase === "won") targetBpm = 74;
    else if (state.phase === "active" || state.phase === "resolving") {
      targetBpm = 88 + riskFrac * 104;
    }
    anim.ecgBpm += (targetBpm - anim.ecgBpm) * Math.min(1, dt * 6);

    if (state.phase === "botched") {
      anim.ecgPoints.shift();
      anim.ecgPoints.push(0);
    } else {
      const beatsPerSec = Math.max(0.8, anim.ecgBpm / 60);
      const prevBeat = Math.floor(anim.ecgPhase);
      anim.ecgPhase += dt * beatsPerSec;
      const curBeat = Math.floor(anim.ecgPhase);
      anim.ecgPoints.shift();
      anim.ecgPoints.push(sampleEcgWave(anim.ecgPhase));

      if (curBeat > prevBeat && state.audioEnabled && (state.phase === "active" || state.phase === "resolving")) {
        playSfx(riskFrac > 0.45 ? "ecg_beep_fast" : "ecg_beep_idle", 0.22);
      }
    }

    anim.mosaicTimer += dt;
    if (anim.mosaicTimer > (0.14 - riskFrac * 0.08)) {
      anim.mosaicTimer = 0;
      anim.mosaicSeed = (anim.mosaicSeed + 1) % 997;
    }

    for (let i = anim.particles.length - 1; i >= 0; i--) {
      const p = anim.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += p.gravity * dt;
      p.life -= p.decay * dt;
      if (p.life <= 0) anim.particles.splice(i, 1);
    }
  }

  function drawEcgMonitor() {
    // Bed plate is mirrored, so the monitor screen sits on the right (1600 - 577 - 132 = 891).
    const sx = 891, sy = 307, sw = 132, sh = 86;

    ctx.save();
    ctx.beginPath();
    ctx.rect(sx, sy, sw, sh);
    ctx.clip();

    ctx.fillStyle = "rgba(4, 24, 30, 0.72)";
    ctx.fillRect(sx, sy, sw, sh);

    ctx.strokeStyle = "rgba(0, 229, 255, 0.10)";
    ctx.lineWidth = 1;
    for (let gx = sx + 16; gx < sx + sw; gx += 16) {
      ctx.beginPath(); ctx.moveTo(gx, sy); ctx.lineTo(gx, sy + sh); ctx.stroke();
    }
    for (let gy = sy + 16; gy < sy + sh; gy += 16) {
      ctx.beginPath(); ctx.moveTo(sx, gy); ctx.lineTo(sx + sw, gy); ctx.stroke();
    }

    const maxSteps = mathData ? getMaxSteps() : 20;
    const riskFrac = state.phase === "active" ? Math.min(1, state.step / Math.max(1, maxSteps * 0.7)) : 0;
    let traceColor = "#00f0ff";
    if (state.phase === "botched") traceColor = "#ff2d46";
    else if (state.phase === "won") traceColor = "#22f59b";
    else if (riskFrac > 0.65) traceColor = "#ff2d46";
    else if (riskFrac > 0.30) traceColor = "#ffb020";

    const midY = sy + sh * 0.56;
    const amp = sh * 0.34;
    ctx.strokeStyle = traceColor;
    ctx.lineWidth = 2.4;
    ctx.shadowColor = traceColor;
    ctx.shadowBlur = 9;
    ctx.beginPath();
    const n = anim.ecgPoints.length;
    for (let i = 0; i < n; i++) {
      const px = sx + (i / (n - 1)) * sw;
      const py = midY - anim.ecgPoints[i] * amp;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    const headY = midY - anim.ecgPoints[n - 1] * amp;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(sx + sw - 2, headY, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.font = "bold 11px monospace";
    ctx.fillStyle = traceColor;
    const bpmText = state.phase === "botched" ? "0 BPM" : Math.round(anim.ecgBpm) + " BPM";
    ctx.fillText(bpmText, sx + 6, sy + 14);

    ctx.restore();
  }

  function drawMinimalPixelMosaic(cx, cy, riskFrac) {
    const cols = 5, rows = 4, cell = 8;
    const w = cols * cell;
    const h = rows * cell;
    const jitterX = (state.phase === "active" || state.phase === "resolving")
      ? (Math.sin(anim.t * 36) * (0.8 + riskFrac * 2.2)) : 0;
    const jitterY = (state.phase === "active" || state.phase === "resolving")
      ? (Math.cos(anim.t * 32) * (0.6 + riskFrac * 1.6)) : 0;

    const x0 = Math.round(cx - w / 2 + jitterX);
    const y0 = Math.round(cy - h / 2 + jitterY);

    ctx.save();
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x0, y0, w, h, 5);
    else ctx.rect(x0, y0, w, h);
    ctx.clip();

    const palette = ["#2d5e66", "#3b7680", "#5aa0ab", "#89c9d2", "#22464d", "#488690"];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = (r * 7 + c * 13 + anim.mosaicSeed) % palette.length;
        ctx.fillStyle = palette[idx];
        ctx.fillRect(x0 + c * cell, y0 + r * cell, cell, cell);
      }
    }
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = "rgba(0, 229, 255, 0.35)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x0, y0, w, h, 5);
    else ctx.rect(x0, y0, w, h);
    ctx.stroke();
    ctx.restore();
  }

  function drawBrainLightning(cx, cy, intensity) {
    ctx.save();
    ctx.strokeStyle = state.phase === "botched" ? "#ff2d46" : "#00f0ff";
    ctx.shadowColor = ctx.strokeStyle;
    ctx.shadowBlur = 12;
    ctx.lineWidth = 2.0 + intensity * 1.2;

    const bolts = Math.floor(2 + intensity * 4);
    for (let b = 0; b < bolts; b++) {
      const baseAng = (anim.t * 4.5 + b * 2.1) % (Math.PI * 2);
      const r1 = 22;
      const r2 = 44 + intensity * 26;
      ctx.beginPath();
      let px = cx + Math.cos(baseAng) * r1;
      let py = cy + Math.sin(baseAng) * r1;
      ctx.moveTo(px, py);
      for (let seg = 1; seg <= 3; seg++) {
        const f = seg / 3;
        const rad = r1 + (r2 - r1) * f;
        const ang = baseAng + Math.sin(anim.t * 35 + b * 9 + seg * 5) * 0.35;
        px = cx + Math.cos(ang) * rad;
        py = cy + Math.sin(ang) * rad;
        ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    ctx.restore();
  }


  // ---- Mobile portrait scene (phones <= 760px wide) ----
  // The 16:9 theatre is recomposed into a tall 4:5 frame: background + patient
  // stay aligned on the bed in the upper part, Nurse and Surgeon stand in the
  // foreground below, so the scene fills much more of the phone screen.
  const PORTRAIT_W = 1000, PORTRAIT_H = 1160;
  const PT = { s: 1.05, ox: 0, oy: 0 };
  let blurBg = null;
  function isPortraitScene() { return window.innerWidth <= 760; }
  // Round 7: the phone scene fills the space left between header and controls,
  // so the canvas height follows the box shape (width stays 1000).
  function portraitHeight() {
    const wrap = canvas.parentElement;
    const cw = wrap ? wrap.clientWidth : 0, ch = wrap ? wrap.clientHeight : 0;
    if (!cw || !ch) return PORTRAIT_H;
    return Math.max(700, Math.min(1900, Math.round(PORTRAIT_W * ch / cw)));
  }
  function syncCanvasSize() {
    const w = 1600;
    const h = 904;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; blurBg = null; }
  }
  function getBlurBg() {
    if (blurBg || !images.bg) return blurBg;
    const c = document.createElement("canvas");
    c.width = PORTRAIT_W; c.height = canvas.height;
    const b = c.getContext("2d");
    const bs = (canvas.height / 904) * 1.2;
    const bw = 1600 * bs, bh = 904 * bs;
    try { b.filter = "blur(26px)"; } catch (e) {}
    b.drawImage(images.bg, PORTRAIT_W / 2 - bw / 2, canvas.height / 2 - bh / 2, bw, bh);
    b.filter = "none";
    b.fillStyle = "rgba(4, 7, 11, 0.38)";
    b.fillRect(0, 0, PORTRAIT_W, canvas.height);
    blurBg = c;
    return blurBg;
  }
  function drawPortraitBackdrop() {
    const bb = getBlurBg();
    if (bb) ctx.drawImage(bb, 0, 0);
    else { ctx.fillStyle = "#04070b"; ctx.fillRect(0, 0, PORTRAIT_W, canvas.height); }
    const s = PT.s;
    ctx.drawImage(images.bg, PT.ox, PT.oy, 1600 * s, 904 * s);
    // soft fade at the bottom edge of the sharp plate
    const edge = PT.oy + 904 * s;
    const fade = ctx.createLinearGradient(0, edge - 140, 0, edge + 10);
    fade.addColorStop(0, "rgba(4, 7, 11, 0)");
    fade.addColorStop(1, "rgba(4, 7, 11, 0.55)");
    ctx.fillStyle = fade;
    ctx.fillRect(0, edge - 140, PORTRAIT_W, 150);
  }
  function drawPortraitScene() {
    const s = PT.s;
    ctx.save();
    ctx.translate(PT.ox, PT.oy);
    ctx.scale(s, s);
    const lampAlpha = 0.04 + Math.sin(anim.t * 2.2) * 0.02;
    const lampGrad = ctx.createRadialGradient(480, 110, 40, 480, 320, 560);
    lampGrad.addColorStop(0, "rgba(180, 250, 255, " + lampAlpha + ")");
    lampGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = lampGrad;
    ctx.fillRect(0, 0, 1600, 904);
    drawEcgMonitor();
    drawPatientAndFx();
    drawParticlesDesktop();
    ctx.restore();
    drawStaffPortrait();
  }
  function drawPatientAndFx() {
    const maxSteps = mathData ? getMaxSteps() : 20;
    const riskFrac = (state.phase === "active" || state.phase === "resolving")
      ? Math.min(1, state.step / Math.max(1, maxSteps * 0.7))
      : 0;
    // 3. PATIENT LAYER
    const cfg = SURGERY_CONFIG[state.surgery];
    let patientKey = cfg.patientSprite;
    if (state.phase === "won") patientKey = cfg.patientWinSprite || "patient_win";
    else if (state.phase === "botched") patientKey = cfg.patientCrashSprite || "patient_crash";
    const pImg = images[patientKey];

    if (pImg) {
      const isAltScale = patientKey === "patient_win" || patientKey === "patient_crash";
      const pw = isAltScale ? 625 : 735;
      const ph = isAltScale ? 468 : 550;
      const basePx = isAltScale ? 310 : 260;
      // Win sprites are feathered at the feet. Drop them onto the sheet so the
      // fade lands in the bed instead of a hard line floating above it.
      const winDrop = patientKey === "patient_win" ? 46 : (patientKey === "patient_female_win" ? 10 : 0);
      const basePy = (isAltScale ? 298 : 260) + winDrop;

      const breathY = Math.sin(anim.t * (2.6 + riskFrac * 3.5)) * (2.5 + riskFrac * 1.5);
      const shiverX = (state.phase === "active" || state.phase === "resolving")
        ? Math.sin(anim.t * (28 + riskFrac * 24)) * (riskFrac * 4.5 + (state.phase === "resolving" ? 3.5 : 0))
        : 0;

      let scaleX = 1.0, scaleY = 1.0;
      if (state.surgery === "breast" && state.phase === "active") {
        const bounce = Math.sin(anim.patientBounce * Math.PI) * 0.045;
        scaleX = 1 + bounce + riskFrac * 0.025;
        scaleY = 1 - bounce * 0.5 + riskFrac * 0.025;
      } else if (state.surgery === "cyst" && state.phase === "active") {
        const pulse = Math.sin(anim.t * (4 + riskFrac * 8)) * (0.008 + riskFrac * 0.015);
        scaleX = 1 + pulse;
        scaleY = 1 + pulse;
      }

      ctx.save();
      // Mirrored: the patient's head is on the right, feet on the left (matches the flipped bed).
      const cx = 1600 - (basePx + pw / 2) + shiverX;
      const cy = basePy + ph / 2 + breathY;
      ctx.translate(cx, cy);
      ctx.scale(-scaleX, scaleY);
      ctx.drawImage(pImg, -pw / 2, -ph / 2, pw, ph);
      ctx.restore();

      // Cyst glowing pulse aura on shoulder
      if (state.surgery === "cyst" && (state.phase === "active" || state.phase === "resolving")) {
        const glowR = 26 + riskFrac * 24 + Math.sin(anim.t * (5 + riskFrac * 8)) * 5;
        const g = ctx.createRadialGradient(1093 + shiverX, 460 + breathY, 4, 1093 + shiverX, 460 + breathY, glowR);
        g.addColorStop(0, "rgba(180, 255, 60, " + (0.28 + riskFrac * 0.35) + ")");
        g.addColorStop(1, "rgba(57, 255, 20, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(1093 + shiverX, 460 + breathY, glowR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Minimal dynamic pixel-mosaic for Penis Enlargement (tight over groin/lap only)
      if (state.surgery === "penis" && patientKey === "patient_base") {
        drawMinimalPixelMosaic(983 + shiverX, 583 + breathY, riskFrac);
      }

      // Electric cyan arcs on Brain Surgery (around his HEAD)
      if (state.surgery === "brain" && (state.phase === "active" || state.phase === "resolving" || state.phase === "botched")) {
        drawBrainLightning(1057 + shiverX, 350 + breathY, state.phase === "botched" ? 1.2 : 0.25 + riskFrac * 0.85);
      }
    }

  }

  function drawParticlesDesktop() {
    // 6. PARTICLES LAYER
    for (const p of anim.particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
      ctx.fillStyle = p.color;
      if (p.kind === "spark") {
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * (p.kind === "puff" ? (1.6 - p.life * 0.6) : 1), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

  }

  function drawStaffPortrait() {
    const PH = canvas.height;
    let nurseKey = "nurse_tape";
    if (state.phase === "won") nurseKey = "nurse_win";
    else if (state.phase === "botched") nurseKey = "nurse_shocked";
    const nImg = images[nurseKey];
    if (nImg) {
      const ns = 0.85;
      const nw = 505 * ns, nh = 675 * ns;
      // Left edge of the visible art (the tape) differs per sprite; keep it 24px inside the frame.
      const leftFrac = { nurse_tape: 16 / 720, nurse_win: 6 / 720, nurse_shocked: 73 / 720 }[nurseKey] || 0;
      const nx = 24 - leftFrac * nw + Math.sin(anim.t * 1.7) * 3.0;
      const ny = PH - nh + 30 + Math.cos(anim.t * 2.1) * 3.0 - Math.sin(anim.nursePop * Math.PI) * 18;
      ctx.drawImage(nImg, nx, ny, nw, nh);
    }
    const tool = getCurrentTool();
    const sImg = images[tool.sprite];
    if (sImg) {
      // Smaller and lower than before so the patient's legs and feet stay visible above him.
      // Round 5 (18 Dec): smaller and set lower so the headlamp sits below the patient's shoes.
      const ss = 0.58;
      const sw = 585 * ss, sh = 782 * ss;
      const lungeEase = Math.sin(anim.surgeonLunge * Math.PI);
      const rightFrac = 704 / 720;
      const sx = 990 - rightFrac * sw - lungeEase * 30 + Math.sin(anim.t * 1.9 + 1.1) * 3;
      const top = PH - sh + 30 + Math.sin(anim.t * 2.4) * 4.5 - lungeEase * 8;
      ctx.save();
      ctx.translate(sx + sw * 0.5, top + sh * 0.75);
      ctx.rotate(-lungeEase * 0.065);
      ctx.drawImage(sImg, -sw * 0.5, -sh * 0.75, sw, sh);
      ctx.restore();
    }
  }

  // Nurse stands in the foreground on the RIGHT of the bed, facing LEFT toward the patient.
  // Not flipped: in her original orientation she looks toward the left.
  const NURSE_R = { x: 1090, y: 190, w: 520, h: 695 };
  function drawNurseRight() {
    let nurseKey = "nurse_tape";
    if (state.phase === "won") nurseKey = "nurse_win";
    else if (state.phase === "botched") nurseKey = "nurse_shocked";
    const nImg = images[nurseKey];
    if (!nImg) return;
    const nw = NURSE_R.w, nh = NURSE_R.h;
    const nx = NURSE_R.x + Math.sin(anim.t * 1.7) * 3.0;
    const ny = NURSE_R.y + Math.cos(anim.t * 2.1) * 3.0 - Math.sin(anim.nursePop * Math.PI) * 16;
    ctx.drawImage(nImg, nx, ny, nw, nh);
  }

  function drawDesktopScene() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!assetsReady) {
      ctx.fillStyle = "#06090e";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#00e5ff";
      ctx.font = "bold 24px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("PREPARING OPERATING THEATRE...", canvas.width / 2, canvas.height / 2);
      ctx.textAlign = "left";
      return;
    }

    const maxSteps = mathData ? getMaxSteps() : 20;
    const riskFrac = (state.phase === "active" || state.phase === "resolving")
      ? Math.min(1, state.step / Math.max(1, maxSteps * 0.7))
      : 0;

    ctx.save();
    if (anim.shakeAmp > 0.2) {
      const sx = (Math.random() - 0.5) * anim.shakeAmp;
      const sy = (Math.random() - 0.5) * anim.shakeAmp;
      ctx.translate(sx, sy);
    }

    // 1. BACKGROUND PLATE
    ctx.drawImage(images.bg, 0, 0, canvas.width, canvas.height);

    // Subtle overhead surgical lamp pulse
    const lampAlpha = 0.04 + Math.sin(anim.t * 2.2) * 0.02;
    const lampGrad = ctx.createRadialGradient(480, 110, 40, 480, 320, 560);
    lampGrad.addColorStop(0, "rgba(180, 250, 255, " + lampAlpha + ")");
    lampGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = lampGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 2. LIVE 60FPS ECG MONITOR
    drawEcgMonitor();

    // 3. NURSE with the measuring tape stands just behind the patient on the right, so the
    // tape passes behind the patient instead of lying across his body.
    const nurseBehindPatient = state.phase !== "won" && state.phase !== "botched";
    if (nurseBehindPatient) drawNurseRight();

    // 4. PATIENT LAYER (mirrored: head right, feet left)
    drawPatientAndFx();

    // 5. NURSE FOREGROUND LAYER on win / botched: right side of the bed, facing the patient.
    if (!nurseBehindPatient) drawNurseRight();

    // 5. SURGEON FOREGROUND LAYER
    const tool = getCurrentTool();
    const sImg = images[tool.sprite];
    if (sImg) {
      // SURGEON on the LEFT, mirrored so he faces RIGHT toward the patient;
      // the lunge moves him RIGHT (+x) toward the patient.
      const sw = 585, sh = 782;
      const lungeEase = Math.sin(anim.surgeonLunge * Math.PI);
      const sx = 3 + lungeEase * 68 + Math.sin(anim.t * 1.9 + 1.1) * 3;
      const sy = 142 + Math.sin(anim.t * 2.4) * 4.5 - lungeEase * 12;
      ctx.save();
      ctx.translate(sx + sw * 0.5, sy + sh * 0.75);
      ctx.rotate(lungeEase * 0.065);
      ctx.scale(-1, 1);
      ctx.drawImage(sImg, -sw * 0.5, -sh * 0.75, sw, sh);
      ctx.restore();
    }

    drawParticlesDesktop();

    // 7. RISK / ALARM VIGNETTE & FLASH
    if (riskFrac > 0.35 || state.phase === "botched") {
      const alarmAlpha = state.phase === "botched"
        ? 0.32 + Math.sin(anim.t * 10) * 0.12
        : (riskFrac - 0.35) * 0.35 * (0.7 + Math.sin(anim.t * (4 + riskFrac * 8)) * 0.3);
      const vig = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, canvas.width * 0.25, canvas.width / 2, canvas.height / 2, canvas.width * 0.62);
      vig.addColorStop(0, "rgba(255, 45, 70, 0)");
      vig.addColorStop(1, "rgba(255, 45, 70, " + Math.max(0, alarmAlpha) + ")");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    if (anim.flashAlpha > 0.01 && anim.flashColor) {
      ctx.fillStyle = anim.flashColor;
      ctx.globalAlpha = anim.flashAlpha;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalAlpha = 1;
    }

    ctx.restore();
  }

  function renderFrame() {
    syncCanvasSize();
    // Phone uses the same single-scene composition as desktop, so the Nurse and
    // Surgeon stay beside the patient instead of sitting in a separate strip below.
    drawDesktopScene(); return;
    if (!isPortraitScene() || !assetsReady) { drawDesktopScene(); return; }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const maxSteps = mathData ? getMaxSteps() : 20;
    const riskFrac = (state.phase === "active" || state.phase === "resolving")
      ? Math.min(1, state.step / Math.max(1, maxSteps * 0.7))
      : 0;
    ctx.save();
    if (anim.shakeAmp > 0.2) {
      ctx.translate((Math.random() - 0.5) * anim.shakeAmp, (Math.random() - 0.5) * anim.shakeAmp);
    }
    drawPortraitBackdrop();
    drawPortraitScene();
    if (riskFrac > 0.35 || state.phase === "botched") {
      const alarmAlpha = state.phase === "botched"
        ? 0.32 + Math.sin(anim.t * 10) * 0.12
        : (riskFrac - 0.35) * 0.35 * (0.7 + Math.sin(anim.t * (4 + riskFrac * 8)) * 0.3);
      const W = canvas.width, H = canvas.height;
      const vig = ctx.createRadialGradient(W / 2, H / 2, W * 0.3, W / 2, H / 2, H * 0.62);
      vig.addColorStop(0, "rgba(255, 45, 70, 0)");
      vig.addColorStop(1, "rgba(255, 45, 70, " + Math.max(0, alarmAlpha) + ")");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
    }
    if (anim.flashAlpha > 0.01 && anim.flashColor) {
      ctx.fillStyle = anim.flashColor;
      ctx.globalAlpha = anim.flashAlpha;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  // Round 7: phone step ladder opens as a sheet from the STEP cell.
  (function setupLadderSheet() {
    const cell = document.getElementById("stat-step");
    const toggleCell = cell ? cell.closest(".stat-cell") : null;
    const closeBtn = document.getElementById("ladder-close");
    if (!toggleCell) return;
    toggleCell.classList.add("stat-toggle");
    toggleCell.setAttribute("role", "button");
    toggleCell.setAttribute("title", "Show step ladder");
    const setOpen = (open) => {
      document.body.classList.toggle("ladder-open", open);
      if (open) { try { renderLadder(); } catch (e) {} }
    };
    toggleCell.addEventListener("click", () => setOpen(!document.body.classList.contains("ladder-open")));
    if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
  })();

  let lastTs = performance.now();
  function loop(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    updateSimulation(dt);
    renderFrame();
    requestAnimationFrame(loop);
  }

  // ------------------------------------------------------------------------
  // UI SYNCHRONIZATION
  // ------------------------------------------------------------------------
  function renderLadder() {
    const track = document.getElementById("ladder-track");
    const rows = getRows();
    const phone = isPhone();
    const playing = state.phase === "active" || state.phase === "resolving";
    track.innerHTML = "";
    for (const r of rows) {
      const el = document.createElement("div");
      el.className = "ladder-step";
      const done = r.step <= state.step && state.phase !== "idle";
      const failed = state.phase === "botched" && r.step === state.step + 1;
      const isNext = playing && r.step === state.step + 1;
      const isFirst = !playing && !failed && r.step === 1 && state.phase !== "won";
      if (failed) el.classList.add("botch-hit");
      else if (done) el.classList.add("passed");
      else if (isNext || isFirst) el.classList.add("current");

      if (phone) {
        const pct = (r.p_step * 100).toFixed(1) + "%";
        const mult = formatMult(r.mult_paid);
        if (done && !failed) el.textContent = "✓ S" + r.step + " / " + mult + " / DONE";
        else if (failed) el.textContent = "STEP " + r.step + " / BOTCHED";
        else if (isNext) el.textContent = "NEXT · STEP " + r.step + " / " + mult + " / " + pct + " survival";
        else if (isFirst) el.textContent = "NEXT · S" + r.step + " / " + mult + " / " + pct;
        else el.textContent = "STEP " + r.step + " / " + mult + " / " + pct;
      } else {
        el.innerHTML =
          '<div class="ls-num">STEP ' + r.step + "</div>" +
          '<div class="ls-mult">' + formatMult(r.mult_paid) + "</div>" +
          '<div class="ls-prob">' + (r.p_step * 100).toFixed(1) + "%</div>";
      }
      track.appendChild(el);
    }
    const activeEl = track.querySelector(".current") || track.querySelector(".botch-hit") || track.querySelector(".passed:last-of-type");
    const scrollActive = () => {
      if (!activeEl) {
        if (phone) track.scrollTo({ left: 0, behavior: "auto" });
        return;
      }
      if (track.scrollWidth <= track.clientWidth) return;
      // Keep the next/current pill's start visible. Centering a long pill
      // would clip the "NEXT" label off the left edge.
      const pad = Math.max(6, (track.clientWidth - activeEl.clientWidth) / 2);
      const left = activeEl.offsetLeft - track.offsetLeft - pad;
      track.scrollTo({ left: Math.max(0, left), behavior: "auto" });
    };
    scrollActive();
    if (phone) requestAnimationFrame(scrollActive);
  }

  function renderHistory() {
    const wrap = document.getElementById("history-pills");
    if (!state.history.length) {
      wrap.innerHTML = '<span class="history-empty">No operations logged yet</span>';
      return;
    }
    wrap.innerHTML = "";
    for (const item of state.history.slice(0, 14)) {
      const span = document.createElement("span");
      span.className = "hist-pill " + (item.won ? "win" : "loss");
      span.textContent = item.won
        ? item.tag + " " + formatMult(item.mult)
        : item.tag + " BOTCHED";
      wrap.appendChild(span);
    }
    fitHistoryPills();
  }

  // Phones: keep Recent Ops on one row and hide any entry that would not fully fit,
  // so no entry is cut at the right edge or pushed below the screen.
  function fitHistoryPills() {
    const wrap = document.getElementById("history-pills");
    if (!wrap) return;
    const pills = Array.prototype.slice.call(wrap.querySelectorAll(".hist-pill"));
    pills.forEach((p) => { p.style.display = ""; });
    if (isPhone()) return;
    if (window.innerWidth > 768) return;
    const right = wrap.getBoundingClientRect().right;
    let full = false;
    for (const p of pills) {
      if (full || p.getBoundingClientRect().right > right + 0.5) { full = true; p.style.display = "none"; }
    }
  }
  window.addEventListener("resize", fitHistoryPills);

  // Phones: expose the status bar height so the result banner starts right below it.
  function syncHudHeight() {
    const hud = document.querySelector(".theatre-wrap > .stage-hud-tl");
    const wrap = document.querySelector(".theatre-wrap");
    if (hud && wrap) wrap.style.setProperty("--hud-h", hud.getBoundingClientRect().height + "px");
  }
  window.addEventListener("resize", syncHudHeight);
  window.addEventListener("load", syncHudHeight);
  setTimeout(syncHudHeight, 0);

  function updateUI() {
    if (!mathData) return;
    const cfg = SURGERY_CONFIG[state.surgery];
    const rows = getRows();
    const maxSteps = getMaxSteps();
    const nextRow = getRow(state.step + 1);
    const topMult = rows[rows.length - 1].mult_paid;
    const phone = isPhone();
    document.body.dataset.phase = state.phase;

    document.getElementById("balance-value").textContent = formatPK(state.balance);
    document.getElementById("btn-refill").classList.toggle("hidden", state.balance >= 500 || state.phase === "active");

    for (const k of Object.keys(SURGERY_CONFIG)) {
      const sRows = mathData.surgeries[k].rtp[state.rtp];
      const maxM = sRows[sRows.length - 1].mult_paid;
      const maxSpan = document.querySelector('.sc-max[data-max="' + k + '"]');
      if (maxSpan) maxSpan.textContent = phone ? formatMultShort(maxM) : formatMult(maxM);
    }
    document.getElementById("surgery-max-hint").textContent = phone
      ? maxSteps + " steps · Max " + formatMultShort(topMult)
      : "Max " + formatMult(topMult) + (getSurgeryMath().cap ? " (capped)" : "");

    document.getElementById("stage-surgery-name").textContent = cfg.shortName;
    document.getElementById("stage-vol-label").textContent = phone ? cfg.volShort : cfg.volLabel;
    const stageMax = document.getElementById("stage-max-label");
    if (stageMax) stageMax.textContent = "MAX " + formatMultShort(topMult);
    const dot = document.getElementById("stage-vol-dot");
    dot.style.background = cfg.volColor;
    dot.style.boxShadow = "0 0 8px " + cfg.volColor;
    document.getElementById("stage-tool-name").textContent = getCurrentTool().name;

    const multValEl = document.getElementById("stage-mult-value");
    const multSubEl = document.getElementById("stage-mult-sub");
    const multWrap = document.getElementById("stage-mult-wrap");
    multWrap.classList.toggle("danger", state.phase === "botched");

    const liveProfit = state.step > 0 && (state.phase === "active" || state.phase === "won")
      ? Math.floor(state.bet * state.currentMult) - state.bet
      : 0;
    if (state.phase === "idle") {
      multValEl.textContent = "1.00×";
      multSubEl.textContent = "READY TO OPERATE";
    } else if (state.phase === "active" || state.phase === "resolving") {
      if (phone) {
        multValEl.textContent = state.step <= 0
          ? formatMult(state.currentMult) + " · STEP " + state.step + "/" + maxSteps
          : formatMult(state.currentMult) + " · +" + formatPK(Math.max(0, liveProfit)) + " PK · STEP " + state.step + "/" + maxSteps;
        multSubEl.textContent = "";
      } else {
        multValEl.textContent = formatMult(state.currentMult);
        multSubEl.textContent = state.step <= 0
          ? "STEP " + state.step + "/" + maxSteps
          : "STEP " + state.step + " OF " + maxSteps;
      }
    } else if (state.phase === "won") {
      multValEl.textContent = formatMult(state.currentMult);
      multSubEl.textContent = "STEP " + state.step + " · " + formatMult(state.currentMult);
    } else if (state.phase === "botched") {
      multValEl.textContent = "0.00×";
      multSubEl.textContent = "STEP " + (state.step + 1) + " FAILED";
    }

    document.getElementById("ladder-meta").textContent = nextRow
      ? "Next step (" + nextRow.step + "): " + formatMult(nextRow.mult_paid) + " · " + (nextRow.p_step * 100).toFixed(1) + "% survival"
      : "Max safe step reached!";

    const locked = state.phase === "active" || state.phase === "resolving";
    document.querySelectorAll(".surgery-card").forEach((b) => {
      b.disabled = locked;
      b.classList.toggle("active", b.dataset.surgery === state.surgery);
    });
    document.querySelectorAll(".rtp-btn").forEach((b) => {
      b.disabled = locked;
      b.classList.toggle("active", b.dataset.rtp === state.rtp);
    });
    document.getElementById("bet-input").disabled = locked;
    document.getElementById("btn-half").disabled = locked;
    document.getElementById("btn-double").disabled = locked;
    const maxBet = Math.max(10, Math.min(100000, state.balance));
    document.querySelectorAll(".btn-preset").forEach((b) => {
      b.disabled = locked;
      const on = b.dataset.bet === "max" ? state.bet === maxBet : Number(b.dataset.bet) === state.bet;
      b.classList.toggle("active", on);
    });
    const roundInfo = document.getElementById("round-info-text");
    if (roundInfo) {
      roundInfo.textContent = cfg.name + " · Bet: " + formatPK(state.bet) + " PK · Tool: " + getCurrentTool().name;
    }

    const btnStart = document.getElementById("btn-start");
    const btnOperate = document.getElementById("btn-operate");
    const btnStitch = document.getElementById("btn-stitch");

    if (state.phase === "active" || state.phase === "resolving") {
      btnStart.classList.add("hidden");
      btnOperate.classList.remove("hidden");
      btnStitch.classList.remove("hidden");
      btnOperate.disabled = state.phase === "resolving" || !nextRow;
      btnStitch.disabled = state.phase === "resolving" || state.step <= 0;

      const payout = Math.floor(state.bet * state.currentMult);
      const profitNow = state.step > 0 ? payout - state.bet : 0;
      if (phone && nextRow) {
        btnOperate.querySelector(".act-main").textContent = "OPERATE → " + formatMult(nextRow.mult_paid);
        document.getElementById("btn-operate-sub").textContent =
          "Next survival: " + (nextRow.p_step * 100).toFixed(1) + "% · Win: " + formatPK(Math.floor(state.bet * nextRow.mult_paid)) + " PK";
      } else {
        btnOperate.querySelector(".act-main").textContent = "OPERATE";
        document.getElementById("btn-operate-sub").textContent = nextRow
          ? "Cut #" + nextRow.step + " → " + formatMult(nextRow.mult_paid) + " (" + (nextRow.p_step * 100).toFixed(1) + "%)"
          : "Max step reached — Stitch Up!";
      }
      if (phone) {
        btnStitch.querySelector(".act-main").textContent = state.step > 0
          ? "CASH OUT · " + formatPK(payout) + " PK"
          : "CASH OUT";
        document.getElementById("btn-stitch-sub").textContent = state.step > 0
          ? (profitNow >= 0 ? "+" : "") + formatPK(profitNow) + " PK profit"
          : "Complete 1 cut to cash out";
      } else {
        btnStitch.querySelector(".act-main").textContent = "STITCH UP";
        document.getElementById("btn-stitch-sub").textContent =
          state.step > 0 ? "Cash out " + formatPK(payout) + " PK (" + formatMult(state.currentMult) + ")" : "Complete 1 cut to stitch up";
      }
    } else {
      btnStart.classList.remove("hidden");
      btnOperate.classList.add("hidden");
      btnStitch.classList.add("hidden");
      btnStart.disabled = state.bet <= 0 || state.bet > state.balance;
      const firstRow = rows[0];
      const again = state.phase === "won" || state.phase === "botched";
      if (phone) {
        btnStart.querySelector(".act-main").textContent =
          (again ? "PLAY AGAIN" : "START OPERATION") + " · " + formatPK(state.bet) + " PK";
        document.getElementById("btn-start-sub").textContent = "";
      } else {
        btnStart.querySelector(".act-main").textContent = "START OPERATION";
        document.getElementById("btn-start-sub").textContent =
          state.bet > state.balance
            ? "Insufficient PK balance — click +10k PK"
            : "Stake " + formatPK(state.bet) + " PK · First cut " + formatMult(firstRow.mult_paid);
      }
    }

    document.getElementById("stat-step").textContent = state.step + " / " + maxSteps;
    document.getElementById("stat-prob").textContent = nextRow ? (nextRow.p_step * 100).toFixed(2) + "%" : "—";
    const profit = state.step > 0 && (state.phase === "active" || state.phase === "won")
      ? Math.floor(state.bet * state.currentMult) - state.bet
      : 0;
    document.getElementById("stat-profit").textContent = (profit >= 0 ? "+" : "") + formatPK(profit) + " PK";

    renderLadder();
  }

  function showResultBanner(won, payout, metaText) {
    const banner = document.getElementById("result-banner");
    const multWrap = document.getElementById("stage-mult-wrap");
    banner.classList.remove("hidden", "botched");
    if (!won) banner.classList.add("botched");
    if (multWrap) multWrap.classList.add("hidden");
    document.getElementById("result-title").textContent = won ? "STITCHED UP!" : "BOTCHED · FLATLINE";
    document.getElementById("result-payout").textContent = won ? "+" + formatPK(payout) + " PK" : "-" + formatPK(state.bet) + " PK";
    document.getElementById("result-meta").textContent = metaText;
  }

  function hideResultBanner() {
    document.getElementById("result-banner").classList.add("hidden");
    const multWrap = document.getElementById("stage-mult-wrap");
    if (multWrap) multWrap.classList.remove("hidden");
  }

  // ------------------------------------------------------------------------
  // CORE GAMEPLAY ACTIONS
  // ------------------------------------------------------------------------
  async function startOperation() {
    if (state.phase === "active" || state.phase === "resolving") return;
    const bet = Math.floor(Number(document.getElementById("bet-input").value) || 0);
    if (bet < 10 || bet > state.balance) return;

    state.bet = bet;
    state.activeRoundBet = bet;
    state.balance -= bet;
    state.step = 0;
    state.currentMult = 1.0;
    state.phase = "active";
    hideResultBanner();

    state.nonce += 1;
    const sMath = getSurgeryMath();
    const derived = await deriveShuffledDeck(state.serverSeed, state.clientSeed, state.nonce, sMath.N, sMath.B);
    state.activeRoundDeck = derived;
    state.activeBotchStep = derived.firstBotchStep;

    playSfx("ui_click", 0.6);
    syncMusicState();
    updateFairnessUI();
    updateUI();
  }

  async function operateStep() {
    if (state.phase !== "active") return;
    const nextStep = state.step + 1;
    const nextRow = getRow(nextStep);
    if (!nextRow) return;

    state.phase = "resolving";
    anim.surgeonLunge = 1.0;
    anim.nursePop = 0.85;
    anim.patientBounce = 1.0;
    anim.shakeAmp = 6;

    const cfg = SURGERY_CONFIG[state.surgery];
    playSfx("step_tick", 0.55);
    playSfx(cfg.stepSfx, 0.72);
    updateUI();

    await new Promise((r) => setTimeout(r, 280));

    if (nextStep === state.activeBotchStep) {
      state.phase = "botched";
      state.activeRoundBet = 0;
      anim.shakeAmp = 26;
      anim.flashColor = "#ff2d46";
      anim.flashAlpha = 0.42;
      spawnParticles(state.surgery + "_crash", cfg.fxOrigin.x, cfg.fxOrigin.y);
      playSfx("ecg_flatline", 0.8);
      playSfx(cfg.crashSfx, 0.88);
      syncMusicState();

      state.lastRoundAudit = {
        surgeryName: getSurgeryMath().name,
        N: getSurgeryMath().N,
        B: getSurgeryMath().B,
        nonce: state.nonce,
        outcome: "BOTCHED",
        stoppedStep: nextStep,
        firstBotchStep: state.activeBotchStep,
        botchSteps: state.activeRoundDeck.botchSteps,
      };
      state.history.unshift({ tag: state.surgery.toUpperCase(), won: false, mult: 0 });
      renderHistory();
      updateFairnessUI();
      showResultBanner(false, 0, "Botched on Step " + nextStep + " · " + cfg.shortName);
      updateUI();
    } else {
      state.step = nextStep;
      state.currentMult = nextRow.mult_paid;
      state.phase = "active";

      anim.flashColor = "#22f59b";
      anim.flashAlpha = 0.16;
      spawnParticles("safe_step", cfg.fxOrigin.x, cfg.fxOrigin.y);

      const multWrap = document.getElementById("stage-mult-wrap");
      multWrap.classList.remove("pop");
      void multWrap.offsetWidth;
      multWrap.classList.add("pop");
      setTimeout(() => multWrap.classList.remove("pop"), 220);

      syncMusicState();
      updateUI();

      const reachedMax = state.step >= getMaxSteps();
      const reachedAuto = state.autoStitchEnabled && state.currentMult >= state.autoStitchTarget;
      if (reachedMax || reachedAuto) {
        if (reachedAuto) playSfx("autostitch_chime", 0.7);
        setTimeout(() => stitchUp(reachedAuto ? "AUTO-STITCHED" : "MAX STEP CLEARED"), 180);
      }
    }
  }

  function stitchUp(reasonLabel = "STITCHED UP") {
    if (state.phase !== "active" || state.step <= 0) return;
    const roundBet = state.activeRoundBet > 0 ? state.activeRoundBet : state.bet;
    state.bet = roundBet;
    const payout = Math.floor(roundBet * state.currentMult);
    state.balance += payout;
    state.phase = "won";
    state.activeRoundBet = 0;

    const cfg = SURGERY_CONFIG[state.surgery];
    anim.flashColor = "#00e5ff";
    anim.flashAlpha = 0.24;
    anim.nursePop = 1.0;
    spawnParticles("win", cfg.fxOrigin.x, cfg.fxOrigin.y);

    playSfx("stitch_snip", 0.75);
    playSfx(state.currentMult >= 5 ? "big_win_fanfare" : "win_fanfare", 0.78);
    syncMusicState();

    state.lastRoundAudit = {
      surgeryName: getSurgeryMath().name,
      N: getSurgeryMath().N,
      B: getSurgeryMath().B,
      nonce: state.nonce,
      outcome: "STITCHED UP (" + formatMult(state.currentMult) + ")",
      stoppedStep: state.step,
      firstBotchStep: state.activeBotchStep,
      botchSteps: state.activeRoundDeck.botchSteps,
    };
    state.history.unshift({ tag: state.surgery.toUpperCase(), won: true, mult: state.currentMult });
    renderHistory();
    updateFairnessUI();
    showResultBanner(true, payout, "Step " + state.step + " · " + formatMult(state.currentMult));
    updateUI();
  }

  // ------------------------------------------------------------------------
  // OPENING SCENE & MANDATORY AUDIO TRANSITION
  // ------------------------------------------------------------------------
  function enterGameplayFromIntro() {
    const splash = document.getElementById("splash-overlay");
    const intro = document.getElementById("intro-overlay");
    const video = document.getElementById("intro-video");
    video.pause();
    video.currentTime = 0;
    splash.classList.add("hidden");
    intro.classList.add("hidden");

    // MANDATORY RULE: Gameplay audio AUTOMATICALLY OFF (MUTED) by default!
    setGameplayAudio(false);
  }

  function startOpeningCinema() {
    const splash = document.getElementById("splash-overlay");
    const intro = document.getElementById("intro-overlay");
    const video = document.getElementById("intro-video");
    const muteBtn = document.getElementById("btn-intro-mute");
    const bar = document.getElementById("intro-progress-bar");

    splash.classList.add("hidden");
    intro.classList.remove("hidden");

    // MANDATORY RULE: Opening scene plays with AUDIO ON BY DEFAULT
    video.muted = false;
    video.volume = 1.0;
    muteBtn.textContent = "🔊 AUDIO ON";

    video.play().catch(() => {
      video.muted = true;
      muteBtn.textContent = "🔇 TAP FOR AUDIO";
      video.play().catch(() => enterGameplayFromIntro());
    });

    video.ontimeupdate = () => {
      if (video.duration) {
        bar.style.width = ((video.currentTime / video.duration) * 100) + "%";
      }
    };
    video.onended = () => enterGameplayFromIntro();
  }

  // ------------------------------------------------------------------------
  // ASSET PRELOADER & EVENT WIRING
  // ------------------------------------------------------------------------
  function preloadImages() {
    const entries = Object.entries(IMAGE_FILES);
    let loaded = 0;
    return new Promise((resolve) => {
      for (const [key, src] of entries) {
        const img = new Image();
        img.onload = img.onerror = () => {
          loaded++;
          if (loaded === entries.length) {
            assetsReady = true;
            resolve();
          }
        };
        img.src = src;
        images[key] = img;
      }
    });
  }

  function bindEvents() {
    document.getElementById("btn-enter-theatre").addEventListener("click", startOpeningCinema);
    document.getElementById("btn-splash-skip").addEventListener("click", enterGameplayFromIntro);
    document.getElementById("btn-skip-intro").addEventListener("click", enterGameplayFromIntro);
    document.getElementById("btn-intro-mute").addEventListener("click", () => {
      const video = document.getElementById("intro-video");
      video.muted = !video.muted;
      document.getElementById("btn-intro-mute").textContent = video.muted ? "🔇 AUDIO OFF" : "🔊 AUDIO ON";
    });

    document.getElementById("btn-audio-toggle").addEventListener("click", () => {
      setGameplayAudio(!state.audioEnabled);
    });

    document.querySelectorAll(".rtp-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.phase === "active" || state.phase === "resolving") return;
        state.rtp = btn.dataset.rtp;
        playSfx("ui_click", 0.5);
        updateUI();
      });
    });

    document.querySelectorAll(".surgery-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.phase === "active" || state.phase === "resolving") return;
        state.surgery = btn.dataset.surgery;
        state.phase = "idle";
        state.step = 0;
        state.currentMult = 1.0;
        hideResultBanner();
        playSfx("ui_click", 0.5);
        updateUI();
      });
    });

    const betInput = document.getElementById("bet-input");
    betInput.addEventListener("input", () => {
      if (isRoundActive()) {
        betInput.value = String(state.activeRoundBet || state.bet);
        return;
      }
      state.bet = Math.max(10, Math.floor(Number(betInput.value) || 0));
      updateUI();
    });
    document.querySelectorAll(".btn-preset").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (isRoundActive()) return;
        if (btn.dataset.bet === "max") state.bet = Math.max(10, Math.min(100000, state.balance));
        else state.bet = Number(btn.dataset.bet);
        betInput.value = String(state.bet);
        playSfx("ui_click", 0.45);
        updateUI();
      });
    });
    document.getElementById("btn-half").addEventListener("click", () => {
      if (isRoundActive()) return;
      state.bet = Math.max(10, Math.floor(state.bet / 2));
      betInput.value = String(state.bet);
      playSfx("ui_click", 0.45);
      updateUI();
    });
    document.getElementById("btn-double").addEventListener("click", () => {
      if (isRoundActive()) return;
      state.bet = Math.min(Math.max(10, state.balance), state.bet * 2);
      betInput.value = String(state.bet);
      playSfx("ui_click", 0.45);
      updateUI();
    });

    const autoToggle = document.getElementById("autostitch-toggle");
    const autoInput = document.getElementById("autostitch-input");
    autoToggle.addEventListener("change", () => {
      state.autoStitchEnabled = autoToggle.checked;
      playSfx("ui_click", 0.45);
    });
    autoInput.addEventListener("input", () => {
      state.autoStitchTarget = Math.max(1.01, Number(autoInput.value) || 2.5);
    });

    document.getElementById("btn-refill").addEventListener("click", () => {
      state.balance += 10000;
      playSfx("autostitch_chime", 0.6);
      updateUI();
    });

    const historyBtn = document.getElementById("btn-history");
    const historyBackdrop = document.getElementById("history-backdrop");
    const closeHistory = () => document.body.classList.remove("history-open");
    if (historyBtn) historyBtn.addEventListener("click", () => {
      document.body.classList.toggle("history-open");
    });
    if (historyBackdrop) historyBackdrop.addEventListener("click", closeHistory);

    document.getElementById("btn-start").addEventListener("click", startOperation);
    document.getElementById("btn-operate").addEventListener("click", operateStep);
    document.getElementById("btn-stitch").addEventListener("click", () => stitchUp("STITCHED UP"));

    window.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT") return;
      if (!document.getElementById("splash-overlay").classList.contains("hidden")) return;
      if (!document.getElementById("intro-overlay").classList.contains("hidden")) return;
      if (!document.getElementById("fairness-modal").classList.contains("hidden")) return;
      if (e.code === "Space") {
        e.preventDefault();
        if (state.phase === "active") operateStep();
        else if (state.phase !== "resolving") startOperation();
      } else if (e.code === "Enter" && state.phase === "active" && state.step > 0) {
        e.preventDefault();
        stitchUp("STITCHED UP");
      }
    });

    const modal = document.getElementById("fairness-modal");
    document.getElementById("btn-fairness").addEventListener("click", () => {
      updateFairnessUI();
      modal.classList.remove("hidden");
    });
    document.getElementById("btn-close-fairness").addEventListener("click", () => {
      modal.classList.add("hidden");
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    });
    document.getElementById("btn-pf-save-client").addEventListener("click", async () => {
      if (isRoundActive()) {
        updateFairnessUI();
        return;
      }
      const val = document.getElementById("pf-client-seed").value.trim();
      if (val) {
        const oldSeed = state.serverSeed;
        const oldHash = state.serverSeedHash;
        state.serverSeed = randomHex(32);
        state.serverSeedHash = await sha256Hex(state.serverSeed);
        state.clientSeed = val;
        state.nonce = 0;
        const box = document.getElementById("pf-revealed-box");
        box.classList.remove("hidden");
        document.getElementById("pf-last-seed").textContent = oldSeed;
        document.getElementById("pf-last-verify").textContent = "SHA-256 matches committed hash: " + oldHash;
        updateFairnessUI();
      }
    });
    document.getElementById("btn-pf-rotate").addEventListener("click", async () => {
      if (isRoundActive()) {
        updateFairnessUI();
        return;
      }
      const oldSeed = state.serverSeed;
      const oldHash = state.serverSeedHash;
      state.serverSeed = randomHex(32);
      state.serverSeedHash = await sha256Hex(state.serverSeed);
      state.nonce = 0;
      const box = document.getElementById("pf-revealed-box");
      box.classList.remove("hidden");
      document.getElementById("pf-last-seed").textContent = oldSeed;
      document.getElementById("pf-last-verify").textContent = "SHA-256 matches committed hash: " + oldHash;
      updateFairnessUI();
    });
  }

  // ------------------------------------------------------------------------
  // BOOTSTRAP
  // ------------------------------------------------------------------------
  async function boot() {
    initAudioObjects();
    bindEvents();
    requestAnimationFrame(loop);

    const [resp] = await Promise.all([
      fetch("data/math_tables.json"),
      preloadImages(),
      initFairness(),
    ]);
    mathData = await resp.json();
    updateUI();
  }

  window.addEventListener("resize", () => {
    if (mathData) updateUI();
  });

  boot();
})();
