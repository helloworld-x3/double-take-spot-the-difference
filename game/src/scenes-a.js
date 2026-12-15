/* Double Take — scene painters, part A: Seaside / Forest / City Café.
   Each painter receives (ctx, twin, t): twin=false paints the Original,
   twin=true paints the Twin with that level's planted differences.
   Difference coordinates live in levels.js and must match the spots
   marked  // DIFF  below. */
window.DT = window.DT || {};
DT.scenes = DT.scenes || {};

(function () {
  "use strict";
  var g = DT.draw;

  /* ================================================================
     1 · SEASIDE SUNSET — 5 differences
     ================================================================ */
  DT.scenes.seaside = function (c, twin, t) {
    /* sky + sun */
    g.sky(c, [[0, "#7b5ea7"], [0.42, "#e86a92"], [0.72, "#ffb26b"], [1, "#ffd98e"]], 212);
    g.glow(c, 448, 78, 105, "rgba(255,205,110,.55)");
    /* DIFF 1 — the sun shrinks and blushes pink in the Twin */
    g.circle(c, 448, 78, twin ? 26 : 34, twin ? "#ff7b9c" : "#ffd166");
    g.circle(c, 448, 78, twin ? 19 : 26, twin ? "#ff9eb5" : "#ffe29a");

    g.cloud(c, 96, 58, 1.05, "rgba(255,214,196,.92)");
    g.cloud(c, 300, 42, 0.8, "rgba(255,196,190,.85)");
    g.cloud(c, 520, 138, 0.7, "rgba(255,205,180,.8)");
    g.cloud(c, 168, 118, 0.62, "rgba(255,220,205,.75)");

    /* birds — DIFF 2: the middle bird flies away in the Twin */
    g.bird(c, 196, 84, 1, "#4a3566");
    if (!twin) g.bird(c, 238, 62, 1.15, "#4a3566");
    g.bird(c, 282, 88, 0.9, "#4a3566");
    g.bird(c, 128, 150, 0.8, "rgba(74,53,102,.75)");
    g.bird(c, 356, 128, 0.75, "rgba(74,53,102,.7)");

    /* distant headland + town silhouette */
    g.poly(c, [[0, 212], [0, 168], [70, 150], [150, 176], [205, 212]], "#8a5a7d");
    var houseCols = ["#f7c8a0", "#f2a65a", "#e88ca0", "#f7dcc4", "#d97b8f"];
    for (var i = 0; i < 5; i++) {
      var hx = 14 + i * 36, hy = 176 - (i % 2) * 10;
      g.rect(c, hx, hy, 28, 34, houseCols[i]);
      g.poly(c, [[hx - 3, hy], [hx + 31, hy], [hx + 14, hy - 13]], "#7c4a63");
      g.rect(c, hx + 5, hy + 9, 7, 9, "#ffe9a8");
      g.rect(c, hx + 16, hy + 9, 7, 9, i % 2 ? "#5b4a72" : "#ffe9a8");
      g.rect(c, hx + 10, hy + 22, 8, 12, "#6b4560");
    }

    /* sea */
    c.fillStyle = g.vGrad(c, 212, 332, [[0, "#f2a56b"], [0.25, "#d96f8e"], [0.62, "#7e6bb5"], [1, "#4f6fb8"]]);
    c.fillRect(0, 212, DT.W, 120);
    /* sun glitter path */
    for (var s = 0; s < 26; s++) {
      var gy = 220 + s * 4.4;
      var gw = 16 + s * 2.6 + g.hash(s * 3) * 22;
      var gx = 448 - gw / 2 + Math.sin(t * 1.6 + s) * 5 + g.range(s, -9, 9);
      g.roundRect(c, gx, gy, gw, 2.6, 1.3, "rgba(255,225,160," + (0.75 - s * 0.02) + ")");
    }
    /* wave sparkles */
    c.strokeStyle = "rgba(255,255,255,.5)";
    c.lineWidth = 2;
    c.lineCap = "round";
    for (var w = 0; w < 34; w++) {
      var wx = g.range(500 + w * 3, 8, 548);
      var wy = g.range(501 + w * 3, 224, 322);
      var wl = g.range(502 + w * 3, 9, 24);
      c.beginPath();
      c.moveTo(wx, wy);
      c.quadraticCurveTo(wx + wl / 2, wy - 3.5, wx + wl, wy);
      c.stroke();
    }

    /* little distant boat */
    g.poly(c, [[316, 240], [338, 240], [332, 248], [321, 248]], "#5b4a72");
    g.poly(c, [[327, 240], [327, 222], [338, 240]], "#fff3e0");
    g.poly(c, [[325, 240], [325, 226], [316, 240]], "#f2a65a");

    /* hero sailboat — DIFF 3: white sails become teal in the Twin */
    var bob = Math.sin(t * 1.4) * 2.2;
    g.shadow(c, 168, 300 + bob, 44, 0.18);
    g.line(c, 168, 216 + bob, 168, 282 + bob, "#5a4030", 4);
    g.poly(c, [[174, 222 + bob], [174, 278 + bob], [216, 278 + bob]], twin ? "#0ea5a4" : "#fff7ea");
    g.poly(c, [[162, 230 + bob], [162, 278 + bob], [128, 278 + bob]], twin ? "#38c6b8" : "#ffe3c2");
    g.poly(c, [[168, 216 + bob], [192, 222 + bob], [168, 230 + bob]], "#ff5d73");
    g.poly(c, [[118, 282 + bob], [224, 282 + bob], [206, 302 + bob], [136, 302 + bob]], "#8a4b3a");
    g.rect(c, 118, 282 + bob, 106, 6, "#a85f47");
    g.circle(c, 152, 293 + bob, 4.5, "#ffd98e");
    g.circle(c, 172, 293 + bob, 4.5, "#ffd98e");
    g.circle(c, 192, 293 + bob, 4.5, "#ffd98e");

    /* buoys */
    [[70, 296], [392, 306], [300, 322]].forEach(function (p, idx) {
      var by = p[1] + Math.sin(t * 1.8 + idx * 2) * 2;
      g.poly(c, [[p[0] - 8, by], [p[0] + 8, by], [p[0] + 4, by - 13], [p[0] - 4, by - 13]],
        idx % 2 ? "#ffb703" : "#ff5d73");
      g.rect(c, p[0] - 6, by - 8, 12, 4, "#ffffff");
    });

    /* lighthouse on its rocks — DIFF 4: the lamp window goes dark */
    g.poly(c, [[452, 332], [560, 332], [560, 300], [516, 288], [478, 300]], "#6b5570");
    g.poly(c, [[470, 332], [520, 300], [560, 318], [560, 332]], "#59465f");
    g.shadow(c, 502, 306, 30, 0.2);
    g.poly(c, [[486, 302], [518, 302], [512, 176], [492, 176]], "#fff7ea");
    g.poly(c, [[489, 268], [515, 268], [513, 240], [491, 240]], "#ff5d73");
    g.poly(c, [[492, 212], [512, 212], [511, 196], [493, 196]], "#ff5d73");
    g.rect(c, 488, 166, 28, 12, "#4a3566");
    g.poly(c, [[486, 166], [518, 166], [502, 148]], "#ff5d73");
    g.circle(c, 502, 146, 4, "#4a3566");
    if (!twin) g.glow(c, 502, 208, 34, "rgba(255,230,150,.75)");
    g.roundRect(c, 495, 198, 14, 20, 6, twin ? "#3d3358" : "#ffe9a8");
    g.roundRect(c, 496, 276, 12, 26, 5, "#4a3566");
    g.scatter(c, 900, 16, [462, 306, 552, 330], ["#7d6884", "#8d7794"], 2, 5);

    /* sand */
    c.fillStyle = g.vGrad(c, 330, 420, [[0, "#ffe3b3"], [1, "#f7c98b"]]);
    c.fillRect(0, 330, DT.W, 90);
    c.beginPath();
    c.moveTo(0, 332);
    for (var fx = 0; fx <= DT.W; fx += 28) {
      c.quadraticCurveTo(fx + 14, 326 + Math.sin(t * 1.2 + fx) * 2, fx + 28, 332);
    }
    c.lineTo(DT.W, 344); c.lineTo(0, 344); c.closePath();
    c.fillStyle = "rgba(255,255,255,.55)";
    c.fill();
    g.scatter(c, 1100, 60, [6, 348, 554, 414], ["#eab676", "#fff0d0", "#e2a468"], 1.2, 2.8);

    /* beach umbrella — DIFF 5: red stripes turn blue in the Twin */
    g.shadow(c, 118, 404, 52, 0.16);
    g.line(c, 118, 368, 128, 406, "#8a6a4a", 4);
    for (var u = 0; u < 6; u++) {
      var a0 = Math.PI + u * Math.PI / 6, a1 = Math.PI + (u + 1) * Math.PI / 6;
      c.beginPath();
      c.moveTo(118, 368);
      c.arc(118, 368, 54, a0, a1);
      c.closePath();
      c.fillStyle = u % 2 ? "#fff7ea" : (twin ? "#2f7fd0" : "#ff5d73");
      c.fill();
    }
    g.circle(c, 118, 366, 5, twin ? "#2f7fd0" : "#ff5d73");
    /* towel + beach ball + bucket */
    g.roundRect(c, 152, 392, 66, 20, 5, "#0ea5a4");
    g.rect(c, 152, 398, 66, 4, "#ffffff");
    g.rect(c, 152, 406, 66, 4, "#ffb703");
    g.circle(c, 238, 398, 14, "#ff5d73");
    c.beginPath(); c.arc(238, 398, 14, -0.6, 0.9); c.lineTo(238, 398); c.closePath();
    c.fillStyle = "#ffffff"; c.fill();
    c.beginPath(); c.arc(238, 398, 14, 1.8, 3.4); c.lineTo(238, 398); c.closePath();
    c.fillStyle = "#ffb703"; c.fill();
    g.poly(c, [[262, 392], [284, 392], [280, 410], [266, 410]], "#6c5ce7");
    g.curve(c, 264, 392, 273, 380, 282, 392, "#6c5ce7", 3);
    /* starfish + shells + crab */
    g.star(c, 330, 402, 11, "#ff9f68");
    g.star(c, 452, 388, 8, "#f2a65a");
    g.ellipse(c, 372, 410, 8, 5, "#fff0f3");
    g.ellipse(c, 408, 398, 7, 4.5, "#ffd6e0");
    g.ellipse(c, 300, 376, 11, 7, "#e4572e");
    g.circle(c, 296, 368, 3, "#e4572e"); g.circle(c, 304, 368, 3, "#e4572e");
    g.circle(c, 285, 372, 6, "#e4572e"); g.circle(c, 315, 372, 6, "#e4572e");
    /* bunting between two poles */
    g.line(c, 356, 404, 356, 344, "#8a6a4a", 4);
    g.line(c, 470, 404, 470, 344, "#8a6a4a", 4);
    g.curve(c, 356, 346, 413, 372, 470, 346, "#7c5a44", 2);
    var flagCols = ["#ff5d73", "#ffb703", "#0ea5a4", "#6c5ce7", "#ff8a5c", "#38c6b8"];
    for (var f = 0; f < 6; f++) {
      var ft = (f + 0.5) / 6;
      var fxp = 356 + ft * 114;
      var fyp = 346 + Math.sin(ft * Math.PI) * 17;
      g.poly(c, [[fxp - 8, fyp], [fxp + 8, fyp], [fxp, fyp + 15]], flagCols[f]);
    }
    /* palm fronds top-left corner */
    c.strokeStyle = "#3d7a52"; c.lineWidth = 5; c.lineCap = "round";
    for (var p = 0; p < 5; p++) {
      c.beginPath();
      c.moveTo(-6, -4);
      c.quadraticCurveTo(40 + p * 16, 6 + p * 7, 78 + p * 20, 34 + p * 13);
      c.stroke();
    }
  };

  /* ================================================================
     2 · FOREST CAMP — 6 differences
     ================================================================ */
  DT.scenes.forest = function (c, twin, t) {
    g.sky(c, [[0, "#aee3f5"], [0.55, "#d8f3dc"], [1, "#fef9c3"]], 300);
    g.glow(c, 84, 66, 80, "rgba(255,240,180,.7)");
    g.circle(c, 84, 66, 27, "#ffe066");
    g.circle(c, 84, 66, 20, "#ffec99");
    g.cloud(c, 250, 54, 0.9, "rgba(255,255,255,.95)");
    g.cloud(c, 452, 84, 0.75, "rgba(255,255,255,.9)");
    g.bird(c, 330, 96, 0.9, "#3f6b4f");
    g.bird(c, 372, 76, 0.75, "#3f6b4f");

    /* far mountains + tree line */
    g.poly(c, [[0, 240], [110, 130], [210, 240]], "#9fc7b8");
    g.poly(c, [[86, 156], [110, 130], [134, 156], [120, 148], [110, 158], [98, 148]], "#ffffff");
    g.poly(c, [[150, 240], [290, 118], [420, 240]], "#8ab8a6");
    g.poly(c, [[262, 146], [290, 118], [318, 146], [302, 137], [290, 149], [277, 137]], "#ffffff");
    g.poly(c, [[360, 240], [480, 150], [560, 240]], "#9fc7b8");
    for (var i = 0; i < 14; i++) {
      g.pineTree(c, 16 + i * 41 + g.range(i, -6, 6), 262, g.range(i + 40, 62, 96), "#5d4630", "#5b9a72");
    }
    /* meadow */
    c.fillStyle = g.vGrad(c, 252, 420, [[0, "#8fd07a"], [1, "#57a85e"]]);
    c.fillRect(0, 252, DT.W, 168);
    g.ellipse(c, 280, 356, 240, 58, "#a5dd8f");
    g.grass(c, 2000, 90, [4, 272, 556, 416], "#4c9455");
    g.scatter(c, 2100, 42, [8, 286, 552, 414],
      ["#ffffff", "#ffd93d", "#ff8fab", "#c77dff"], 2, 3.6);

    /* big framing pines */
    g.pineTree(c, 34, 420, 300, "#5d4630", "#2e7d4f");
    g.pineTree(c, 528, 420, 320, "#5d4630", "#2e7d4f");
    g.pineTree(c, 486, 400, 210, "#5d4630", "#35915c");

    /* owl branch — DIFF 1: the owl is gone in the Twin */
    g.curve(c, 528, 168, 492, 156, 448, 162, "#5d4630", 9);
    g.circle(c, 470, 152, 13, "#35915c");
    g.circle(c, 442, 158, 11, "#2e7d4f");
    if (!twin) {
      g.ellipse(c, 455, 146, 17, 21, "#8a5a3b");
      g.ellipse(c, 455, 154, 11, 13, "#e8cfa8");
      g.circle(c, 448, 138, 7.5, "#ffffff");
      g.circle(c, 462, 138, 7.5, "#ffffff");
      g.circle(c, 448, 138, 3.6, "#263238");
      g.circle(c, 462, 138, 3.6, "#263238");
      g.poly(c, [[451, 145], [459, 145], [455, 151]], "#ffb703");
      g.poly(c, [[440, 128], [446, 118], [450, 129]], "#8a5a3b");
      g.poly(c, [[470, 128], [464, 118], [460, 129]], "#8a5a3b");
      g.ellipse(c, 439, 150, 6, 12, "#75502f");
      g.ellipse(c, 471, 150, 6, 12, "#75502f");
    }

    /* tent — DIFF 2: teal door becomes plum in the Twin */
    g.shadow(c, 172, 372, 96, 0.18);
    g.poly(c, [[82, 370], [262, 370], [172, 256]], "#f4842c");
    g.poly(c, [[172, 256], [262, 370], [206, 370]], "#e06f1f");
    g.poly(c, [[82, 370], [172, 256], [140, 370]], "#fb9a4a");
    g.poly(c, [[140, 370], [204, 370], [172, 292]], twin ? "#7b2d8b" : "#0e7c7b");
    g.line(c, 172, 292, 172, 370, "rgba(0,0,0,.25)", 3);
    g.poly(c, [[172, 256], [172, 232], [198, 240], [172, 248]], "#ff5d73");
    g.line(c, 172, 232, 172, 258, "#5d4630", 3);
    g.line(c, 96, 356, 66, 378, "#8a6a4a", 2);
    g.line(c, 248, 356, 278, 378, "#8a6a4a", 2);
    g.circle(c, 66, 379, 3.5, "#5d4630");
    g.circle(c, 278, 379, 3.5, "#5d4630");
    /* backpack + mug by the tent */
    g.roundRect(c, 92, 338, 30, 36, 9, "#6c5ce7");
    g.roundRect(c, 98, 350, 18, 16, 5, "#8f83f0");
    g.curve(c, 100, 338, 107, 326, 114, 338, "#5748c9", 4);
    g.roundRect(c, 238, 352, 16, 14, 3, "#ff5d73");
    g.curve(c, 254, 355, 262, 359, 254, 363, "#ff5d73", 3);

    /* campfire — DIFF 3: flames shrink in the Twin */
    g.shadow(c, 330, 392, 58, 0.18);
    g.ellipse(c, 330, 386, 52, 15, "#9c8a7a");
    for (var st = 0; st < 9; st++) {
      var sa = st / 9 * Math.PI * 2;
      g.ellipse(c, 330 + Math.cos(sa) * 44, 386 + Math.sin(sa) * 12, 9, 6.5,
        st % 2 ? "#8d7c6c" : "#ab9987");
    }
    g.line(c, 306, 384, 352, 374, "#6b4a2f", 8);
    g.line(c, 354, 384, 308, 374, "#7a5230", 8);
    var flick = 1 + Math.sin(t * 9) * 0.05;
    var fh = (twin ? 30 : 52) * flick;
    g.glow(c, 330, 362, twin ? 34 : 56, "rgba(255,170,60,.5)");
    g.poly(c, [[312, 380], [330, 380 - fh], [348, 380]], "#f4842c");
    g.poly(c, [[319, 380], [330, 380 - fh * 0.68], [341, 380]], "#ffb703");
    g.poly(c, [[324, 380], [330, 380 - fh * 0.4], [336, 380]], "#fff3b0");
    /* log seats + marshmallow stick */
    g.roundRect(c, 252, 392, 62, 15, 7, "#8a5a3b");
    g.circle(c, 258, 399, 7, "#e8cfa8"); g.circle(c, 258, 399, 3.5, "#c9a876");
    g.roundRect(c, 356, 392, 62, 15, 7, "#8a5a3b");
    g.circle(c, 412, 399, 7, "#e8cfa8"); g.circle(c, 412, 399, 3.5, "#c9a876");
    g.line(c, 368, 388, 342, 362, "#8a6a4a", 3);
    g.roundRect(c, 334, 352, 13, 12, 4, "#ffffff");

    /* lantern on a pole — DIFF 4: lit in the Original, dark in the Twin */
    g.line(c, 396, 384, 396, 268, "#5d4630", 6);
    g.line(c, 396, 272, 368, 272, "#5d4630", 5);
    g.line(c, 368, 272, 368, 284, "#5d4630", 3);
    if (!twin) g.glow(c, 368, 302, 42, "rgba(255,215,110,.65)");
    g.roundRect(c, 356, 284, 24, 34, 6, "#37474f");
    g.roundRect(c, 360, 289, 16, 24, 4, twin ? "#546e7a" : "#ffe082");
    if (!twin) g.circle(c, 368, 301, 5.5, "#fff8e1");
    g.rect(c, 354, 280, 28, 6, "#263238");
    g.rect(c, 354, 316, 28, 5, "#263238");

    /* signpost — DIFF 5: PINE CAMP becomes PINE CAMPS in the Twin */
    g.shadow(c, 66, 412, 30, 0.16);
    g.rect(c, 62, 330, 8, 80, "#6b4a2f");
    g.roundRect(c, 14, 300, 104, 34, 7, "#a9713f");
    g.roundRect(c, 18, 304, 96, 26, 5, "#c08347");
    g.text(c, twin ? "PINE CAMPS" : "PINE CAMP", 66, 318, twin ? 15 : 16.5, "#fff7ea");
    g.circle(c, 24, 317, 2.6, "#6b4a2f");
    g.circle(c, 108, 317, 2.6, "#6b4a2f");
    g.roundRect(c, 30, 340, 72, 24, 6, "#8a5a3b");
    g.text(c, "LAKE →", 66, 353, 13, "#ffe9c9");

    /* mushrooms — DIFF 6: the big red cap vanishes in the Twin */
    function mushroom(x, y, s, cap) {
      g.roundRect(c, x - 4 * s, y - 12 * s, 8 * s, 13 * s, 3 * s, "#fff3e0");
      c.beginPath();
      c.arc(x, y - 11 * s, 13 * s, Math.PI, 0);
      c.closePath();
      c.fillStyle = cap;
      c.fill();
      g.circle(c, x - 6 * s, y - 17 * s, 2.4 * s, "#ffffff");
      g.circle(c, x + 4 * s, y - 20 * s, 2 * s, "#ffffff");
      g.circle(c, x + 8 * s, y - 14 * s, 1.7 * s, "#ffffff");
    }
    if (!twin) mushroom(478, 392, 1.35, "#e63946");
    mushroom(444, 400, 0.85, "#f4842c");
    mushroom(508, 404, 0.7, "#e63946");
    mushroom(140, 402, 0.65, "#f4a261");

    /* bushes, stones, butterfly, squirrel */
    g.circle(c, 428, 356, 20, "#3f9e4d");
    g.circle(c, 452, 364, 15, "#35915c");
    g.circle(c, 404, 366, 14, "#4caf63");
    g.scatter(c, 2400, 10, [408, 342, 462, 372], ["#ff8fab", "#ffffff", "#ffd93d"], 2.4, 3.6);
    g.ellipse(c, 214, 402, 15, 8, "#a8b5a0");
    g.ellipse(c, 40, 392, 13, 7, "#9db29a");
    var bx = 292 + Math.sin(t * 0.9) * 16, by = 196 + Math.cos(t * 1.7) * 9;
    g.ellipse(c, bx - 7, by, 8, 5.5, "#c77dff");
    g.ellipse(c, bx + 7, by, 8, 5.5, "#ff8fab");
    g.ellipse(c, bx, by + 2, 2.6, 6, "#4a3566");
    g.ellipse(c, 116, 318, 10, 13, "#b07d4f");
    g.circle(c, 116, 302, 8.5, "#b07d4f");
    g.poly(c, [[110, 296], [112, 286], [116, 295]], "#b07d4f");
    g.poly(c, [[122, 296], [120, 286], [116, 295]], "#b07d4f");
    g.curve(c, 124, 328, 142, 314, 136, 292, "#9c6b3f", 8);
    g.circle(c, 113, 301, 1.8, "#263238");
    g.ellipse(c, 116, 316, 5.5, 7, "#e8cfa8");
  };

  /* ================================================================
     3 · CITY CAFÉ — 7 differences
     ================================================================ */
  DT.scenes.cafe = function (c, twin, t) {
    g.sky(c, [[0, "#8ec9eb"], [0.6, "#cdeffd"], [1, "#fef3c7"]], 320);
    g.cloud(c, 80, 40, 0.8, "rgba(255,255,255,.95)");
    g.cloud(c, 478, 34, 0.9, "rgba(255,255,255,.92)");
    g.bird(c, 300, 36, 0.8, "#4a6b8a");
    g.bird(c, 340, 52, 0.65, "#4a6b8a");

    /* left building with clock tower */
    g.rect(c, 18, 120, 132, 196, "#f2c094");
    g.rect(c, 18, 120, 132, 12, "#d99a63");
    g.rect(c, 58, 52, 52, 72, "#eab27e");
    g.poly(c, [[52, 54], [116, 54], [84, 22]], "#7c4a63");
    /* DIFF 1 — clock hands: 10:10 in the Original, 4:40 in the Twin */
    g.circle(c, 84, 90, 21, "#fff7ea");
    c.beginPath(); c.arc(84, 90, 21, 0, Math.PI * 2);
    c.strokeStyle = "#7c4a63"; c.lineWidth = 4; c.stroke();
    for (var h = 0; h < 12; h++) {
      var ha = h * Math.PI / 6;
      g.line(c, 84 + Math.cos(ha) * 16, 90 + Math.sin(ha) * 16,
        84 + Math.cos(ha) * 18.5, 90 + Math.sin(ha) * 18.5, "#7c4a63", 2);
    }
    if (twin) {
      g.line(c, 84, 90, 93, 99, "#37474f", 3.5);
      g.line(c, 84, 90, 73, 101, "#37474f", 2.5);
    } else {
      g.line(c, 84, 90, 75, 81, "#37474f", 3.5);
      g.line(c, 84, 90, 95, 80, "#37474f", 2.5);
    }
    g.circle(c, 84, 90, 3, "#ff5d73");
    for (var r = 0; r < 3; r++) {
      for (var col = 0; col < 3; col++) {
        var wx = 32 + col * 40, wy = 148 + r * 54;
        g.roundRect(c, wx, wy, 26, 36, 4, (r + col) % 2 ? "#bfe3f2" : "#8fc7e8");
        g.line(c, wx + 13, wy, wx + 13, wy + 36, "#ffffff", 2.5);
        g.rect(c, wx - 2, wy + 36, 30, 5, "#d99a63");
      }
    }

    /* right building */
    g.rect(c, 414, 96, 132, 220, "#cdb4e8");
    g.rect(c, 414, 96, 132, 12, "#a98bd4");
    g.poly(c, [[408, 98], [552, 98], [480, 66]], "#6c5ce7");
    for (var r2 = 0; r2 < 3; r2++) {
      for (var c2 = 0; c2 < 3; c2++) {
        var wx2 = 428 + c2 * 40, wy2 = 126 + r2 * 58;
        g.roundRect(c, wx2, wy2, 26, 38, 12, (r2 * 3 + c2) % 3 ? "#e6dcff" : "#b79ced");
        g.rect(c, wx2 - 2, wy2 + 38, 30, 5, "#a98bd4");
      }
    }
    g.roundRect(c, 458, 268, 44, 48, 6, "#5b4a8a");
    g.circle(c, 494, 293, 3.5, "#ffd166");

    /* café building (centre) */
    g.rect(c, 162, 84, 240, 232, "#fff1d6");
    g.rect(c, 162, 84, 240, 14, "#e8b06a");
    g.poly(c, [[156, 86], [408, 86], [382, 58], [182, 58]], "#b8543f");
    for (var tile = 0; tile < 9; tile++) {
      g.line(c, 186 + tile * 24, 62, 172 + tile * 27, 84, "rgba(0,0,0,.14)", 3);
    }
    /* upstairs windows */
    [196, 262, 328].forEach(function (wx3) {
      g.roundRect(c, wx3, 106, 36, 44, 5, "#bfe3f2");
      g.line(c, wx3 + 18, 106, wx3 + 18, 150, "#ffffff", 3);
      g.line(c, wx3, 128, wx3 + 36, 128, "#ffffff", 3);
      g.rect(c, wx3 - 3, 150, 42, 6, "#c98a4b");
    });
    /* DIFF 2 — flower box under the right window vanishes in the Twin */
    [214, 280].forEach(function (fx) {
      g.roundRect(c, fx - 22, 152, 44, 11, 4, "#8a5a3b");
      g.scatter(c, fx, 9, [fx - 19, 146, fx + 19, 154], ["#ff5d73", "#ffb703", "#ff8fab"], 2.6, 3.8);
      g.scatter(c, fx + 60, 7, [fx - 18, 150, fx + 18, 156], ["#3f9e4d", "#57b368"], 2.4, 3.4);
    });
    if (!twin) {
      g.roundRect(c, 324, 152, 44, 11, 4, "#8a5a3b");
      g.scatter(c, 346, 9, [327, 146, 365, 154], ["#ff5d73", "#ffb703", "#ff8fab"], 2.6, 3.8);
      g.scatter(c, 406, 7, [328, 150, 364, 156], ["#3f9e4d", "#57b368"], 2.4, 3.4);
    }

    /* sign — DIFF 3: CAFÉ LUNE becomes CAFÉ LUNA in the Twin */
    g.roundRect(c, 196, 166, 172, 34, 10, "#37474f");
    g.roundRect(c, 200, 170, 164, 26, 7, "#455a64");
    g.text(c, twin ? "CAFÉ LUNA" : "CAFÉ LUNE", 282, 184, 21, "#ffe9a8");
    g.circle(c, 212, 183, 3, "#ffb703");
    g.circle(c, 352, 183, 3, "#ffb703");

    /* awning — DIFF 4: red stripes turn teal in the Twin */
    for (var a = 0; a < 8; a++) {
      var ax = 176 + a * 26.5;
      g.poly(c, [[ax, 206], [ax + 26.5, 206], [ax + 31, 232], [ax - 4.5, 232]],
        a % 2 ? "#fff7ea" : (twin ? "#0ea5a4" : "#e63946"));
      c.beginPath();
      c.arc(ax + 13.25, 232, 13.25, 0, Math.PI);
      c.fillStyle = a % 2 ? "#fff7ea" : (twin ? "#0ea5a4" : "#e63946");
      c.fill();
    }
    /* café windows + door */
    g.roundRect(c, 182, 242, 74, 62, 6, "#cdeffd");
    g.roundRect(c, 308, 242, 74, 62, 6, "#cdeffd");
    g.line(c, 219, 242, 219, 304, "#ffffff", 4);
    g.line(c, 345, 242, 345, 304, "#ffffff", 4);
    g.poly(c, [[188, 300], [222, 246], [238, 246], [204, 300]], "rgba(255,255,255,.45)");
    g.poly(c, [[314, 300], [348, 246], [364, 246], [330, 300]], "rgba(255,255,255,.45)");
    /* silhouettes inside: hanging lamps + a customer */
    [205, 345].forEach(function (lx) {
      g.line(c, lx, 242, lx, 256, "#8a6a4a", 2);
      g.poly(c, [[lx - 9, 266], [lx + 9, 266], [lx + 4, 256], [lx - 4, 256]], "#ffb703");
      g.glow(c, lx, 270, 17, "rgba(255,205,110,.55)");
    });
    g.circle(c, 330, 284, 9, "#8a5a3b");
    g.ellipse(c, 330, 302, 13, 9, "#6c5ce7");
    g.roundRect(c, 264, 238, 40, 78, 7, "#0e7c7b");
    g.roundRect(c, 270, 246, 28, 34, 5, "#cdeffd");
    g.circle(c, 296, 284, 3.5, "#ffd166");
    g.text(c, "OPEN", 284, 263, 10, "#0e7c7b");

    /* string lights across the front */
    g.curve(c, 162, 214, 282, 238, 402, 214, "rgba(55,71,79,.55)", 2);
    for (var b = 0; b < 9; b++) {
      var bt = (b + 0.5) / 9;
      var bxp = 162 + bt * 240;
      var byp = 214 + Math.sin(bt * Math.PI) * 13;
      g.glow(c, bxp, byp + 5, 11, "rgba(255,214,120,.6)");
      g.circle(c, bxp, byp + 5, 3.6, ["#ffb703", "#ff8fab", "#38c6b8"][b % 3]);
    }

    /* sidewalk + street */
    g.rect(c, 0, 316, DT.W, 46, "#e8ddcb");
    for (var slab = 0; slab < 8; slab++) {
      g.line(c, slab * 72, 316, slab * 72 - 14, 362, "rgba(140,120,95,.4)", 2);
    }
    g.rect(c, 0, 362, DT.W, 58, "#5b6478");
    g.rect(c, 0, 362, DT.W, 6, "#ffd166");
    for (var dash = 0; dash < 7; dash++) {
      g.roundRect(c, 22 + dash * 80, 388, 42, 6, 3, "rgba(255,255,255,.85)");
    }

    /* café tables */
    [[216, 336], [344, 336]].forEach(function (p, idx) {
      g.shadow(c, p[0], p[1] + 24, 34, 0.15);
      g.ellipse(c, p[0], p[1], 30, 9, "#ffffff");
      g.rect(c, p[0] - 3, p[1], 6, 22, "#90a4ae");
      g.ellipse(c, p[0] - 40, p[1] + 8, 12, 5, "#b8543f");
      g.rect(c, p[0] - 42, p[1] + 8, 4, 16, "#8a4030");
      g.ellipse(c, p[0] + 40, p[1] + 8, 12, 5, "#b8543f");
      g.rect(c, p[0] + 38, p[1] + 8, 4, 16, "#8a4030");
      /* cup + croissant on the table */
      g.roundRect(c, p[0] - 14, p[1] - 11, 13, 10, 3, idx ? "#ff5d73" : "#0ea5a4");
      g.curve(c, p[0] - 1, p[1] - 9, p[0] + 5, p[1] - 6, p[0] - 1, p[1] - 3,
        idx ? "#ff5d73" : "#0ea5a4", 2.5);
      g.ellipse(c, p[0] + 13, p[1] - 5, 10, 5, "#e0a458");
      g.curve(c, p[0] + 6, p[1] - 8, p[0] + 13, p[1] - 3, p[0] + 20, p[1] - 8, "#c98a4b", 2);
    });
    /* menu board + plant pots */
    g.poly(c, [[402, 360], [428, 360], [424, 322], [406, 322]], "#37474f");
    g.text(c, "MENU", 415, 332, 10, "#ffe9a8");
    g.line(c, 406, 340, 424, 340, "rgba(255,255,255,.7)", 2);
    g.line(c, 407, 347, 423, 347, "rgba(255,255,255,.5)", 2);
    [[168, 352], [392, 352]].forEach(function (p) {
      g.poly(c, [[p[0] - 11, p[1]], [p[0] + 11, p[1]], [p[0] + 8, p[1] + 16], [p[0] - 8, p[1] + 16]], "#c96f4a");
      g.circle(c, p[0], p[1] - 8, 12, "#3f9e4d");
      g.circle(c, p[0] - 9, p[1] - 3, 8, "#57b368");
      g.circle(c, p[0] + 9, p[1] - 3, 8, "#35915c");
    });

    /* traffic light — DIFF 5: green in the Original, red in the Twin */
    g.line(c, 52, 362, 52, 252, "#455a64", 6);
    g.roundRect(c, 38, 196, 28, 62, 8, "#263238");
    g.circle(c, 52, 210, 8, twin ? "#ff3b30" : "#5a2d2d");
    g.circle(c, 52, 228, 8, "#6b5a2d");
    g.circle(c, 52, 246, 8, twin ? "#2d5a3d" : "#2ee66b");
    if (twin) g.glow(c, 52, 210, 20, "rgba(255,80,70,.55)");
    else g.glow(c, 52, 246, 20, "rgba(60,255,140,.5)");

    /* bicycle — DIFF 6: baguettes in the basket become flowers */
    g.shadow(c, 122, 382, 56, 0.16);
    c.strokeStyle = "#37474f"; c.lineWidth = 4;
    c.beginPath(); c.arc(88, 362, 21, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.arc(158, 362, 21, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = "#e63946"; c.lineWidth = 4.5; c.lineCap = "round";
    c.beginPath();
    c.moveTo(88, 362); c.lineTo(116, 332); c.lineTo(146, 334); c.lineTo(158, 362);
    c.moveTo(116, 332); c.lineTo(124, 362); c.lineTo(158, 362);
    c.moveTo(146, 334); c.lineTo(124, 362);
    c.stroke();
    g.line(c, 108, 330, 124, 330, "#5d4037", 6);
    g.curve(c, 146, 334, 152, 322, 162, 324, "#37474f", 4);
    g.poly(c, [[158, 330], [184, 330], [178, 350], [162, 350]], "#c98a4b");
    g.line(c, 160, 338, 182, 338, "#a9713f", 2.5);
    g.line(c, 162, 344, 180, 344, "#a9713f", 2.5);
    if (twin) {
      g.scatter(c, 700, 8, [160, 314, 184, 330], ["#ff5d73", "#ffb703", "#c77dff", "#ff8fab"], 4, 5.6);
      g.scatter(c, 760, 6, [162, 322, 182, 332], ["#3f9e4d", "#57b368"], 3.4, 4.6);
    } else {
      g.ellipse(c, 166, 318, 6, 15, "#e0a458");
      g.ellipse(c, 178, 320, 6, 14, "#eab676");
      g.line(c, 163, 308, 169, 314, "#c98a4b", 2);
      g.line(c, 175, 311, 181, 317, "#c98a4b", 2);
    }

    /* cat on the sidewalk — DIFF 7: gone in the Twin */
    if (!twin) {
      g.shadow(c, 472, 378, 30, 0.16);
      g.ellipse(c, 472, 362, 20, 15, "#f4a261");
      g.circle(c, 458, 344, 13, "#f4a261");
      g.poly(c, [[448, 336], [450, 324], [458, 333]], "#f4a261");
      g.poly(c, [[468, 336], [466, 324], [458, 333]], "#f4a261");
      g.poly(c, [[450, 334], [451, 328], [455, 333]], "#ffb4a2");
      g.poly(c, [[466, 334], [465, 328], [461, 333]], "#ffb4a2");
      g.curve(c, 490, 368, 512, 362, 508, 338, "#f4a261", 8);
      g.line(c, 452, 350, 464, 350, "rgba(160,90,40,.55)", 2.5);
      g.circle(c, 453, 343, 2.2, "#263238");
      g.circle(c, 463, 343, 2.2, "#263238");
      g.poly(c, [[456, 348], [460, 348], [458, 351]], "#e76f51");
      g.ellipse(c, 458, 376, 9, 5, "#f7b98a");
      g.ellipse(c, 482, 376, 9, 5, "#f7b98a");
      g.line(c, 466, 352, 478, 356, "rgba(160,90,40,.5)", 3);
      g.line(c, 468, 360, 480, 364, "rgba(160,90,40,.5)", 3);
    }
    /* pigeons */
    [[262, 376], [292, 382]].forEach(function (p, idx) {
      g.ellipse(c, p[0], p[1], 10, 7, idx ? "#90a4ae" : "#b0bec5");
      g.circle(c, p[0] + 9, p[1] - 6, 5, idx ? "#78909c" : "#90a4ae");
      g.poly(c, [[p[0] + 13, p[1] - 6], [p[0] + 19, p[1] - 4], [p[0] + 13, p[1] - 3]], "#ffb703");
      g.poly(c, [[p[0] - 9, p[1] - 2], [p[0] - 19, p[1] - 7], [p[0] - 17, p[1] + 2]], "#78909c");
      g.circle(c, p[0] + 10, p[1] - 7, 1.4, "#263238");
    });
    /* street lamp right */
    g.line(c, 528, 362, 528, 268, "#455a64", 5);
    g.curve(c, 528, 268, 528, 252, 510, 250, "#455a64", 5);
    g.circle(c, 506, 254, 8, "#ffe9a8");
    g.glow(c, 506, 254, 22, "rgba(255,225,150,.5)");
  };
})();
