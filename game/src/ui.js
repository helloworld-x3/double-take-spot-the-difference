/* Double Take — DOM presentation: screens, level cards, HUD, dialogs.
   Game rules live in game.js; this file only paints what it is told. */
window.DT = window.DT || {};

DT.ui = (function () {
  "use strict";

  function el(id) { return document.getElementById(id); }

  function fmtTime(totalSeconds) {
    var s = Math.max(0, Math.ceil(totalSeconds));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return m + ":" + (r < 10 ? "0" : "") + r;
  }

  function showScreen(name) {
    ["home", "levels", "play"].forEach(function (n) {
      el("screen-" + n).classList.toggle("active", n === name);
    });
    window.scrollTo(0, 0);
  }

  function starsHtml(count) {
    var html = "";
    for (var i = 0; i < 3; i++) {
      html += '<span class="' + (i < count ? "on" : "") + '">★</span>';
    }
    return html;
  }

  /* Level-select grid. Each card thumbnail is the actual scene painter
     run once at thumbnail size — no image assets anywhere. */
  function buildLevelCards(progress, onPick) {
    var grid = el("levelGrid");
    grid.innerHTML = "";
    DT.LEVELS.forEach(function (level, idx) {
      var unlocked = idx <= progress.unlocked;
      var best = progress.best[level.id] || null;
      var card = document.createElement("button");
      card.className = "level-card" + (unlocked ? "" : " locked");
      card.type = "button";
      card.setAttribute("aria-label",
        "Level " + (idx + 1) + ": " + level.name + (unlocked ? "" : " (locked)"));

      var thumb = document.createElement("div");
      thumb.className = "thumb";
      var cv = document.createElement("canvas");
      cv.width = DT.W;
      cv.height = DT.H;
      var ctx = cv.getContext("2d");
      DT.scenes[level.id](ctx, false, 1.4);
      thumb.appendChild(cv);
      if (!unlocked) {
        var lock = document.createElement("div");
        lock.className = "lock";
        lock.textContent = "🔒";
        thumb.appendChild(lock);
      }
      card.appendChild(thumb);

      var meta = document.createElement("div");
      meta.className = "meta";
      meta.innerHTML =
        '<div class="row1"><span class="num">LEVEL ' + (idx + 1) + "</span>" +
        "<h3>" + level.name + "</h3></div>" +
        '<p class="desc">' + level.tagline + "</p>" +
        '<div class="row2">' +
        '<span class="pill diffs">🔍 ' + level.differences.length + " differences</span>" +
        '<span class="pill">' + level.difficulty + "</span>" +
        (best
          ? '<span class="best">Best ' + best.score + " pts · " + fmtTime(best.timeUsed) + "</span>"
          : '<span class="best">' + (unlocked ? "Not cleared yet" : "Clear the previous scene") + "</span>") +
        '<span class="stars">' + starsHtml(best ? best.stars : 0) + "</span>" +
        "</div>";
      card.appendChild(meta);

      if (unlocked) {
        card.addEventListener("click", function () { onPick(idx); });
      }
      grid.appendChild(card);
    });
  }

  function updateHomeStats(progress) {
    var cleared = Object.keys(progress.best).length;
    var stars = 0;
    Object.keys(progress.best).forEach(function (id) { stars += progress.best[id].stars; });
    el("homeStats").textContent = cleared === 0
      ? DT.LEVELS.length + " scenes · " + DT.totalDifferences +
        " differences · wrong clicks cost 5 seconds"
      : "Progress: " + cleared + " of " + DT.LEVELS.length + " scenes cleared · " +
        stars + " of " + (DT.LEVELS.length * 3) + " stars earned";
  }

  function buildDots(total) {
    var box = el("progressDots");
    box.innerHTML = "";
    for (var i = 0; i < total; i++) {
      var d = document.createElement("span");
      d.className = "dot";
      box.appendChild(d);
    }
  }

  /* state: {foundCount,total,timeLeft,score,combo,hintsLeft,lastFoundLabel} */
  function updateHUD(state, level, levelIndex) {
    el("hudLevelTag").textContent = "Level " + (levelIndex + 1) + " of " + DT.LEVELS.length;
    el("hudLevelName").textContent = level.name;
    el("hudDifficulty").textContent =
      level.difficulty + " · find " + state.total + " differences";
    el("counterBig").textContent = String(state.total - state.foundCount);
    el("statTimer").textContent = fmtTime(state.timeLeft);
    el("timerBox").classList.toggle("low", state.timeLeft <= 20 && state.playing);
    el("statScore").textContent = String(state.score);
    el("statCombo").textContent = "×" + Math.max(1, state.combo);
    el("comboBox").classList.toggle("hot", state.combo >= 3);
    el("hintCount").textContent = String(state.hintsLeft);
    el("btnHint").disabled = state.hintsLeft <= 0 || !state.playing;
    var dots = el("progressDots").children;
    for (var i = 0; i < dots.length; i++) {
      dots[i].classList.toggle("found", i < state.foundCount);
    }
    el("foundList").innerHTML = state.lastFoundLabel
      ? "Last find: <b>" + state.lastFoundLabel + "</b>"
      : "";
  }

  function popCounter() {
    var box = el("counterBox");
    box.classList.remove("pop");
    void box.offsetWidth; /* restart the animation */
    box.classList.add("pop");
  }

  function shakePanel(panelId) {
    var p = el(panelId);
    p.classList.remove("shake");
    void p.offsetWidth;
    p.classList.add("shake");
  }

  /* Floating "+140" / "−5s" text over a panel. x,y are fractions 0..1. */
  function feedback(holderId, xFrac, yFrac, text, color) {
    var holder = el(holderId);
    var node = document.createElement("div");
    node.className = "feedback";
    node.textContent = text;
    node.style.left = (xFrac * 100) + "%";
    node.style.top = (yFrac * 100) + "%";
    node.style.color = color;
    holder.appendChild(node);
    requestAnimationFrame(function () { node.classList.add("show"); });
    setTimeout(function () { node.remove(); }, 1050);
  }

  function spawnConfetti() {
    var box = el("confetti");
    box.innerHTML = "";
    var colors = ["#ff5d73", "#ffb703", "#0ea5a4", "#6c5ce7", "#ff8a5c", "#38c6b8"];
    for (var i = 0; i < 46; i++) {
      var piece = document.createElement("i");
      piece.style.left = (Math.random() * 100) + "%";
      piece.style.background = colors[i % colors.length];
      piece.style.animationDuration = (1.6 + Math.random() * 1.8) + "s";
      piece.style.animationDelay = (Math.random() * 0.5) + "s";
      piece.style.transform = "rotate(" + (Math.random() * 360) + "deg)";
      box.appendChild(piece);
    }
  }

  /* opts: {emoji,title,sub,stars(null to hide),cells:[[value,label]...],
            actions:[{label,primary,onClick}], confetti} */
  function showResult(opts) {
    el("dlgEmoji").textContent = opts.emoji;
    el("dlgTitle").textContent = opts.title;
    el("dlgSub").textContent = opts.sub || "";
    el("dlgStars").innerHTML = opts.stars == null ? "" : starsHtml(opts.stars);
    el("dlgStars").style.display = opts.stars == null ? "none" : "";
    var grid = el("dlgGrid");
    grid.innerHTML = "";
    (opts.cells || []).forEach(function (cell) {
      var d = document.createElement("div");
      d.className = "cell";
      d.innerHTML = '<div class="v">' + cell[0] + '</div><div class="k">' + cell[1] + "</div>";
      grid.appendChild(d);
    });
    var actions = el("dlgActions");
    actions.innerHTML = "";
    opts.actions.forEach(function (action) {
      var b = document.createElement("button");
      b.className = "btn" + (action.primary ? " primary" : "");
      b.innerHTML = action.label;
      b.addEventListener("click", function () {
        DT.audio.click();
        action.onClick();
      });
      actions.appendChild(b);
    });
    if (opts.confetti) spawnConfetti();
    else el("confetti").innerHTML = "";
    el("overlay").classList.add("active");
  }

  function hideResult() {
    el("overlay").classList.remove("active");
  }

  function resultVisible() {
    return el("overlay").classList.contains("active");
  }

  return {
    el: el,
    fmtTime: fmtTime,
    showScreen: showScreen,
    buildLevelCards: buildLevelCards,
    updateHomeStats: updateHomeStats,
    buildDots: buildDots,
    updateHUD: updateHUD,
    popCounter: popCounter,
    shakePanel: shakePanel,
    feedback: feedback,
    showResult: showResult,
    hideResult: hideResult,
    resultVisible: resultVisible
  };
})();
