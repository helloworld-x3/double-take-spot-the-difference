/* Double Take — pointer + keyboard input.
   Pointer positions are converted from CSS pixels into the shared
   560x420 scene space, so guessing works at any window size. */
(function () {
  "use strict";
  var game = DT.game;
  var el = DT.ui.el;

  function scenePoint(canvas, event) {
    var rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) / rect.width * DT.W,
      y: (event.clientY - rect.top) / rect.height * DT.H
    };
  }

  function bindPanel(canvasId, panel) {
    var canvas = el(canvasId);
    canvas.addEventListener("pointerdown", function (event) {
      var p = scenePoint(canvas, event);
      game.guess(p.x, p.y, panel);
    });
    canvas.addEventListener("pointermove", function (event) {
      var p = scenePoint(canvas, event);
      game.setHover({ panel: panel, x: p.x, y: p.y });
    });
    canvas.addEventListener("pointerleave", function () {
      game.setHover(null);
    });
  }

  function firstUnclearedLevel() {
    var progress = game.progress();
    for (var i = 0; i < DT.LEVELS.length; i++) {
      if (!progress.best[DT.LEVELS[i].id]) return Math.min(i, progress.unlocked);
    }
    return 0;
  }

  function bindButtons() {
    el("logoHome").addEventListener("click", function () {
      DT.audio.click();
      game.goHome();
    });
    el("navLevels").addEventListener("click", function () {
      DT.audio.unlock();
      DT.audio.click();
      game.goLevels();
    });
    el("navSound").addEventListener("click", function () {
      var on = DT.audio.toggle();
      el("navSound").textContent = on ? "🔊 Sound" : "🔇 Muted";
    });
    el("btnPlay").addEventListener("click", function () {
      DT.audio.unlock();
      DT.audio.click();
      game.startLevel(firstUnclearedLevel());
    });
    el("btnChoose").addEventListener("click", function () {
      DT.audio.unlock();
      DT.audio.click();
      game.goLevels();
    });
    el("btnHint").addEventListener("click", function () { game.useHint(); });
    el("btnRestart").addEventListener("click", function () {
      DT.audio.click();
      game.restartLevel();
    });
    el("btnQuit").addEventListener("click", function () {
      DT.audio.click();
      game.goLevels();
    });
  }

  function bindKeyboard() {
    document.addEventListener("keydown", function (event) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      var key = event.key.toLowerCase();
      var screen = game.state.screen;

      if (DT.ui.resultVisible()) {
        if (key === "enter" || key === " ") {
          event.preventDefault();
          var primary = el("dlgActions").querySelector(".btn.primary") ||
            el("dlgActions").querySelector(".btn");
          if (primary) primary.click();
        } else if (key === "escape") {
          game.goLevels();
        }
        return;
      }

      if (screen === "play") {
        if (key === "h") game.useHint();
        else if (key === "r") game.restartLevel();
        else if (key === "escape") game.goLevels();
      } else if (screen === "levels") {
        if (key === "escape") game.goHome();
        else if (/^[1-9]$/.test(key)) {
          var idx = parseInt(key, 10) - 1;
          if (idx < DT.LEVELS.length && idx <= game.progress().unlocked) {
            DT.audio.unlock();
            game.startLevel(idx);
          }
        }
      } else if (screen === "home") {
        if (key === "enter" || key === " ") {
          event.preventDefault();
          DT.audio.unlock();
          game.startLevel(firstUnclearedLevel());
        } else if (key === "l") {
          game.goLevels();
        }
      }
      if (key === "l" && screen !== "play") game.goLevels();
      if (key === "m") el("navSound").click();
    });
  }

  bindPanel("canvasLeft", "left");
  bindPanel("canvasRight", "right");
  bindButtons();
  bindKeyboard();
  game.init();
})();
