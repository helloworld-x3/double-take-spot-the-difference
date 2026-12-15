/* Double Take — tiny WebAudio synth. No audio files, every blip is generated. */
window.DT = window.DT || {};

DT.audio = (function () {
  "use strict";
  var ctx = null;
  var enabled = true;

  function ensureContext() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  /* One enveloped oscillator note. */
  function tone(freq, startIn, dur, type, volume, slideTo) {
    var ac = ensureContext();
    if (!ac || !enabled) return;
    var t0 = ac.currentTime + (startIn || 0);
    var osc = ac.createOscillator();
    var gain = ac.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(volume || 0.16, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain).connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  return {
    isEnabled: function () { return enabled; },
    toggle: function () {
      enabled = !enabled;
      if (enabled) this.click();
      return enabled;
    },
    unlock: function () { ensureContext(); },
    click: function () { tone(620, 0, 0.07, "triangle", 0.10); },
    /* Rising two-note chime; pitch climbs with the combo. */
    found: function (combo) {
      var base = 660 * Math.pow(1.059, Math.min(combo || 0, 8));
      tone(base, 0, 0.16, "sine", 0.18);
      tone(base * 1.5, 0.07, 0.22, "sine", 0.18);
      tone(base * 2, 0.14, 0.26, "triangle", 0.10);
    },
    wrong: function () {
      tone(190, 0, 0.20, "sawtooth", 0.07, 130);
      tone(142, 0.02, 0.22, "square", 0.045, 105);
    },
    hint: function () {
      tone(1180, 0, 0.14, "sine", 0.12);
      tone(1560, 0.09, 0.20, "sine", 0.12);
    },
    tick: function () { tone(980, 0, 0.05, "square", 0.05); },
    win: function () {
      var notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      for (var i = 0; i < notes.length; i++) {
        tone(notes[i], i * 0.11, 0.34, "triangle", 0.16);
      }
      tone(1568, 0.58, 0.5, "sine", 0.12);
    },
    lose: function () {
      tone(392, 0, 0.28, "triangle", 0.14);
      tone(330, 0.18, 0.28, "triangle", 0.14);
      tone(262, 0.36, 0.45, "triangle", 0.14);
    }
  };
})();
