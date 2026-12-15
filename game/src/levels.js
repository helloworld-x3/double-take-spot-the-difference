/* Double Take — level catalogue.
   Each difference is a circle in the shared 560x420 scene space plus a
   label that is revealed in the "found" list once spotted. The painters
   in scenes-a.js / scenes-b.js plant the visual change at the same spot. */
window.DT = window.DT || {};

DT.LEVELS = [
  {
    id: "seaside",
    name: "Seaside Sunset",
    tagline: "Golden hour over the harbour — but the Twin is blushing.",
    difficulty: "Easy",
    timeLimit: 120,
    hints: 3,
    differences: [
      { x: 448, y: 78,  r: 42, label: "The sun shrank and turned pink" },
      { x: 238, y: 62,  r: 30, label: "A bird flew away" },
      { x: 172, y: 260, r: 48, label: "The sails changed colour" },
      { x: 502, y: 208, r: 30, label: "The lighthouse lamp went dark" },
      { x: 118, y: 342, r: 52, label: "The beach umbrella turned blue" }
    ]
  },
  {
    id: "forest",
    name: "Forest Camp",
    tagline: "A quiet clearing, a warm fire… and something watching.",
    difficulty: "Easy+",
    timeLimit: 150,
    hints: 3,
    differences: [
      { x: 455, y: 146, r: 34, label: "The owl left its branch" },
      { x: 172, y: 332, r: 42, label: "The tent door turned plum" },
      { x: 330, y: 352, r: 40, label: "The campfire burned lower" },
      { x: 368, y: 300, r: 32, label: "The lantern went out" },
      { x: 66,  y: 317, r: 42, label: "The sign gained an S" },
      { x: 478, y: 374, r: 36, label: "The big mushroom vanished" }
    ]
  },
  {
    id: "cafe",
    name: "City Café",
    tagline: "Croissants, clock towers and one very suspicious cat.",
    difficulty: "Medium",
    timeLimit: 180,
    hints: 3,
    differences: [
      { x: 84,  y: 90,  r: 30, label: "The clock tells a different time" },
      { x: 346, y: 152, r: 32, label: "A flower box disappeared" },
      { x: 282, y: 183, r: 48, label: "CAFÉ LUNE became CAFÉ LUNA" },
      { x: 282, y: 220, r: 52, label: "The awning stripes turned teal" },
      { x: 52,  y: 227, r: 34, label: "The traffic light flipped" },
      { x: 171, y: 326, r: 32, label: "Baguettes became flowers" },
      { x: 472, y: 356, r: 40, label: "The café cat wandered off" }
    ]
  },
  {
    id: "farm",
    name: "Farm Morning",
    tagline: "Barns, hens and a cow with a secret.",
    difficulty: "Medium+",
    timeLimit: 210,
    hints: 3,
    differences: [
      { x: 386, y: 137, r: 36, label: "The windmill lost a blade" },
      { x: 262, y: 202, r: 32, label: "The silo band turned grey" },
      { x: 140, y: 284, r: 46, label: "The barn door lost its white X" },
      { x: 498, y: 222, r: 52, label: "The apples turned green" },
      { x: 322, y: 372, r: 32, label: "The tractor hub lost its yellow" },
      { x: 482, y: 346, r: 36, label: "The cow lost a spot" },
      { x: 292, y: 400, r: 34, label: "A hen went missing" },
      { x: 46,  y: 344, r: 36, label: "The sunflower face turned orange" }
    ]
  },
  {
    id: "snow",
    name: "Snowy Cabin",
    tagline: "Aurora skies and cocoa weather. Count the buttons.",
    difficulty: "Hard",
    timeLimit: 240,
    hints: 3,
    differences: [
      { x: 118, y: 58,  r: 30, label: "The brightest star faded" },
      { x: 476, y: 68,  r: 40, label: "The full moon became a crescent" },
      { x: 296, y: 128, r: 44, label: "The chimney stopped smoking" },
      { x: 172, y: 291, r: 36, label: "A cabin window went dark" },
      { x: 408, y: 300, r: 52, label: "The pine lost its baubles" },
      { x: 472, y: 320, r: 30, label: "The snowman's scarf changed colour" },
      { x: 478, y: 356, r: 28, label: "The snowman lost a button" },
      { x: 150, y: 382, r: 46, label: "The sled turned violet" },
      { x: 76,  y: 376, r: 38, label: "The rabbit hopped away" }
    ]
  },
  {
    id: "market",
    name: "Night Market",
    tagline: "Lanterns, noodles and a ferris wheel full of secrets.",
    difficulty: "Expert",
    timeLimit: 270,
    hints: 3,
    differences: [
      { x: 356, y: 50,  r: 28, label: "A bright star went out" },
      { x: 148, y: 86,  r: 34, label: "The top ferris cabin changed colour" },
      { x: 148, y: 172, r: 30, label: "The hub star became a heart" },
      { x: 280, y: 181, r: 34, label: "A string lantern is missing" },
      { x: 92,  y: 305, r: 48, label: "The skewer stall awning turned orange" },
      { x: 280, y: 276, r: 44, label: "NOODLES became NOODLEZ" },
      { x: 358, y: 240, r: 30, label: "The pennant flag changed colour" },
      { x: 484, y: 318, r: 30, label: "The cake lost its cherry" },
      { x: 506, y: 184, r: 36, label: "A balloon changed colour" },
      { x: 182, y: 392, r: 32, label: "The ground lantern went dark" }
    ]
  }
];

DT.totalDifferences = DT.LEVELS.reduce(function (sum, lvl) {
  return sum + lvl.differences.length;
}, 0);
