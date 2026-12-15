/* Double Take — game state machine, renderer and rules.
   Screens: home → levels → play → (win | lose | all-clear overlay).
   Rendering is a single requestAnimationFrame loop painting both twins
   plus markers, particles and the hover magnifier in logical 560x420
   coordinates, scaled up for devicePixelRatio crispness. */
window.DT = window.DT || {};

DT.game = (function () {
  "use strict";

  var STORAGE_KEY = "double-take-progress-v1";
  var RENDER_SCALE = Math.min(2.4, Math.max(1.6, (window.devicePixelRatio || 1) * 1.4));

  var state = {
    screen: "home",
    levelIndex: 0,
    level: null,
    found: {},            /* diffIndex -> true */
    foundAt: {},          /* diffIndex -> timestamp, drives the ripple */
    foundCount: 0,
    mistakes: 0,
    clicks: 0,
    hintsLeft: 3,
    hintsUsed: 0,
    score: 0,
    combo: 0,
    timeLeft: 0,
    playing: false,
    frozen: false,        /* preset showcase states keep the clock still */
    shotMode: false,
    lastFoundLabel: "",
    hintMarker: null,     /* {diff, until} */
    wrongMarker: null,    /* {x, y, until} */
    hover: null,          /* {panel, x, y} */
    particles: [],
    lastTickAt: 0,
    lastWholeSecond: -1
  };

  var progress = loadProgress();

  function loadProgress() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed.unlocked === "number" && parsed.best) return parsed;
      }
    } catch (err) { /* storage unavailable (private mode etc.) — play session-only */ }
    return { unlocked: 0, best: {} };
  }

  function saveProgress() {
    if (state.shotMode) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (err) { /* ignore: progress simply will not persist */ }
  }

  /* ---------------- navigation ---------------- */

  function goHome() {
    stopPlay();
    state.screen = "home";
    DT.ui.hideResult();
    DT.ui.updateHomeStats(progress);
    DT.ui.showScreen("home");
  }

  function goLevels() {
    stopPlay();
    state.screen = "levels";
    DT.ui.hideResult();
    DT.ui.buildLevelCards(progress, function (idx) { startLevel(idx); });
    DT.ui.showScreen("levels");
  }

  function stopPlay() {
    state.playing = false;
    state.hover = null;
    state.hintMarker = null;
    state.wrongMarker = null;
  }

  function startLevel(idx, preset) {
    state.levelIndex = idx;
    state.level = DT.LEVELS[idx];
    state.found = {};
    state.foundAt = {};
    state.foundCount = 0;
    state.mistakes = 0;
    state.clicks = 0;
    state.hintsLeft = state.level.hints;
    state.hintsUsed = 0;
    state.score = 0;
    state.combo = 0;
    state.timeLeft = state.level.timeLimit;
    state.lastFoundLabel = "";
    state.hintMarker = null;
    state.wrongMarker = null;
    state.particles = [];
    state.playing = true;
    state.screen = "play";
    state.lastTickAt = performance.now();
    state.lastWholeSecond = Math.ceil(state.timeLeft);

    if (preset) applyPreset(preset);

    DT.ui.hideResult();
    DT.ui.buildDots(state.level.differences.length);
    DT.ui.showScreen("play");
    refreshHUD();
  }

  /* Preset showcase states (cover / play / win) so the game can be
     presented mid-action: some rings already drawn, clock held still. */
  function applyPreset(preset) {
    state.frozen = true;
    (preset.found || []).forEach(function (diffIdx) {
      if (!state.found[diffIdx]) {
        state.found[diffIdx] = true;
        state.foundCount++;
      }
    });
    if (preset.found && preset.found.length) {
      var last = preset.found[preset.found.length - 1];
      state.lastFoundLabel = state.level.differences[last].label;
    }
    state.score = preset.score || 0;
    state.combo = preset.combo || 0;
    state.mistakes = preset.mistakes || 0;
    state.clicks = state.foundCount + state.mistakes;
    state.hintsLeft = preset.hintsLeft != null ? preset.hintsLeft : state.hintsLeft;
    state.hintsUsed = state.level.hints - state.hintsLeft;
    if (preset.timeLeft != null) state.timeLeft = preset.timeLeft;
  }

  function restartLevel() {
    if (state.screen !== "play") return;
    startLevel(state.levelIndex);
  }

  /* ---------------- HUD ---------------- */

  function refreshHUD() {
    if (!state.level) return;
    DT.ui.updateHUD({
      foundCount: state.foundCount,
      total: state.level.differences.length,
      timeLeft: state.timeLeft,
      score: state.score,
      combo: state.combo,
      hintsLeft: state.hintsLeft,
      playing: state.playing,
      lastFoundLabel: state.lastFoundLabel
    }, state.level, state.levelIndex);
  }

  /* ---------------- rules ---------------- */

  function nearestDifference(x, y, onlyUnfound) {
    var best = null, bestDist = Infinity;
    state.level.differences.forEach(function (diff, idx) {
      if (onlyUnfound && state.found[idx]) return;
      var d = Math.hypot(x - diff.x, y - diff.y);
      if (d <= diff.r + 10 && d < bestDist) {
        best = { diff: diff, index: idx, dist: d };
        bestDist = d;
      }
    });
    return best;
  }

  /* A click on either panel, in logical scene coordinates. */
  function guess(x, y, panel) {
    if (!state.playing || DT.ui.resultVisible()) return;
    DT.audio.unlock();
    var hit = nearestDifference(x, y, true);

    if (hit) {
      state.clicks++;
      state.found[hit.index] = true;
      state.foundAt[hit.index] = performance.now();
      state.foundCount++;
      state.combo++;
      var points = 100 + (state.combo - 1) * 20;
      state.score += points;
      state.lastFoundLabel = hit.diff.label;
      if (state.hintMarker && state.hintMarker.diff === hit.diff) state.hintMarker = null;
      spawnParticles(hit.diff.x, hit.diff.y);
      DT.audio.found(state.combo);
      DT.ui.popCounter();
      DT.ui.feedback(panel === "left" ? "holderLeft" : "holderRight",
        x / DT.W, y / DT.H, "+" + points, "#16a34a");
      refreshHUD();
      if (state.foundCount >= state.level.differences.length) winLevel();
      return;
    }

    /* Clicking an already-ringed spot is free — no penalty. */
    if (nearestDifference(x, y, false)) {
      DT.ui.feedback(panel === "left" ? "holderLeft" : "holderRight",
        x / DT.W, y / DT.H, "Already found", "#6c5ce7");
      return;
    }

    state.clicks++;
    state.mistakes++;
    state.combo = 0;
    state.score = Math.max(0, state.score - 25);
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.wrongMarker = { x: x, y: y, until: performance.now() + 650 };
    DT.audio.wrong();
    DT.ui.shakePanel(panel === "left" ? "panelLeft" : "panelRight");
    DT.ui.feedback(panel === "left" ? "holderLeft" : "holderRight",
      x / DT.W, y / DT.H, "✕  −5s", "#e11d48");
    refreshHUD();
    if (state.timeLeft <= 0) loseLevel();
  }

  function useHint() {
    if (!state.playing || DT.ui.resultVisible() || state.hintsLeft <= 0) return;
    var remaining = [];
    state.level.differences.forEach(function (diff, idx) {
      if (!state.found[idx]) remaining.push(diff);
    });
    if (!remaining.length) return;
    var pick = remaining[Math.floor(Math.random() * remaining.length)];
    state.hintsLeft--;
    state.hintsUsed++;
    state.score = Math.max(0, state.score - 50);
    state.hintMarker = { diff: pick, until: performance.now() + 1900 };
    DT.audio.hint();
    refreshHUD();
  }

  function starsFor(timeLeft, mistakes, hintsUsed) {
    var ratio = timeLeft / state.level.timeLimit;
    if (mistakes <= 1 && hintsUsed === 0 && ratio > 0.22) return 3;
    if (mistakes <= 4 && ratio > 0.08) return 2;
    return 1;
  }

  function accuracy() {
    if (!state.clicks) return 100;
    return Math.round((state.foundCount / state.clicks) * 100);
  }

  function winLevel() {
    state.playing = false;
    var timeUsed = state.level.timeLimit - state.timeLeft;
    var timeBonus = Math.round(state.timeLeft) * 2;
    state.score += timeBonus;
    var stars = starsFor(state.timeLeft, state.mistakes, state.hintsUsed);

    var id = state.level.id;
    var prev = progress.best[id];
    if (!prev || state.score > prev.score) {
      progress.best[id] = {
        score: state.score,
        stars: Math.max(stars, prev ? prev.stars : 0),
        timeUsed: Math.round(timeUsed)
      };
    } else if (stars > prev.stars) {
      prev.stars = stars;
    }
    progress.unlocked = Math.min(DT.LEVELS.length - 1,
      Math.max(progress.unlocked, state.levelIndex + 1));
    saveProgress();
    refreshHUD();
    DT.audio.win();

    var isLast = state.levelIndex >= DT.LEVELS.length - 1;
    var allCleared = Object.keys(progress.best).length >= DT.LEVELS.length;
    var cells = [
      [String(state.score), "Score"],
      [DT.ui.fmtTime(timeUsed), "Time"],
      [accuracy() + "%", "Accuracy"],
      [String(state.mistakes), "Misses"]
    ];

    if (isLast && allCleared) {
      var totalStars = 0, totalScore = 0;
      Object.keys(progress.best).forEach(function (key) {
        totalStars += progress.best[key].stars;
        totalScore += progress.best[key].score;
      });
      DT.ui.showResult({
        emoji: "🏆",
        title: "Every scene solved!",
        sub: "You spotted all " + DT.totalDifferences + " differences across " +
          DT.LEVELS.length + " scenes. Eagle eyes, officially certified.",
        stars: stars,
        cells: [
          [String(totalScore), "Total score"],
          [totalStars + " / " + (DT.LEVELS.length * 3), "Stars"],
          [DT.ui.fmtTime(timeUsed), "Final scene"],
          [accuracy() + "%", "Accuracy"]
        ],
        confetti: true,
        actions: [
          { label: "↻ Replay finale", onClick: function () { startLevel(state.levelIndex); } },
          { label: "Level select", primary: true, onClick: goLevels }
        ]
      });
      return;
    }

    DT.ui.showResult({
      emoji: stars === 3 ? "🌟" : "🎉",
      title: state.level.name + " cleared!",
      sub: "All " + state.level.differences.length + " differences found" +
        (timeBonus ? " · +" + timeBonus + " time bonus" : "") +
        (isLast ? "" : " · “" + DT.LEVELS[state.levelIndex + 1].name + "” unlocked!"),
      stars: stars,
      cells: cells,
      confetti: true,
      actions: isLast
        ? [
            { label: "↻ Replay", onClick: function () { startLevel(state.levelIndex); } },
            { label: "Level select", primary: true, onClick: goLevels }
          ]
        : [
            { label: "↻ Replay", onClick: function () { startLevel(state.levelIndex); } },
            { label: "Levels", onClick: goLevels },
            { label: "Next level →", primary: true,
              onClick: function () { startLevel(state.levelIndex + 1); } }
          ]
    });
  }

  function loseLevel() {
    state.playing = false;
    state.timeLeft = 0;
    refreshHUD();
    DT.audio.lose();
    var left = state.level.differences.length - state.foundCount;
    DT.ui.showResult({
      emoji: "⏰",
      title: "Time's up!",
      sub: left + (left === 1 ? " difference" : " differences") +
        " stayed hidden in " + state.level.name + ". The twins win this round…",
      stars: null,
      cells: [
        [state.foundCount + " / " + state.level.differences.length, "Found"],
        [String(state.score), "Score"],
        [accuracy() + "%", "Accuracy"],
        [String(state.mistakes), "Misses"]
      ],
      confetti: false,
      actions: [
        { label: "Level select", onClick: goLevels },
        { label: "↻ Try again", primary: true,
          onClick: function () { startLevel(state.levelIndex); } }
      ]
    });
  }

  /* ---------------- particles ---------------- */

  function spawnParticles(x, y) {
    var colors = ["#16a34a", "#ffb703", "#ff5d73", "#38c6b8", "#6c5ce7"];
    for (var i = 0; i < 26; i++) {
      var ang = Math.random() * Math.PI * 2;
      var speed = 0.6 + Math.random() * 2.4;
      state.particles.push({
        x: x, y: y,
        vx: Math.cos(ang) * speed,
        vy: Math.sin(ang) * speed - 0.8,
        life: 1,
        decay: 0.016 + Math.random() * 0.02,
        r: 2 + Math.random() * 3.4,
        color: colors[i % colors.length]
      });
    }
  }

  function stepParticles() {
    state.particles = state.particles.filter(function (p) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.045;
      p.life -= p.decay;
      return p.life > 0;
    });
  }

  /* ---------------- rendering ---------------- */

  var canvases = null;
  function setupCanvases() {
    canvases = [
      { el: DT.ui.el("canvasLeft"), panel: "left", twin: false },
      { el: DT.ui.el("canvasRight"), panel: "right", twin: true }
    ];
    canvases.forEach(function (cv) {
      cv.el.width = Math.round(DT.W * RENDER_SCALE);
      cv.el.height = Math.round(DT.H * RENDER_SCALE);
      cv.ctx = cv.el.getContext("2d");
    });
  }

  function drawFoundRing(c, diff, now) {
    var pulse = 1 + Math.sin(now / 320 + diff.x) * 0.045;
    var r = Math.max(21, diff.r * 0.8) * pulse;
    c.beginPath();
    c.arc(diff.x, diff.y, r, 0, Math.PI * 2);
    c.strokeStyle = "rgba(255,255,255,.95)";
    c.lineWidth = 7;
    c.stroke();
    c.beginPath();
    c.arc(diff.x, diff.y, r, 0, Math.PI * 2);
    c.strokeStyle = "#16a34a";
    c.lineWidth = 4;
    c.stroke();
    /* check badge */
    var bx = diff.x + r * 0.72, by = diff.y - r * 0.72;
    c.beginPath();
    c.arc(bx, by, 11, 0, Math.PI * 2);
    c.fillStyle = "#16a34a";
    c.fill();
    c.lineWidth = 2.5;
    c.strokeStyle = "#ffffff";
    c.stroke();
    c.beginPath();
    c.moveTo(bx - 5, by);
    c.lineTo(bx - 1.5, by + 4);
    c.lineTo(bx + 5.5, by - 4.5);
    c.strokeStyle = "#ffffff";
    c.lineWidth = 3;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.stroke();
  }

  function drawHintRing(c, diff, now) {
    var remain = state.hintMarker.until - now;
    var alpha = Math.min(1, remain / 500);
    var r = diff.r + 16 + Math.sin(now / 130) * 5;
    c.save();
    c.globalAlpha = alpha;
    c.beginPath();
    c.arc(diff.x, diff.y, r, 0, Math.PI * 2);
    c.setLineDash([10, 8]);
    c.lineDashOffset = -now / 28;
    c.strokeStyle = "#ffb703";
    c.lineWidth = 5;
    c.stroke();
    c.setLineDash([]);
    c.beginPath();
    c.arc(diff.x, diff.y, r + 7, 0, Math.PI * 2);
    c.strokeStyle = "rgba(255,183,3,.35)";
    c.lineWidth = 10;
    c.stroke();
    c.restore();
  }

  function drawWrongMark(c, now) {
    var m = state.wrongMarker;
    var alpha = Math.max(0, (m.until - now) / 650);
    c.save();
    c.globalAlpha = alpha;
    c.strokeStyle = "#e11d48";
    c.lineWidth = 6;
    c.lineCap = "round";
    var s = 15;
    c.beginPath();
    c.moveTo(m.x - s, m.y - s); c.lineTo(m.x + s, m.y + s);
    c.moveTo(m.x + s, m.y - s); c.lineTo(m.x - s, m.y + s);
    c.stroke();
    c.beginPath();
    c.arc(m.x, m.y, 24 + (1 - alpha) * 12, 0, Math.PI * 2);
    c.strokeStyle = "rgba(225,29,72,.6)";
    c.lineWidth = 3.5;
    c.stroke();
    c.restore();
  }

  function drawMagnifier(c) {
    var h = state.hover;
    c.save();
    c.beginPath();
    c.arc(h.x, h.y, 36, 0, Math.PI * 2);
    c.fillStyle = "rgba(255,255,255,.10)";
    c.fill();
    c.strokeStyle = "rgba(29,36,64,.85)";
    c.lineWidth = 3.5;
    c.stroke();
    c.beginPath();
    c.arc(h.x, h.y, 36, 0, Math.PI * 2);
    c.strokeStyle = "rgba(255,255,255,.8)";
    c.lineWidth = 1.4;
    c.stroke();
    /* handle */
    var hx = h.x + 26, hy = h.y + 26;
    c.beginPath();
    c.moveTo(hx, hy);
    c.lineTo(hx + 17, hy + 17);
    c.strokeStyle = "rgba(29,36,64,.85)";
    c.lineWidth = 8;
    c.lineCap = "round";
    c.stroke();
    /* crosshair ticks */
    c.strokeStyle = "rgba(255,93,115,.95)";
    c.lineWidth = 2.6;
    [[0, -13, 0, -6], [0, 6, 0, 13], [-13, 0, -6, 0], [6, 0, 13, 0]].forEach(function (seg) {
      c.beginPath();
      c.moveTo(h.x + seg[0], h.y + seg[1]);
      c.lineTo(h.x + seg[2], h.y + seg[3]);
      c.stroke();
    });
    c.restore();
  }

  function renderPanel(cv, now) {
    var c = cv.ctx;
    c.setTransform(RENDER_SCALE, 0, 0, RENDER_SCALE, 0, 0);
    c.clearRect(0, 0, DT.W, DT.H);
    DT.scenes[state.level.id](c, cv.twin, now / 1000);

    if (state.hintMarker && now < state.hintMarker.until) {
      drawHintRing(c, state.hintMarker.diff, now);
    }
    state.level.differences.forEach(function (diff, idx) {
      if (!state.found[idx]) return;
      drawFoundRing(c, diff, now);
      /* expanding ripple for the first moments after a find */
      var age = now - (state.foundAt[idx] || 0);
      if (age >= 0 && age < 750) {
        var k = age / 750;
        c.save();
        c.globalAlpha = (1 - k) * 0.75;
        c.beginPath();
        c.arc(diff.x, diff.y, Math.max(21, diff.r * 0.8) + k * 46, 0, Math.PI * 2);
        c.strokeStyle = "#16a34a";
        c.lineWidth = 5 - k * 3;
        c.stroke();
        c.restore();
      }
    });
    state.particles.forEach(function (p) {
      c.save();
      c.globalAlpha = Math.max(0, p.life);
      c.beginPath();
      c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      c.fillStyle = p.color;
      c.fill();
      c.restore();
    });
    if (state.wrongMarker && now < state.wrongMarker.until) drawWrongMark(c, now);
    if (state.hover && state.hover.panel === cv.panel && state.playing) drawMagnifier(c);
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (state.screen !== "play" || !state.level) return;

    /* clock */
    if (state.playing && !state.frozen && !DT.ui.resultVisible()) {
      var dt = (now - state.lastTickAt) / 1000;
      state.timeLeft = Math.max(0, state.timeLeft - dt);
      var whole = Math.ceil(state.timeLeft);
      if (whole !== state.lastWholeSecond) {
        state.lastWholeSecond = whole;
        if (whole <= 10 && whole > 0) DT.audio.tick();
        refreshHUD();
      }
      if (state.timeLeft <= 0) loseLevel();
    }
    state.lastTickAt = now;

    if (state.hintMarker && now >= state.hintMarker.until) state.hintMarker = null;
    if (state.wrongMarker && now >= state.wrongMarker.until) state.wrongMarker = null;
    stepParticles();

    canvases.forEach(function (cv) { renderPanel(cv, now); });
  }

  /* ---------------- showcase presets (?shot=…) ---------------- */

  function applyShotMode(mode) {
    state.shotMode = true;
    if (mode === "cover") {
      /* Night Market mid-hunt: 3 ringed, 7 still hiding. */
      startLevel(5, { found: [1, 5, 8], score: 340, combo: 3, mistakes: 1,
        hintsLeft: 2, timeLeft: 196 });
    } else if (mode === "play") {
      /* Farm Morning halfway there. */
      startLevel(3, { found: [2, 3, 5, 7], score: 470, combo: 2, mistakes: 1,
        hintsLeft: 3, timeLeft: 128 });
    } else if (mode === "levels") {
      progress = {
        unlocked: 5,
        best: {
          seaside: { score: 980, stars: 3, timeUsed: 64 },
          forest: { score: 1120, stars: 3, timeUsed: 88 },
          cafe: { score: 1240, stars: 2, timeUsed: 121 },
          farm: { score: 1410, stars: 2, timeUsed: 149 }
        }
      };
      goLevels();
    } else if (mode === "win") {
      startLevel(1, { found: [0, 1, 2, 3, 4, 5], score: 1180, combo: 6,
        mistakes: 1, hintsLeft: 3, timeLeft: 62 });
      state.playing = false;
      DT.ui.showResult({
        emoji: "🌟",
        title: "Forest Camp cleared!",
        sub: "All 6 differences found · +124 time bonus · “City Café” unlocked!",
        stars: 3,
        cells: [["1304", "Score"], ["1:28", "Time"], ["86%", "Accuracy"], ["1", "Misses"]],
        confetti: true,
        actions: [
          { label: "↻ Replay", onClick: function () { startLevel(1); } },
          { label: "Levels", onClick: goLevels },
          { label: "Next level →", primary: true, onClick: function () { startLevel(2); } }
        ]
      });
    } else {
      goHome();
    }
  }

  /* ---------------- boot ---------------- */

  function init() {
    setupCanvases();
    var params = new URLSearchParams(window.location.search);
    var shot = params.get("shot");
    if (shot) applyShotMode(shot);
    else goHome();
    requestAnimationFrame(frame);
  }

  return {
    state: state,
    progress: function () { return progress; },
    init: init,
    goHome: goHome,
    goLevels: goLevels,
    startLevel: startLevel,
    restartLevel: restartLevel,
    guess: guess,
    useHint: useHint,
    setHover: function (hover) { state.hover = hover; }
  };
})();
