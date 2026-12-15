/* Double Take — shared canvas painting helpers.
   Every scene is drawn in a fixed 560x420 logical space; the renderer
   scales the context, so painters never think about pixels or DPR. */
window.DT = window.DT || {};

DT.W = 560;
DT.H = 420;

DT.draw = (function () {
  "use strict";

  /* Deterministic 0..1 hash. Scenes use hash(i) for scatter (stars, grass,
     windows) so both twins get identical decoration — only the planted
     differences may diverge. */
  function hash(n) {
    var x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }
  function range(n, lo, hi) { return lo + hash(n) * (hi - lo); }

  function circle(c, x, y, r, fill) {
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    if (fill) { c.fillStyle = fill; c.fill(); }
  }
  function ellipse(c, x, y, rx, ry, fill) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { c.fillStyle = fill; c.fill(); }
  }
  function rect(c, x, y, w, h, fill) {
    if (fill) c.fillStyle = fill;
    c.fillRect(x, y, w, h);
  }
  function roundRect(c, x, y, w, h, r, fill) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
  }
  function poly(c, pts, fill) {
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
  }
  function line(c, x1, y1, x2, y2, stroke, width) {
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.strokeStyle = stroke;
    c.lineWidth = width || 2;
    c.lineCap = "round";
    c.stroke();
  }
  function curve(c, x1, y1, cx, cy, x2, y2, stroke, width) {
    c.beginPath();
    c.moveTo(x1, y1);
    c.quadraticCurveTo(cx, cy, x2, y2);
    c.strokeStyle = stroke;
    c.lineWidth = width || 2;
    c.lineCap = "round";
    c.stroke();
  }
  /* Vertical gradient sky (or any band). stops: [[0,"#.."],[1,"#.."]] */
  function vGrad(c, y0, y1, stops) {
    var g = c.createLinearGradient(0, y0, 0, y1);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    return g;
  }
  function sky(c, stops, horizonY) {
    c.fillStyle = vGrad(c, 0, horizonY || DT.H, stops);
    c.fillRect(0, 0, DT.W, horizonY || DT.H);
  }
  /* Soft radial glow behind suns, moons, lamps. */
  function glow(c, x, y, r, rgba) {
    var g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rgba);
    g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function cloud(c, x, y, s, fill) {
    c.fillStyle = fill;
    ellipse(c, x, y, 34 * s, 15 * s, fill);
    ellipse(c, x - 24 * s, y + 5 * s, 24 * s, 11 * s, fill);
    ellipse(c, x + 26 * s, y + 5 * s, 26 * s, 12 * s, fill);
    ellipse(c, x + 2 * s, y - 9 * s, 24 * s, 13 * s, fill);
  }
  function pineTree(c, x, baseY, h, trunk, leaf, snow) {
    rect(c, x - 4, baseY - h * 0.16, 8, h * 0.16, trunk || "#6b4a2f");
    var tiers = 3;
    for (var i = 0; i < tiers; i++) {
      var w = h * (0.52 - i * 0.11);
      var yTop = baseY - h * (0.32 + i * 0.26);
      var yBot = baseY - h * (0.10 + i * 0.24);
      poly(c, [[x - w / 2, yBot], [x + w / 2, yBot], [x, yTop]], leaf || "#2e7d4f");
      if (snow) {
        poly(c, [[x - w * 0.30, yBot - h * 0.10], [x + w * 0.30, yBot - h * 0.10], [x, yTop + h * 0.04]],
          "rgba(255,255,255,.85)");
      }
    }
  }
  function roundTree(c, x, baseY, r, trunk, leaf) {
    rect(c, x - 5, baseY - r * 1.15, 10, r * 1.15, trunk || "#7a5230");
    circle(c, x, baseY - r * 1.55, r, leaf || "#3f9e4d");
    circle(c, x - r * 0.62, baseY - r * 1.15, r * 0.62, leaf || "#3f9e4d");
    circle(c, x + r * 0.62, baseY - r * 1.15, r * 0.62, leaf || "#3f9e4d");
    circle(c, x - r * 0.3, baseY - r * 1.8, r * 0.34, "rgba(255,255,255,.18)");
  }
  function star(c, x, y, r, fill) {
    c.beginPath();
    for (var i = 0; i < 10; i++) {
      var ang = -Math.PI / 2 + i * Math.PI / 5;
      var rad = i % 2 === 0 ? r : r * 0.45;
      var px = x + Math.cos(ang) * rad, py = y + Math.sin(ang) * rad;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
    c.fillStyle = fill;
    c.fill();
  }
  function heart(c, x, y, s, fill) {
    c.beginPath();
    c.moveTo(x, y + s * 0.85);
    c.bezierCurveTo(x - s * 1.25, y - s * 0.1, x - s * 0.62, y - s * 1.05, x, y - s * 0.38);
    c.bezierCurveTo(x + s * 0.62, y - s * 1.05, x + s * 1.25, y - s * 0.1, x, y + s * 0.85);
    c.fillStyle = fill;
    c.fill();
  }
  function text(c, str, x, y, size, fill, align, weight, font) {
    c.fillStyle = fill;
    c.font = (weight || 800) + " " + size + "px " + (font || '"Avenir Next","Segoe UI",system-ui,sans-serif');
    c.textAlign = align || "center";
    c.textBaseline = "middle";
    c.fillText(str, x, y);
  }
  /* Ground shadow blob under objects. */
  function shadow(c, x, y, rx, alpha) {
    ellipse(c, x, y, rx, rx * 0.24, "rgba(20,24,50," + (alpha || 0.16) + ")");
  }
  /* Scatter tiny flowers / pebbles / sparkles deterministically. */
  function scatter(c, seed, count, box, colors, rMin, rMax) {
    for (var i = 0; i < count; i++) {
      var x = range(seed + i * 3, box[0], box[2]);
      var y = range(seed + i * 3 + 1, box[1], box[3]);
      var r = range(seed + i * 3 + 2, rMin, rMax);
      circle(c, x, y, r, colors[i % colors.length]);
    }
  }
  /* A row of grass blades. */
  function grass(c, seed, count, box, color) {
    c.strokeStyle = color;
    c.lineWidth = 2;
    c.lineCap = "round";
    for (var i = 0; i < count; i++) {
      var x = range(seed + i * 2, box[0], box[2]);
      var y = range(seed + i * 2 + 1, box[1], box[3]);
      var lean = range(seed + i * 7, -4, 4);
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x + lean, y - 7, x + lean * 1.6, y - 12);
      c.stroke();
    }
  }
  /* Little bird: two arcs. */
  function bird(c, x, y, s, stroke) {
    c.beginPath();
    c.arc(x - 7 * s, y, 7 * s, Math.PI * 1.12, Math.PI * 1.88);
    c.arc(x + 7 * s, y, 7 * s, Math.PI * 1.12, Math.PI * 1.88);
    c.strokeStyle = stroke;
    c.lineWidth = 2.2 * s;
    c.lineCap = "round";
    c.stroke();
  }

  return {
    hash: hash, range: range, circle: circle, ellipse: ellipse, rect: rect,
    roundRect: roundRect, poly: poly, line: line, curve: curve,
    vGrad: vGrad, sky: sky, glow: glow, cloud: cloud,
    pineTree: pineTree, roundTree: roundTree, star: star, heart: heart,
    text: text, shadow: shadow, scatter: scatter, grass: grass, bird: bird
  };
})();
