/* Double Take — scene painters, part B: Farm / Snowy Cabin / Night Market.
   Same contract as scenes-a.js: (ctx, twin, t), DIFF comments mark the
   planted changes whose coordinates live in levels.js. */
window.DT = window.DT || {};
DT.scenes = DT.scenes || {};

(function () {
  "use strict";
  var g = DT.draw;

  /* ================================================================
     4 · FARM MORNING — 8 differences
     ================================================================ */
  DT.scenes.farm = function (c, twin, t) {
    g.sky(c, [[0, "#7ec8f7"], [0.6, "#c8efff"], [1, "#fff7d6"]], 300);
    g.glow(c, 502, 60, 84, "rgba(255,240,170,.75)");
    g.circle(c, 502, 60, 28, "#ffe066");
    g.circle(c, 502, 60, 21, "#ffec99");
    g.cloud(c, 110, 52, 0.95, "rgba(255,255,255,.96)");
    g.cloud(c, 330, 40, 0.75, "rgba(255,255,255,.92)");
    g.bird(c, 238, 84, 0.85, "#4a6b8a");
    g.bird(c, 278, 66, 0.7, "#4a6b8a");

    /* rolling hills */
    g.ellipse(c, 90, 300, 240, 78, "#a8dd8f");
    g.ellipse(c, 480, 296, 260, 86, "#93d17e");
    g.ellipse(c, 290, 322, 300, 70, "#b7e69c");

    /* windmill — DIFF 1: one blade is missing in the Twin */
    g.poly(c, [[344, 300], [358, 196], [368, 196], [382, 300]], "#b08968");
    g.line(c, 350, 262, 376, 262, "#8a6a4a", 4);
    g.line(c, 348, 282, 378, 282, "#8a6a4a", 4);
    g.line(c, 350, 300, 374, 240, "#8a6a4a", 3);
    g.line(c, 376, 300, 352, 240, "#8a6a4a", 3);
    var hubX = 363, hubY = 188;
    for (var bl = 0; bl < 4; bl++) {
      if (twin && bl === 0) continue; /* the upward blade */
      var ang = -Math.PI / 2 + bl * Math.PI / 2 + 0.42;
      var tipX = hubX + Math.cos(ang) * 56, tipY = hubY + Math.sin(ang) * 56;
      var px = Math.cos(ang + Math.PI / 2) * 11, py = Math.sin(ang + Math.PI / 2) * 11;
      g.poly(c, [[hubX, hubY], [tipX + px, tipY + py], [tipX - px, tipY - py]], "#e8ddcb");
      g.line(c, hubX, hubY, tipX, tipY, "#8a6a4a", 3.5);
    }
    g.circle(c, hubX, hubY, 8, "#c96f4a");
    g.circle(c, hubX, hubY, 3.5, "#8a4030");

    /* silo — DIFF 2: the red band turns grey in the Twin */
    g.shadow(c, 262, 322, 34, 0.15);
    g.rect(c, 238, 158, 48, 162, "#cfd8dc");
    g.rect(c, 238, 158, 12, 162, "#b0bec5");
    c.beginPath(); c.arc(262, 158, 24, Math.PI, 0); c.closePath();
    c.fillStyle = "#90a4ae"; c.fill();
    g.rect(c, 238, 196, 48, 13, twin ? "#78909c" : "#e63946");
    g.line(c, 238, 238, 286, 238, "rgba(120,144,156,.6)", 3);
    g.line(c, 238, 278, 286, 278, "rgba(120,144,156,.6)", 3);
    g.roundRect(c, 254, 292, 16, 28, 6, "#78909c");

    /* barn — DIFF 3: the white X on the door disappears in the Twin */
    g.shadow(c, 140, 330, 104, 0.16);
    g.rect(c, 52, 196, 176, 128, "#c63d2e");
    for (var plank = 0; plank < 8; plank++) {
      g.line(c, 66 + plank * 22, 200, 66 + plank * 22, 320, "rgba(0,0,0,.12)", 3);
    }
    g.poly(c, [[40, 200], [240, 200], [196, 148], [84, 148]], "#8a4030");
    g.poly(c, [[84, 148], [196, 148], [140, 116]], "#a34a36");
    g.rect(c, 52, 196, 176, 10, "#ffffff");
    g.roundRect(c, 122, 158, 36, 34, 4, "#fff7ea");
    g.line(c, 140, 158, 140, 192, "#c63d2e", 4);
    g.line(c, 122, 175, 158, 175, "#c63d2e", 4);
    g.roundRect(c, 66, 222, 34, 34, 4, "#ffe9a8");
    g.line(c, 83, 222, 83, 256, "#8a4030", 3.5);
    g.line(c, 66, 239, 100, 239, "#8a4030", 3.5);
    g.roundRect(c, 182, 222, 34, 34, 4, "#ffe9a8");
    g.line(c, 199, 222, 199, 256, "#8a4030", 3.5);
    g.line(c, 182, 239, 216, 239, "#8a4030", 3.5);
    /* the big door */
    g.rect(c, 108, 244, 64, 80, "#a82e21");
    g.rect(c, 108, 244, 64, 8, "#ffffff");
    if (!twin) {
      g.line(c, 112, 248, 168, 320, "#ffffff", 7);
      g.line(c, 168, 248, 112, 320, "#ffffff", 7);
    }
    g.line(c, 140, 244, 140, 324, "rgba(0,0,0,.25)", 3);
    /* weather vane rooster */
    g.line(c, 140, 116, 140, 96, "#37474f", 3);
    g.ellipse(c, 140, 92, 11, 7, "#37474f");
    g.circle(c, 150, 86, 5, "#37474f");
    g.poly(c, [[154, 86], [161, 88], [154, 91]], "#37474f");
    g.poly(c, [[130, 90], [118, 80], [122, 94]], "#37474f");
    g.circle(c, 148, 80, 3.4, "#e63946");

    /* apple tree — DIFF 4: red apples turn green in the Twin */
    g.shadow(c, 498, 336, 52, 0.15);
    g.poly(c, [[490, 334], [496, 262], [504, 262], [510, 334]], "#7a5230");
    g.curve(c, 498, 282, 472, 262, 458, 244, "#7a5230", 8);
    g.curve(c, 502, 278, 526, 260, 536, 240, "#7a5230", 8);
    g.circle(c, 498, 222, 47, "#3f9e4d");
    g.circle(c, 458, 246, 30, "#35915c");
    g.circle(c, 538, 246, 30, "#57b368");
    g.circle(c, 482, 196, 16, "rgba(255,255,255,.18)");
    var appleSpots = [[472, 210], [500, 196], [526, 214], [484, 234], [514, 240],
      [458, 238], [540, 252], [496, 254], [524, 188]];
    appleSpots.forEach(function (p) {
      g.circle(c, p[0], p[1], 6.5, twin ? "#a8d93a" : "#e63946");
      g.circle(c, p[0] - 2, p[1] - 2, 2, "rgba(255,255,255,.65)");
      g.line(c, p[0], p[1] - 6, p[0] + 2, p[1] - 10, "#5d4630", 2);
    });

    /* field + crop rows */
    c.fillStyle = g.vGrad(c, 318, 420, [[0, "#8fd07a"], [1, "#5da85e"]]);
    c.fillRect(0, 340, DT.W, 80);
    for (var row = 0; row < 5; row++) {
      c.beginPath();
      c.moveTo(0, 356 + row * 15);
      c.quadraticCurveTo(280, 346 + row * 15, DT.W, 356 + row * 15);
      c.strokeStyle = "rgba(70,140,70,.45)";
      c.lineWidth = 5;
      c.stroke();
    }
    g.grass(c, 3000, 70, [4, 344, 556, 418], "#4c9455");

    /* fence across the middle */
    for (var fp = 0; fp < 12; fp++) {
      var fxp = 8 + fp * 49;
      if (fxp > 96 && fxp < 196) continue; /* gap at the barn door path */
      g.rect(c, fxp, 316, 7, 34, "#a9713f");
      g.poly(c, [[fxp - 1, 316], [fxp + 8, 316], [fxp + 3.5, 308]], "#a9713f");
    }
    g.rect(c, 0, 324, 104, 6, "#c08347");
    g.rect(c, 196, 324, 364, 6, "#c08347");
    g.rect(c, 0, 338, 104, 6, "#c08347");
    g.rect(c, 196, 338, 364, 6, "#c08347");
    /* dirt path from barn */
    g.poly(c, [[116, 324], [164, 324], [196, 420], [72, 420]], "#e3c493");
    g.scatter(c, 3200, 26, [86, 336, 186, 416], ["#d4ae76", "#cfa96f"], 2, 4.5);

    /* hay bales */
    [[246, 356], [418, 338]].forEach(function (p) {
      g.shadow(c, p[0], p[1] + 18, 30, 0.15);
      g.circle(c, p[0], p[1], 21, "#f2c94c");
      c.beginPath(); c.arc(p[0], p[1], 14, 0, Math.PI * 2);
      c.strokeStyle = "#d9a92e"; c.lineWidth = 3.5; c.stroke();
      c.beginPath(); c.arc(p[0], p[1], 7, 0, Math.PI * 2); c.stroke();
    });

    /* tractor — DIFF 5: the big rear wheel hub loses its yellow in the Twin */
    g.shadow(c, 322, 396, 72, 0.18);
    g.roundRect(c, 300, 316, 52, 40, 7, "#2e9e5b");
    g.roundRect(c, 306, 322, 40, 26, 5, "#bfe3f2");
    g.line(c, 326, 322, 326, 348, "#2e9e5b", 4);
    g.roundRect(c, 348, 340, 46, 22, 6, "#35b368");
    g.rect(c, 386, 318, 7, 26, "#455a64");
    g.ellipse(c, 389, 314, 6, 4, "#78909c");
    g.circle(c, 322, 372, 27, "#37474f");
    g.circle(c, 322, 372, 19, "#455a64");
    g.circle(c, 322, 372, 11, twin ? "#90a4ae" : "#ffd93d");
    g.circle(c, 322, 372, 4.5, "#37474f");
    g.circle(c, 384, 382, 16, "#37474f");
    g.circle(c, 384, 382, 8, "#ffd93d");
    g.circle(c, 384, 382, 3.5, "#37474f");
    g.roundRect(c, 292, 352, 20, 10, 4, "#2e9e5b");

    /* cow — DIFF 6: the big flank spot vanishes in the Twin */
    g.shadow(c, 466, 392, 56, 0.16);
    g.rect(c, 432, 356, 11, 34, "#f5f0e8");
    g.rect(c, 492, 356, 11, 34, "#f5f0e8");
    g.rect(c, 432, 382, 11, 8, "#5d4037");
    g.rect(c, 492, 382, 11, 8, "#5d4037");
    g.ellipse(c, 468, 338, 50, 30, "#ffffff");
    g.ellipse(c, 446, 322, 20, 14, "#5d4037");
    if (!twin) g.ellipse(c, 482, 346, 19, 15, "#5d4037");
    g.ellipse(c, 502, 322, 13, 10, "#5d4037");
    g.ellipse(c, 468, 366, 16, 10, "#f8bbd0");
    g.curve(c, 516, 326, 530, 352, 524, 376, "#e8ddd2", 6);
    g.ellipse(c, 524, 380, 6, 9, "#5d4037");
    g.ellipse(c, 420, 330, 19, 21, "#ffffff");
    g.ellipse(c, 420, 344, 14, 10, "#f8bbd0");
    g.circle(c, 414, 343, 2.6, "#c2185b");
    g.circle(c, 426, 343, 2.6, "#c2185b");
    g.circle(c, 412, 326, 3, "#263238");
    g.circle(c, 428, 326, 3, "#263238");
    g.ellipse(c, 400, 318, 10, 6, "#f8bbd0");
    g.ellipse(c, 440, 318, 10, 6, "#f8bbd0");
    g.curve(c, 406, 310, 400, 300, 394, 302, "#e8cfa8", 5);
    g.curve(c, 434, 310, 440, 300, 446, 302, "#e8cfa8", 5);
    g.line(c, 420, 350, 420, 360, "#c2185b", 4);
    g.circle(c, 420, 364, 6, "#ffd93d");

    /* chickens — DIFF 7: the middle hen is missing in the Twin */
    function chicken(x, y, s, body) {
      g.ellipse(c, x, y, 15 * s, 11 * s, body);
      g.circle(c, x + 13 * s, y - 9 * s, 7.5 * s, body);
      g.circle(c, x + 10 * s, y - 16 * s, 3.4 * s, "#e63946");
      g.circle(c, x + 15 * s, y - 16 * s, 3.4 * s, "#e63946");
      g.poly(c, [[x + 19 * s, y - 9 * s], [x + 27 * s, y - 6 * s], [x + 19 * s, y - 4 * s]], "#ffb703");
      g.circle(c, x + 14 * s, y - 10 * s, 1.7 * s, "#263238");
      g.poly(c, [[x - 13 * s, y - 4 * s], [x - 24 * s, y - 14 * s], [x - 10 * s, y + 3 * s]], body);
      g.line(c, x - 4 * s, y + 10 * s, x - 4 * s, y + 17 * s, "#f4842c", 2.5);
      g.line(c, x + 5 * s, y + 10 * s, x + 5 * s, y + 17 * s, "#f4842c", 2.5);
      g.ellipse(c, x - 2 * s, y - 1 * s, 8 * s, 6 * s, "rgba(0,0,0,.08)");
    }
    chicken(238, 396, 0.95, "#ffffff");
    if (!twin) chicken(292, 404, 1.05, "#f7dcc4");
    chicken(180, 408, 0.8, "#ffffff");
    /* eggs in the grass */
    g.ellipse(c, 262, 412, 6, 7.5, "#fff7ea");
    g.ellipse(c, 276, 414, 6, 7.5, "#ffeeda");

    /* sunflowers — DIFF 8: the tall one's face turns orange in the Twin */
    function sunflower(x, baseY, h, face) {
      g.curve(c, x, baseY, x + 4, baseY - h / 2, x, baseY - h, "#3f8e4d", 5);
      g.ellipse(c, x - 13, baseY - h * 0.45, 13, 6, "#57b368");
      g.ellipse(c, x + 13, baseY - h * 0.62, 13, 6, "#3f9e4d");
      var cy = baseY - h;
      for (var p = 0; p < 12; p++) {
        var pa = p / 12 * Math.PI * 2;
        g.ellipse(c, x + Math.cos(pa) * 17, cy + Math.sin(pa) * 17, 9, 5.5, "#ffd93d");
      }
      g.circle(c, x, cy, 14, face);
      g.scatter(c, x, 12, [x - 9, cy - 9, x + 9, cy + 9],
        ["rgba(0,0,0,.35)"], 1.4, 2.2);
    }
    sunflower(46, 418, 74, twin ? "#f4842c" : "#7a4a21");
    sunflower(96, 420, 52, "#7a4a21");
    sunflower(528, 420, 58, "#7a4a21");

    /* scarecrow + piglet */
    g.line(c, 206, 352, 206, 300, "#8a6a4a", 5);
    g.line(c, 178, 316, 234, 310, "#8a6a4a", 5);
    g.circle(c, 206, 292, 12, "#f2c94c");
    g.ellipse(c, 206, 282, 20, 6, "#d9a92e");
    g.roundRect(c, 192, 272, 28, 13, 5, "#d9a92e");
    g.circle(c, 201, 291, 2, "#5d4037");
    g.circle(c, 211, 291, 2, "#5d4037");
    g.curve(c, 200, 297, 206, 301, 212, 297, "#5d4037", 2);
    g.poly(c, [[188, 306], [224, 306], [230, 344], [182, 344]], "#6c5ce7");
    g.scatter(c, 3400, 8, [184, 308, 228, 342], ["#8f83f0"], 2.5, 4);
    g.ellipse(c, 130, 398, 34, 10, "#a9744f");
    g.ellipse(c, 130, 392, 21, 14, "#f8bbd0");
    g.circle(c, 150, 388, 11, "#f8bbd0");
    g.ellipse(c, 158, 390, 6, 5, "#f48fb1");
    g.circle(c, 156, 389, 1.6, "#c2185b");
    g.circle(c, 160, 389, 1.6, "#c2185b");
    g.circle(c, 148, 384, 2, "#263238");
    g.poly(c, [[142, 379], [146, 371], [150, 379]], "#f48fb1");
    g.curve(c, 110, 388, 100, 382, 104, 376, "#f48fb1", 3.5);
  };

  /* ================================================================
     5 · SNOWY CABIN — 9 differences
     ================================================================ */
  DT.scenes.snow = function (c, twin, t) {
    g.sky(c, [[0, "#141b3d"], [0.55, "#2b3a6e"], [1, "#5a6fb0"]], 320);
    /* aurora ribbons */
    for (var rib = 0; rib < 3; rib++) {
      c.beginPath();
      c.moveTo(-10, 66 + rib * 26);
      for (var ax = 0; ax <= DT.W; ax += 40) {
        c.quadraticCurveTo(ax + 20, 34 + rib * 26 + Math.sin(ax / 90 + rib) * 16,
          ax + 40, 62 + rib * 26 + Math.cos(ax / 110 + rib) * 12);
      }
      c.lineTo(DT.W + 10, 96 + rib * 26);
      c.lineTo(-10, 104 + rib * 26);
      c.closePath();
      c.fillStyle = ["rgba(64,224,170,.16)", "rgba(120,200,255,.13)", "rgba(199,125,255,.12)"][rib];
      c.fill();
    }
    /* stars — DIFF 1: the bright star top-left is gone in the Twin */
    for (var s = 0; s < 90; s++) {
      var sx = g.range(4000 + s * 3, 4, 556);
      var sy = g.range(4001 + s * 3, 6, 210);
      var sr = g.range(4002 + s * 3, 0.8, 2.1);
      var tw = 0.55 + 0.45 * Math.sin(t * 2 + s * 1.7);
      g.circle(c, sx, sy, sr, "rgba(255,255,255," + (0.5 + tw * 0.5) + ")");
    }
    if (!twin) {
      g.glow(c, 118, 58, 26, "rgba(255,244,190,.65)");
      g.star(c, 118, 58, 11, "#fff3b0");
    }
    g.star(c, 330, 44, 6, "rgba(255,255,255,.9)");
    g.star(c, 210, 108, 5, "rgba(255,255,255,.8)");

    /* moon — DIFF 2: full moon becomes a crescent in the Twin */
    g.glow(c, 476, 68, 76, "rgba(220,232,255,.45)");
    g.circle(c, 476, 68, 30, "#f4f6ff");
    g.circle(c, 464, 58, 6, "#d9e0f2");
    g.circle(c, 486, 80, 8, "#d9e0f2");
    g.circle(c, 492, 54, 4.5, "#d9e0f2");
    if (twin) g.circle(c, 492, 58, 26, "#232f5c");

    /* snowy mountains */
    g.poly(c, [[0, 300], [120, 178], [240, 300]], "#46548c");
    g.poly(c, [[88, 214], [120, 178], [152, 214], [134, 202], [120, 216], [104, 202]], "#eef3ff");
    g.poly(c, [[330, 300], [452, 196], [560, 300]], "#3d4a80");
    g.poly(c, [[422, 228], [452, 196], [482, 228], [466, 218], [452, 230], [438, 218]], "#eef3ff");

    /* snowfield */
    c.fillStyle = g.vGrad(c, 288, 420, [[0, "#dfe9fb"], [1, "#ffffff"]]);
    c.fillRect(0, 300, DT.W, 120);
    g.ellipse(c, 120, 306, 210, 34, "#eef4ff");
    g.ellipse(c, 470, 312, 220, 38, "#e6efff");
    g.scatter(c, 4300, 70, [4, 318, 556, 416], ["#ffffff", "#cfe0fb"], 1.2, 2.6);
    /* falling snow */
    for (var fl = 0; fl < 46; fl++) {
      var fx = (g.range(4400 + fl * 2, 0, 560) + t * 9) % 560;
      var fy = (g.range(4401 + fl * 2, 0, 420) + t * 26) % 420;
      g.circle(c, fx, fy, g.range(4450 + fl, 1.2, 2.8), "rgba(255,255,255,.85)");
    }

    /* background pines */
    g.pineTree(c, 36, 356, 190, "#4a3525", "#1f4d3a", true);
    g.pineTree(c, 524, 366, 210, "#4a3525", "#1f4d3a", true);
    g.pineTree(c, 86, 340, 130, "#4a3525", "#27604a", true);
    g.pineTree(c, 472, 338, 120, "#4a3525", "#27604a", true);

    /* cabin */
    g.shadow(c, 226, 372, 118, 0.16);
    g.rect(c, 138, 252, 176, 112, "#8a5a3b");
    for (var log = 0; log < 6; log++) {
      g.line(c, 138, 270 + log * 17, 314, 270 + log * 17, "rgba(0,0,0,.18)", 3.5);
    }
    g.poly(c, [[124, 256], [328, 256], [226, 186]], "#6b4a2f");
    g.poly(c, [[124, 256], [328, 256], [310, 238], [142, 238]], "#ffffff");
    g.poly(c, [[196, 210], [256, 210], [226, 186]], "#ffffff");
    /* icicles */
    for (var ic = 0; ic < 9; ic++) {
      var ix = 140 + ic * 22;
      g.poly(c, [[ix, 254], [ix + 7, 254], [ix + 3.5, 254 + 13 + g.hash(ic) * 9]],
        "rgba(205,232,255,.9)");
    }
    /* chimney + smoke — DIFF 3: no smoke rings in the Twin */
    g.rect(c, 272, 176, 24, 44, "#9c6b5a");
    g.rect(c, 268, 170, 32, 10, "#ffffff");
    if (!twin) {
      g.circle(c, 286, 152, 10, "rgba(240,244,255,.85)");
      g.circle(c, 296, 132, 13, "rgba(240,244,255,.7)");
      g.circle(c, 310, 110, 16, "rgba(240,244,255,.55)");
      g.circle(c, 328, 86, 19, "rgba(240,244,255,.4)");
    }
    /* door + wreath */
    g.roundRect(c, 208, 288, 40, 76, 8, "#5d3d24");
    g.circle(c, 240, 328, 3.5, "#ffd166");
    c.beginPath(); c.arc(228, 308, 11, 0, Math.PI * 2);
    c.strokeStyle = "#2e7d4f"; c.lineWidth = 6; c.stroke();
    g.scatter(c, 4600, 7, [218, 298, 238, 318], ["#e63946", "#ffd93d"], 2.2, 3);
    /* windows — DIFF 4: the left window goes dark in the Twin */
    if (!twin) g.glow(c, 172, 290, 40, "rgba(255,214,120,.55)");
    g.roundRect(c, 152, 272, 40, 38, 5, twin ? "#33415e" : "#ffd98e");
    g.line(c, 172, 272, 172, 310, "#6b4a2f", 4);
    g.line(c, 152, 291, 192, 291, "#6b4a2f", 4);
    g.glow(c, 282, 290, 40, "rgba(255,214,120,.55)");
    g.roundRect(c, 262, 272, 40, 38, 5, "#ffd98e");
    g.line(c, 282, 272, 282, 310, "#6b4a2f", 4);
    g.line(c, 262, 291, 302, 291, "#6b4a2f", 4);
    /* tiny tree silhouette in the right window */
    g.pineTree(c, 282, 308, 30, "#5d4630", "#2e7d4f");
    g.star(c, 282, 280, 4.5, "#ffb703");
    /* string lights along the roof edge */
    g.curve(c, 130, 252, 226, 272, 322, 252, "rgba(255,255,255,.5)", 2);
    for (var li = 0; li < 11; li++) {
      var lt = (li + 0.5) / 11;
      var lx = 130 + lt * 192;
      var ly = 252 + Math.sin(lt * Math.PI) * 11;
      g.glow(c, lx, ly + 4, 10, "rgba(255,220,140,.55)");
      g.circle(c, lx, ly + 4, 3.4,
        ["#ff5d73", "#ffb703", "#38c6b8", "#c77dff"][li % 4]);
    }
    /* wood pile */
    [[322, 352], [340, 352], [331, 338]].forEach(function (p) {
      g.circle(c, p[0], p[1], 10, "#a9713f");
      g.circle(c, p[0], p[1], 6.5, "#e8cfa8");
      g.circle(c, p[0], p[1], 3, "#c9a876");
    });

    /* decorated pine — DIFF 5: baubles vanish in the Twin */
    g.pineTree(c, 408, 372, 150, "#4a3525", "#1f5c40", true);
    if (!twin) {
      var baubles = [[408, 258], [392, 284], [424, 288], [398, 314], [420, 320], [408, 342]];
      baubles.forEach(function (p, idx) {
        g.circle(c, p[0], p[1], 5.5, ["#e63946", "#ffb703", "#38c6b8"][idx % 3]);
        g.circle(c, p[0] - 1.8, p[1] - 1.8, 1.7, "rgba(255,255,255,.8)");
      });
      g.star(c, 408, 236, 8, "#ffd93d");
    }

    /* snowman — DIFF 6: scarf colour · DIFF 7: button count */
    g.shadow(c, 478, 398, 44, 0.15);
    g.circle(c, 478, 372, 30, "#ffffff");
    g.circle(c, 478, 330, 22, "#ffffff");
    g.circle(c, 478, 300, 16, "#ffffff");
    g.circle(c, 472, 296, 2.6, "#263238");
    g.circle(c, 484, 296, 2.6, "#263238");
    g.poly(c, [[478, 300], [500, 304], [478, 307]], "#f4842c");
    g.curve(c, 470, 308, 478, 313, 486, 308, "#e91e63", 2.5);
    g.circle(c, 466, 304, 4, "rgba(255,150,170,.7)");
    g.circle(c, 490, 304, 4, "rgba(255,150,170,.7)");
    /* hat */
    g.rect(c, 458, 284, 40, 6, "#37474f");
    g.roundRect(c, 466, 262, 24, 24, 4, "#455a64");
    g.rect(c, 466, 278, 24, 7, "#e63946");
    /* scarf */
    g.roundRect(c, 460, 312, 36, 11, 5, twin ? "#0ea5a4" : "#e63946");
    g.roundRect(c, 486, 318, 12, 30, 5, twin ? "#0b8584" : "#c62f3d");
    g.line(c, 488, 344, 496, 344, "#ffffff", 2.5);
    /* buttons */
    g.circle(c, 478, 338, 3.6, "#263238");
    g.circle(c, 478, 352, 3.6, "#263238");
    if (!twin) g.circle(c, 478, 366, 3.6, "#263238");
    /* stick arms */
    g.line(c, 458, 332, 428, 312, "#6b4a2f", 4.5);
    g.line(c, 436, 318, 428, 304, "#6b4a2f", 3.5);
    g.line(c, 498, 332, 526, 316, "#6b4a2f", 4.5);
    g.line(c, 518, 321, 528, 308, "#6b4a2f", 3.5);

    /* sled — DIFF 8: red sled turns violet in the Twin */
    g.shadow(c, 150, 402, 52, 0.14);
    g.curve(c, 104, 398, 150, 406, 196, 398, "#8a6a4a", 5);
    g.curve(c, 196, 398, 206, 392, 204, 382, "#8a6a4a", 5);
    g.line(c, 118, 396, 118, 384, "#8a6a4a", 4);
    g.line(c, 182, 396, 182, 384, "#8a6a4a", 4);
    for (var sl = 0; sl < 4; sl++) {
      g.roundRect(c, 106, 374 + sl * 4, 92, 3.6, 1.8, twin ? "#6c5ce7" : "#e63946");
    }
    g.roundRect(c, 128, 356, 34, 20, 4, "#ffb703");
    g.rect(c, 141, 356, 7, 20, "#e63946");
    g.rect(c, 128, 363, 34, 6, "#e63946");
    g.curve(c, 204, 386, 224, 380, 232, 368, "#c62828", 3);

    /* rabbit — DIFF 9: hopping away in the Twin */
    if (!twin) {
      g.shadow(c, 72, 398, 26, 0.13);
      g.ellipse(c, 72, 384, 19, 13, "#ffffff");
      g.circle(c, 88, 374, 10.5, "#ffffff");
      g.ellipse(c, 84, 352, 4.5, 13, "#ffffff");
      g.ellipse(c, 84, 353, 2.2, 9, "#ffc2d4");
      g.ellipse(c, 94, 354, 4.5, 12, "#f2f6ff");
      g.ellipse(c, 94, 355, 2.2, 8, "#ffc2d4");
      g.circle(c, 91, 372, 2.2, "#263238");
      g.circle(c, 97, 377, 2.4, "#ff8fab");
      g.circle(c, 54, 380, 7, "#ffffff");
      g.ellipse(c, 78, 396, 11, 5, "#eef3ff");
    }
    /* footprints + path lanterns + frozen pond */
    for (var fp2 = 0; fp2 < 6; fp2++) {
      g.ellipse(c, 238 + fp2 * 17 + (fp2 % 2) * 7, 382 + fp2 * 5, 6, 3.4, "#c9d9f4");
    }
    [[352, 392], [316, 404]].forEach(function (p) {
      g.glow(c, p[0], p[1] - 8, 24, "rgba(255,215,130,.6)");
      g.roundRect(c, p[0] - 7, p[1] - 16, 14, 17, 4, "#37474f");
      g.roundRect(c, p[0] - 4, p[1] - 13, 8, 11, 3, "#ffe082");
    });
    g.ellipse(c, 452, 412, 92, 13, "#bcd7f7");
    g.curve(c, 398, 410, 430, 404, 462, 411, "rgba(255,255,255,.8)", 2.5);
    g.curve(c, 446, 414, 478, 408, 508, 413, "rgba(255,255,255,.7)", 2.5);
  };

  /* ================================================================
     6 · NIGHT MARKET — 10 differences
     ================================================================ */
  DT.scenes.market = function (c, twin, t) {
    g.sky(c, [[0, "#191233"], [0.55, "#33235e"], [1, "#5b3a7a"]], 330);
    for (var s = 0; s < 80; s++) {
      g.circle(c, g.range(5000 + s * 3, 4, 556), g.range(5001 + s * 3, 5, 220),
        g.range(5002 + s * 3, 0.8, 2), "rgba(255,255,255,.8)");
    }
    /* DIFF 1 — the bright star above the stalls is gone in the Twin */
    if (!twin) {
      g.glow(c, 356, 50, 24, "rgba(255,244,190,.6)");
      g.star(c, 356, 50, 10, "#fff3b0");
    }
    /* crescent moon + distant rooftops */
    g.glow(c, 512, 52, 52, "rgba(220,232,255,.4)");
    g.circle(c, 512, 52, 22, "#f4f6ff");
    g.circle(c, 524, 44, 19, "#241847");
    g.poly(c, [[0, 300], [0, 238], [60, 238], [60, 258], [130, 258], [130, 300]], "#2a1c4e");
    g.poly(c, [[420, 300], [420, 232], [492, 232], [492, 254], [560, 254], [560, 300]], "#2a1c4e");
    g.scatter(c, 5200, 22, [8, 244, 122, 294], ["#ffd98e", "#ffe9a8"], 2.4, 3.6);
    g.scatter(c, 5300, 22, [428, 238, 552, 294], ["#ffd98e", "#ffe9a8"], 2.4, 3.6);
    /* firework bursts */
    [[268, 74, "#ff8fab"], [452, 118, "#7bf1d3"]].forEach(function (fw) {
      for (var ray = 0; ray < 12; ray++) {
        var ra = ray / 12 * Math.PI * 2;
        var rr = 26 + (ray % 2) * 9;
        g.line(c, fw[0] + Math.cos(ra) * 8, fw[1] + Math.sin(ra) * 8,
          fw[0] + Math.cos(ra) * rr, fw[1] + Math.sin(ra) * rr, fw[2], 2.4);
        g.circle(c, fw[0] + Math.cos(ra) * (rr + 4), fw[1] + Math.sin(ra) * (rr + 4), 2.2, fw[2]);
      }
      g.circle(c, fw[0], fw[1], 3, "#ffffff");
    });

    /* ferris wheel */
    var wx = 148, wy = 172, wr = 104;
    g.line(c, wx - 44, 330, wx, wy, "#8f83f0", 7);
    g.line(c, wx + 44, 330, wx, wy, "#8f83f0", 7);
    c.beginPath(); c.arc(wx, wy, wr, 0, Math.PI * 2);
    c.strokeStyle = "#c9bfff"; c.lineWidth = 5; c.stroke();
    c.beginPath(); c.arc(wx, wy, wr - 22, 0, Math.PI * 2);
    c.strokeStyle = "rgba(201,191,255,.55)"; c.lineWidth = 3; c.stroke();
    var cabinCols = ["#ff5d73", "#ffb703", "#38c6b8", "#c77dff",
      "#ff8a5c", "#4cc9f0", "#ff8fab", "#a8d93a"];
    for (var cab = 0; cab < 8; cab++) {
      var ca = -Math.PI / 2 + cab * Math.PI / 4;
      var cxp = wx + Math.cos(ca) * wr, cyp = wy + Math.sin(ca) * wr;
      g.line(c, wx, wy, cxp, cyp, "rgba(201,191,255,.7)", 3);
      /* DIFF 2 — the top cabin changes colour in the Twin */
      var col = (cab === 0 && twin) ? "#0ea5a4" : cabinCols[cab];
      g.line(c, cxp, cyp, cxp, cyp + 8, "#c9bfff", 3);
      g.roundRect(c, cxp - 14, cyp + 8, 28, 22, 7, col);
      g.roundRect(c, cxp - 9, cyp + 12, 18, 10, 4, "#fff3d6");
      g.poly(c, [[cxp - 16, cyp + 9], [cxp + 16, cyp + 9], [cxp, cyp - 2]], col);
    }
    /* rim bulbs */
    for (var bulb = 0; bulb < 24; bulb++) {
      var ba = bulb / 24 * Math.PI * 2 + t * 0.25;
      var bx2 = wx + Math.cos(ba) * wr, by2 = wy + Math.sin(ba) * wr;
      g.circle(c, bx2, by2, 3.2, ["#ffd93d", "#ff8fab", "#7bf1d3"][bulb % 3]);
    }
    /* DIFF 3 — hub star becomes a heart in the Twin */
    g.circle(c, wx, wy, 17, "#3a2a6e");
    if (twin) g.heart(c, wx, wy, 10, "#ff5d73");
    else g.star(c, wx, wy, 11, "#ffd93d");

    /* string lanterns across the market — DIFF 4: one lantern missing */
    g.curve(c, -6, 128, 280, 196, 566, 118, "rgba(255,233,168,.5)", 2.5);
    var lanternCols = ["#ff5d73", "#ffb703", "#ff8a5c", "#e63946", "#ffb703", "#ff5d73", "#ff8a5c"];
    for (var ln = 0; ln < 7; ln++) {
      if (twin && ln === 3) continue;
      var lt2 = (ln + 0.5) / 7;
      var lx2 = -6 + lt2 * 572;
      var ly2 = 128 + Math.sin(lt2 * Math.PI) * 34 - lt2 * 10;
      g.line(c, lx2, ly2, lx2, ly2 + 9, "rgba(255,233,168,.7)", 2);
      g.glow(c, lx2, ly2 + 24, 30, "rgba(255,190,90,.5)");
      g.ellipse(c, lx2, ly2 + 24, 14, 16, lanternCols[ln]);
      g.ellipse(c, lx2, ly2 + 24, 7, 16, "rgba(255,255,255,.22)");
      g.rect(c, lx2 - 6, ly2 + 7, 12, 4, "#8a4030");
      g.line(c, lx2, ly2 + 40, lx2, ly2 + 50, "#ffd93d", 3);
    }

    /* ground */
    c.fillStyle = g.vGrad(c, 322, 420, [[0, "#4a3268"], [1, "#2e1f4a"]]);
    c.fillRect(0, 322, DT.W, 98);
    g.ellipse(c, 280, 404, 290, 30, "rgba(255,200,130,.13)");
    g.scatter(c, 5500, 50, [6, 336, 554, 416], ["rgba(255,220,170,.35)"], 1.4, 2.8);

    /* ---- stalls ---- */
    function stall(x, awningA, sign, signCol) {
      g.shadow(c, x + 66, 404, 74, 0.25);
      g.rect(c, x + 6, 318, 120, 82, "#5d4037");
      g.rect(c, x + 6, 318, 120, 10, "#7a5230");
      g.rect(c, x, 356, 132, 14, "#8a5a3b");
      g.rect(c, x + 4, 370, 124, 30, "#6b4a2f");
      for (var stripe = 0; stripe < 6; stripe++) {
        var sx2 = x - 4 + stripe * 23.4;
        g.poly(c, [[sx2, 318], [sx2 + 23.4, 318], [sx2 + 19, 292], [sx2 + 4.4, 292]],
          stripe % 2 ? "#fff7ea" : awningA);
        c.beginPath();
        c.arc(sx2 + 11.7, 318, 11.7, 0, Math.PI);
        c.fillStyle = stripe % 2 ? "#fff7ea" : awningA;
        c.fill();
      }
      g.roundRect(c, x + 22, 262, 88, 27, 8, "#2e1f4a");
      g.text(c, sign, x + 66, 276, 16, signCol);
      g.line(c, x + 14, 318, x + 14, 400, "#4a3226", 6);
      g.line(c, x + 118, 318, x + 118, 400, "#4a3226", 6);
    }
    /* DIFF 5 — left stall awning: violet stripes turn orange */
    stall(26, twin ? "#f4842c" : "#7b2d8b", "SKEWERS", "#ffb703");
    /* DIFF 6 — centre sign: NOODLES becomes NOODLEZ */
    stall(214, "#e63946", twin ? "NOODLEZ" : "NOODLES", "#7bf1d3");
    stall(402, "#0e7c7b", "SWEETS", "#ff8fab");

    /* left stall goods: skewers on a grill + steam */
    g.rect(c, 44, 338, 84, 18, "#37474f");
    for (var sk = 0; sk < 5; sk++) {
      var skx = 56 + sk * 17;
      g.line(c, skx, 356, skx + 4, 322, "#d7b98a", 3);
      g.circle(c, skx + 3, 330, 6, "#c96f4a");
      g.circle(c, skx + 4, 340, 6, "#e08a5a");
      g.circle(c, skx + 2, 322, 4.5, "#57b368");
    }
    g.glow(c, 86, 348, 34, "rgba(255,150,70,.45)");
    c.strokeStyle = "rgba(255,255,255,.65)"; c.lineWidth = 3; c.lineCap = "round";
    for (var stm = 0; stm < 3; stm++) {
      c.beginPath();
      var stx = 62 + stm * 24;
      c.moveTo(stx, 316);
      c.bezierCurveTo(stx - 6, 304, stx + 6, 296, stx, 284 + Math.sin(t * 2 + stm) * 3);
      c.stroke();
    }
    /* centre stall: big noodle pot + bowls */
    g.ellipse(c, 268, 344, 30, 12, "#90a4ae");
    g.roundRect(c, 240, 344, 56, 22, 6, "#78909c");
    g.ellipse(c, 268, 344, 25, 9, "#f7c98b");
    g.curve(c, 252, 342, 268, 334, 284, 342, "#e8a94e", 3.5);
    g.line(c, 282, 340, 300, 318, "#8a5a3b", 3.5);
    g.line(c, 288, 342, 306, 322, "#8a5a3b", 3.5);
    g.curve(c, 300, 318, 296, 332, 290, 340, "#f7c98b", 3);
    [[316, 352], [232, 354]].forEach(function (p) {
      c.beginPath(); c.arc(p[0], p[1], 13, 0, Math.PI); c.closePath();
      c.fillStyle = "#ffffff"; c.fill();
      g.ellipse(c, p[0], p[1], 13, 4, "#f7c98b");
      g.circle(c, p[0] - 4, p[1] - 1, 3, "#57b368");
      g.circle(c, p[0] + 5, p[1] - 1, 3, "#e63946");
    });
    /* DIFF 7 — pennant flag on the centre stall changes colour */
    g.line(c, 346, 262, 346, 232, "#d7b98a", 3.5);
    g.poly(c, [[346, 232], [372, 239], [346, 247]], twin ? "#38c6b8" : "#ff5d73");

    /* right stall goods: jars + cake — DIFF 8: the cherry is gone */
    [424, 446, 522].forEach(function (jx, idx) {
      g.roundRect(c, jx, 330, 18, 26, 5, ["#ff8fab", "#ffb703", "#7bf1d3"][idx]);
      g.rect(c, jx - 1, 325, 20, 7, "#8a5a3b");
      g.scatter(c, jx, 6, [jx + 3, 334, jx + 15, 352], ["rgba(255,255,255,.75)"], 2, 3);
    });
    g.ellipse(c, 484, 358, 26, 6, "#e8ddcb");
    g.roundRect(c, 462, 338, 44, 20, 5, "#fff1f6");
    g.roundRect(c, 462, 338, 44, 8, 4, "#ff8fab");
    g.roundRect(c, 470, 322, 28, 17, 5, "#fff1f6");
    g.roundRect(c, 470, 322, 28, 7, 3, "#ffb703");
    if (!twin) {
      g.circle(c, 484, 316, 6.5, "#e63946");
      g.curve(c, 484, 310, 490, 304, 494, 306, "#2e7d4f", 2.5);
      g.circle(c, 481.5, 313.5, 2, "rgba(255,255,255,.8)");
    }
    /* lollipops in a stand */
    [[414, "#ff5d73"], [428, "#38c6b8"]].forEach(function (lp) {
      g.line(c, lp[0], 356, lp[0], 332, "#ffffff", 3.5);
      g.circle(c, lp[0], 324, 9, lp[1]);
      c.beginPath(); c.arc(lp[0], 324, 5, 0.4, 4.4);
      c.strokeStyle = "#ffffff"; c.lineWidth = 2.5; c.stroke();
    });

    /* balloon bunch — DIFF 9: the violet balloon turns green */
    g.line(c, 512, 330, 492, 236, "rgba(255,255,255,.65)", 2);
    g.line(c, 512, 330, 522, 224, "rgba(255,255,255,.65)", 2);
    g.line(c, 512, 330, 506, 206, "rgba(255,255,255,.65)", 2);
    g.ellipse(c, 490, 216, 17, 21, "#ff5d73");
    g.ellipse(c, 524, 204, 17, 21, "#ffb703");
    g.ellipse(c, 506, 184, 18, 22, twin ? "#57b368" : "#9b5de5");
    g.ellipse(c, 500, 176, 5.5, 8, "rgba(255,255,255,.55)");
    g.ellipse(c, 484, 208, 5, 7.5, "rgba(255,255,255,.55)");
    g.ellipse(c, 518, 196, 5, 7.5, "rgba(255,255,255,.55)");

    /* ground lantern — DIFF 10: lit in the Original, dark in the Twin */
    if (!twin) g.glow(c, 182, 392, 36, "rgba(255,205,110,.6)");
    g.ellipse(c, 182, 392, 15, 17, twin ? "#6b5a7a" : "#ffb703");
    g.ellipse(c, 182, 392, 7.5, 17, twin ? "#7d6b8f" : "#ffd166");
    g.rect(c, 175, 373, 14, 5, "#8a4030");
    g.rect(c, 175, 406, 14, 5, "#8a4030");
    g.text(c, "福", 182, 393, 15, twin ? "#4a3d5c" : "#c62f3d");

    /* crates, stools, crowd silhouettes */
    g.roundRect(c, 150, 376, 34, 28, 4, "#8a5a3b");
    g.line(c, 150, 390, 184, 390, "#6b4a2f", 3.5);
    g.scatter(c, 5700, 7, [156, 368, 180, 380], ["#e63946", "#f4842c"], 5, 6.5);
    [[96, 398], [282, 400], [452, 398]].forEach(function (p) {
      g.ellipse(c, p[0], p[1], 15, 5.5, "#c96f4a");
      g.line(c, p[0] - 9, p[1] + 3, p[0] - 11, p[1] + 15, "#8a4030", 4);
      g.line(c, p[0] + 9, p[1] + 3, p[0] + 11, p[1] + 15, "#8a4030", 4);
    });
    [[36, 412], [128, 416], [356, 414], [532, 412]].forEach(function (p, idx) {
      g.circle(c, p[0], p[1] - 16, 11, "#241847");
      g.ellipse(c, p[0], p[1] + 8, 17, 13, "#241847");
      if (idx === 1) g.ellipse(c, p[0], p[1] - 26, 15, 5, "#241847");
      if (idx === 2) g.circle(c, p[0] + 9, p[1] - 26, 6, "#241847");
    });
  };
})();
