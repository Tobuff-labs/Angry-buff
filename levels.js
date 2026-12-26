const ASSETS = {
  bearHalfRobot: '1000723519-removebg.webp',
  bearParachute: '1000723521-removebg.webp',
  bearRobot: '1000723690-removebg.webp',
  bearTrombo: '1000723688-removebg.webp',
  buffAstro: '1000723783-removebg.webp',
  buffClassic: '1000723784-removebg.webp',
  buffRocket: '1000723785-removebg.webp',
  buffBiker: '1000723786-removebg.webp',
  buffToraja: '1000725659-removebg.webp',
  slingshot: '1000723790-removebg.webp',
  wood: '1000723791-removebg.webp',
  stone: '1000723792-removebg.webp',
  ice: '1000723793-removebg.webp',
  iron: '1000723794-removebg.webp',
  bgDay: 'download (70).jpeg',
  bgSunset: 'download (67).jpeg',
  bgCliff: 'download (69).webp',
  bgNight: 'download (72).webp',
  bgMenhir: 'download (73).webp'
};

const LEVELS = [
  {
    id: 1, level: 1, stage: 1,
    name: "LVL 1-1: TONGKONAN GATE",
    bg: 'bgDay',
    ammo: ['buffClassic', 'buffClassic', 'buffAstro'],
    blocks: [
      { type: 'wood', x: 760, y: 460, w: 22, h: 110 },
      { type: 'wood', x: 880, y: 460, w: 22, h: 110 },
      { type: 'wood', x: 820, y: 395, w: 160, h: 22 }
    ],
    enemies: [
      { type: 'bearHalfRobot', x: 820, y: 485, hp: 1.5, r: 24 }
    ]
  },
  {
    id: 2, level: 1, stage: 2,
    name: "LVL 1-2: RICE TERRACE",
    bg: 'bgDay',
    ammo: ['buffClassic', 'buffAstro', 'buffClassic'],
    blocks: [
      { type: 'wood', x: 750, y: 460, w: 22, h: 110 },
      { type: 'wood', x: 890, y: 460, w: 22, h: 110 },
      { type: 'wood', x: 820, y: 395, w: 170, h: 22 },
      { type: 'ice', x: 780, y: 340, w: 20, h: 85 },
      { type: 'ice', x: 860, y: 340, w: 20, h: 85 },
      { type: 'wood', x: 820, y: 288, w: 130, h: 20 }
    ],
    enemies: [
      { type: 'bearHalfRobot', x: 820, y: 485, hp: 1.5, r: 24 },
      { type: 'bearHalfRobot', x: 820, y: 360, hp: 1.5, r: 24 }
    ]
  },
  {
    id: 3, level: 1, stage: 3,
    name: "LVL 1-3: TWIN GRANARIES",
    bg: 'bgDay',
    ammo: ['buffAstro', 'buffRocket', 'buffClassic'],
    blocks: [
      { type: 'wood', x: 680, y: 460, w: 22, h: 110 },
      { type: 'wood', x: 770, y: 460, w: 22, h: 110 },
      { type: 'ice', x: 725, y: 395, w: 130, h: 20 },
      { type: 'wood', x: 870, y: 460, w: 22, h: 110 },
      { type: 'wood', x: 960, y: 460, w: 22, h: 110 },
      { type: 'wood', x: 915, y: 395, w: 130, h: 20 }
    ],
    enemies: [
      { type: 'bearHalfRobot', x: 725, y: 485, hp: 1.6, r: 24 },
      { type: 'bearHalfRobot', x: 915, y: 485, hp: 1.6, r: 24 },
      { type: 'bearHalfRobot', x: 820, y: 485, hp: 1.6, r: 24 }
    ]
  },
  {
    id: 4, level: 1, stage: 4,
    name: "LVL 1-4: BAMBOO WATCH",
    bg: 'bgDay',
    ammo: ['buffRocket', 'buffAstro', 'buffClassic'],
    blocks: [
      { type: 'stone', x: 710, y: 455, w: 24, h: 120 },
      { type: 'stone', x: 810, y: 455, w: 24, h: 120 },
      { type: 'wood', x: 760, y: 385, w: 140, h: 22 },
      { type: 'ice', x: 900, y: 460, w: 22, h: 110 },
      { type: 'ice', x: 980, y: 460, w: 22, h: 110 },
      { type: 'wood', x: 940, y: 395, w: 120, h: 20 },
      { type: 'iron', x: 820, y: 215, w: 120, h: 18, static: true }
    ],
    enemies: [
      { type: 'bearRobot', x: 760, y: 480, hp: 2.5, r: 26 },
      { type: 'bearHalfRobot', x: 940, y: 485, hp: 1.6, r: 24 },
      { type: 'bearParachute', x: 820, y: 180, hp: 1.5, r: 24 }
    ]
  },
  {
    id: 5, level: 1, stage: 5,
    name: "LVL 1-5: GUARDIAN OF GATE",
    bg: 'bgDay',
    ammo: ['buffBiker', 'buffRocket', 'buffToraja', 'buffClassic'],
    blocks: [
      { type: 'stone', x: 720, y: 450, w: 26, h: 130 },
      { type: 'wood', x: 820, y: 450, w: 22, h: 130 },
      { type: 'stone', x: 920, y: 450, w: 26, h: 130 },
      { type: 'stone', x: 820, y: 375, w: 240, h: 24 },
      { type: 'ice', x: 765, y: 320, w: 20, h: 80 },
      { type: 'ice', x: 875, y: 320, w: 20, h: 80 },
      { type: 'wood', x: 820, y: 270, w: 150, h: 22 }
    ],
    enemies: [
      { type: 'bearRobot', x: 770, y: 480, hp: 2.8, r: 26 },
      { type: 'bearRobot', x: 870, y: 480, hp: 2.8, r: 26 },
      { type: 'bearHalfRobot', x: 820, y: 335, hp: 1.8, r: 24 }
    ]
  },
  {
    id: 6, level: 2, stage: 1,
    name: "LVL 2-1: BURAKE SLOPE",
    bg: 'bgSunset',
    ammo: ['buffBiker', 'buffAstro', 'buffRocket'],
    blocks: [
      { type: 'iron', x: 675, y: 455, w: 26, h: 120, static: true },
      { type: 'stone', x: 785, y: 455, w: 26, h: 120 },
      { type: 'iron', x: 730, y: 385, w: 150, h: 22 },
      { type: 'stone', x: 700, y: 330, w: 22, h: 80 },
      { type: 'stone', x: 760, y: 330, w: 22, h: 80 },
      { type: 'wood', x: 730, y: 280, w: 110, h: 20 },
      { type: 'iron', x: 900, y: 460, w: 26, h: 110, static: true },
      { type: 'stone', x: 985, y: 460, w: 24, h: 110 },
      { type: 'iron', x: 942, y: 395, w: 125, h: 22 }
    ],
    enemies: [
      { type: 'bearRobot', x: 730, y: 480, hp: 3.4, r: 26 },
      { type: 'bearRobot', x: 730, y: 345, hp: 3.0, r: 26 },
      { type: 'bearRobot', x: 942, y: 480, hp: 3.4, r: 26 }
    ]
  },
  {
    id: 7, level: 2, stage: 2,
    name: "LVL 2-2: SKY PARATROOPERS",
    bg: 'bgSunset',
    ammo: ['buffAstro', 'buffRocket', 'buffToraja'],
    blocks: [
      { type: 'iron', x: 700, y: 230, w: 120, h: 18, static: true },
      { type: 'stone', x: 655, y: 185, w: 22, h: 70 },
      { type: 'iron', x: 910, y: 175, w: 120, h: 18, static: true },
      { type: 'stone', x: 865, y: 130, w: 22, h: 70 },
      { type: 'iron', x: 760, y: 450, w: 26, h: 130, static: true },
      { type: 'stone', x: 890, y: 450, w: 26, h: 130 },
      { type: 'iron', x: 825, y: 375, w: 170, h: 22 }
    ],
    enemies: [
      { type: 'bearParachute', x: 710, y: 195, hp: 2.2, r: 24 },
      { type: 'bearParachute', x: 920, y: 140, hp: 2.2, r: 24 },
      { type: 'bearTrombo', x: 825, y: 470, hp: 5.5, r: 34 }
    ]
  },
  {
    id: 8, level: 2, stage: 3,
    name: "LVL 2-3: SUNSET BASTION",
    bg: 'bgSunset',
    ammo: ['buffToraja', 'buffBiker', 'buffRocket', 'buffAstro'],
    blocks: [
      { type: 'iron', x: 665, y: 450, w: 26, h: 130, static: true },
      { type: 'stone', x: 790, y: 450, w: 26, h: 130 },
      { type: 'iron', x: 930, y: 450, w: 26, h: 130, static: true },
      { type: 'iron', x: 798, y: 375, w: 300, h: 22 },
      { type: 'stone', x: 730, y: 315, w: 24, h: 90 },
      { type: 'stone', x: 870, y: 315, w: 24, h: 90 },
      { type: 'iron', x: 800, y: 260, w: 180, h: 22 }
    ],
    enemies: [
      { type: 'bearRobot', x: 730, y: 480, hp: 3.6, r: 26 },
      { type: 'bearTrombo', x: 860, y: 470, hp: 5.8, r: 34 },
      { type: 'bearRobot', x: 800, y: 330, hp: 3.5, r: 26 }
    ]
  },
  {
    id: 9, level: 2, stage: 4,
    name: "LVL 2-4: IRON BRIDGE",
    bg: 'bgSunset',
    ammo: ['buffRocket', 'buffToraja', 'buffBiker', 'buffAstro'],
    blocks: [
      { type: 'iron', x: 685, y: 450, w: 26, h: 130, static: true },
      { type: 'iron', x: 815, y: 450, w: 26, h: 130 },
      { type: 'iron', x: 945, y: 450, w: 26, h: 130, static: true },
      { type: 'iron', x: 815, y: 375, w: 290, h: 22 },
      { type: 'stone', x: 745, y: 310, w: 24, h: 100 },
      { type: 'stone', x: 885, y: 310, w: 24, h: 100 },
      { type: 'iron', x: 815, y: 250, w: 185, h: 22 }
    ],
    enemies: [
      { type: 'bearRobot', x: 750, y: 480, hp: 3.8, r: 26 },
      { type: 'bearRobot', x: 880, y: 480, hp: 3.8, r: 26 },
      { type: 'bearTrombo', x: 815, y: 330, hp: 5.8, r: 34 }
    ]
  },
  {
    id: 10, level: 2, stage: 5,
    name: "LVL 2-5: TROMBO OUTPOST",
    bg: 'bgSunset',
    ammo: ['buffToraja', 'buffRocket', 'buffBiker', 'buffAstro'],
    blocks: [
      { type: 'iron', x: 675, y: 450, w: 28, h: 130, static: true },
      { type: 'iron', x: 805, y: 450, w: 26, h: 130 },
      { type: 'iron', x: 945, y: 450, w: 28, h: 130, static: true },
      { type: 'iron', x: 810, y: 375, w: 300, h: 22 },
      { type: 'stone', x: 745, y: 315, w: 24, h: 90 },
      { type: 'stone', x: 885, y: 315, w: 24, h: 90 },
      { type: 'iron', x: 815, y: 260, w: 180, h: 22 },
      { type: 'iron', x: 700, y: 185, w: 120, h: 18, static: true }
    ],
    enemies: [
      { type: 'bearTrombo', x: 740, y: 470, hp: 6.2, r: 34 },
      { type: 'bearTrombo', x: 875, y: 470, hp: 6.2, r: 34 },
      { type: 'bearRobot', x: 815, y: 330, hp: 3.8, r: 26 },
      { type: 'bearParachute', x: 700, y: 150, hp: 2.5, r: 24 }
    ]
  },  {
    id: 11, level: 3, stage: 1,
    name: "LVL 3-1: LEMO CLIFFSIDE",
    bg: 'bgCliff',
    ammo: ['buffBiker', 'buffToraja', 'buffRocket', 'buffAstro'],
    blocks: [
      { type: 'iron', x: 655, y: 450, w: 28, h: 130, static: true },
      { type: 'iron', x: 775, y: 450, w: 26, h: 130 },
      { type: 'iron', x: 895, y: 450, w: 26, h: 130 },
      { type: 'iron', x: 990, y: 450, w: 28, h: 130, static: true },
      { type: 'iron', x: 822, y: 375, w: 365, h: 22 },
      { type: 'iron', x: 725, y: 310, w: 26, h: 100 },
      { type: 'iron', x: 915, y: 310, w: 26, h: 100 },
      { type: 'iron', x: 820, y: 250, w: 230, h: 22 }
    ],
    enemies: [
      { type: 'bearRobot', x: 715, y: 480, hp: 4.5, r: 26 },
      { type: 'bearTrombo', x: 835, y: 470, hp: 7.2, r: 34 },
      { type: 'bearRobot', x: 942, y: 480, hp: 4.5, r: 26 },
      { type: 'bearRobot', x: 820, y: 330, hp: 4.2, r: 26 }
    ]
  },
  {
    id: 12, level: 3, stage: 2,
    name: "LVL 3-2: TAU-TAU BALCONY",
    bg: 'bgCliff',
    ammo: ['buffAstro', 'buffToraja', 'buffRocket', 'buffBiker'],
    blocks: [
      { type: 'iron', x: 685, y: 240, w: 130, h: 18, static: true },
      { type: 'iron', x: 895, y: 175, w: 130, h: 18, static: true },
      { type: 'iron', x: 640, y: 195, w: 24, h: 70 },
      { type: 'iron', x: 850, y: 130, w: 24, h: 70 },
      { type: 'iron', x: 730, y: 450, w: 28, h: 130, static: true },
      { type: 'iron', x: 910, y: 450, w: 28, h: 130, static: true },
      { type: 'iron', x: 820, y: 375, w: 210, h: 22 }
    ],
    enemies: [
      { type: 'bearParachute', x: 705, y: 205, hp: 2.8, r: 24 },
      { type: 'bearParachute', x: 915, y: 140, hp: 2.8, r: 24 },
      { type: 'bearTrombo', x: 820, y: 470, hp: 7.5, r: 34 }
    ]
  },
  {
    id: 13, level: 3, stage: 3,
    name: "LVL 3-3: LIMESTONE MAZE",
    bg: 'bgCliff',
    ammo: ['buffToraja', 'buffBiker', 'buffRocket', 'buffAstro'],
    blocks: [
      { type: 'iron', x: 645, y: 450, w: 28, h: 130, static: true },
      { type: 'iron', x: 760, y: 450, w: 26, h: 130 },
      { type: 'iron', x: 875, y: 450, w: 26, h: 130 },
      { type: 'iron', x: 985, y: 450, w: 28, h: 130, static: true },
      { type: 'iron', x: 815, y: 375, w: 370, h: 22 },
      { type: 'iron', x: 715, y: 310, w: 26, h: 100, static: true },
      { type: 'iron', x: 915, y: 310, w: 26, h: 100 },
      { type: 'iron', x: 815, y: 250, w: 240, h: 22 }
    ],
    enemies: [
      { type: 'bearTrombo', x: 702, y: 470, hp: 7.5, r: 34 },
      { type: 'bearTrombo', x: 818, y: 470, hp: 7.5, r: 34 },
      { type: 'bearRobot', x: 930, y: 480, hp: 4.8, r: 26 },
      { type: 'bearRobot', x: 815, y: 330, hp: 4.6, r: 26 }
    ]
  },
  {
    id: 14, level: 3, stage: 4,
    name: "LVL 3-4: MISTY ABYSS",
    bg: 'bgCliff',
    ammo: ['buffRocket', 'buffToraja', 'buffBiker', 'buffAstro'],
    blocks: [
      { type: 'iron', x: 695, y: 450, w: 28, h: 130, static: true },
      { type: 'iron', x: 830, y: 450, w: 26, h: 130 },
      { type: 'iron', x: 965, y: 450, w: 28, h: 130, static: true },
      { type: 'iron', x: 830, y: 375, w: 300, h: 22 },
      { type: 'iron', x: 745, y: 315, w: 26, h: 90, static: true },
      { type: 'iron', x: 915, y: 315, w: 26, h: 90 },
      { type: 'iron', x: 830, y: 260, w: 210, h: 24 },
      { type: 'stone', x: 785, y: 205, w: 24, h: 80 },
      { type: 'stone', x: 875, y: 205, w: 24, h: 80 },
      { type: 'iron', x: 830, y: 155, w: 130, h: 20 }
    ],
    enemies: [
      { type: 'bearTrombo', x: 762, y: 470, hp: 7.8, r: 34 },
      { type: 'bearTrombo', x: 898, y: 470, hp: 7.8, r: 34 },
      { type: 'bearRobot', x: 830, y: 330, hp: 4.8, r: 26 },
      { type: 'bearParachute', x: 830, y: 220, hp: 3.0, r: 24 }
    ]
  },
  {
    id: 15, level: 3, stage: 5,
    name: "LVL 3-5: CLIFF OVERLORD",
    bg: 'bgCliff',
    ammo: ['buffToraja', 'buffRocket', 'buffBiker', 'buffAstro'],
    blocks: [
      { type: 'iron', x: 655, y: 450, w: 28, h: 130, static: true },
      { type: 'iron', x: 795, y: 450, w: 26, h: 130 },
      { type: 'iron', x: 945, y: 450, w: 28, h: 130, static: true },
      { type: 'iron', x: 800, y: 375, w: 320, h: 22 },
      { type: 'iron', x: 715, y: 310, w: 26, h: 100, static: true },
      { type: 'iron', x: 810, y: 310, w: 26, h: 100 },
      { type: 'iron', x: 905, y: 310, w: 26, h: 100 },
      { type: 'iron', x: 810, y: 250, w: 230, h: 22 },
      { type: 'iron', x: 690, y: 165, w: 120, h: 18, static: true }
    ],
    enemies: [
      { type: 'bearTrombo', x: 725, y: 470, hp: 8.0, r: 34 },
      { type: 'bearTrombo', x: 870, y: 470, hp: 8.0, r: 34 },
      { type: 'bearRobot', x: 762, y: 330, hp: 5.0, r: 26 },
      { type: 'bearRobot', x: 858, y: 330, hp: 5.0, r: 26 },
      { type: 'bearParachute', x: 690, y: 130, hp: 3.2, r: 24 }
    ]
  },
  {
    id: 16, level: 4, stage: 1,
    name: "LVL 4-1: TORCH AMBUSH",
    bg: 'bgNight',
    ammo: ['buffToraja', 'buffBiker', 'buffRocket', 'buffAstro'],
    blocks: [
      { type: 'iron', x: 635, y: 450, w: 30, h: 130, static: true },
      { type: 'iron', x: 670, y: 450, w: 28, h: 130 },
      { type: 'iron', x: 780, y: 450, w: 28, h: 130 },
      { type: 'iron', x: 890, y: 450, w: 28, h: 130 },
      { type: 'iron', x: 995, y: 450, w: 30, h: 130, static: true },
      { type: 'iron', x: 815, y: 375, w: 390, h: 24 },
      { type: 'iron', x: 715, y: 310, w: 28, h: 100, static: true },
      { type: 'iron', x: 915, y: 310, w: 28, h: 100 },
      { type: 'iron', x: 815, y: 250, w: 240, h: 22 }
    ],
    enemies: [
      { type: 'bearTrombo', x: 725, y: 470, hp: 9.0, r: 34 },
      { type: 'bearTrombo', x: 835, y: 470, hp: 9.0, r: 34 },
      { type: 'bearRobot', x: 942, y: 480, hp: 5.5, r: 26 },
      { type: 'bearRobot', x: 775, y: 330, hp: 5.5, r: 26 },
      { type: 'bearRobot', x: 865, y: 330, hp: 5.5, r: 26 }
    ]
  },
  {
    id: 17, level: 4, stage: 2,
    name: "LVL 4-2: SHADOW BUNKER",
    bg: 'bgNight',
    ammo: ['buffRocket', 'buffToraja', 'buffBiker', 'buffAstro'],
    blocks: [
      { type: 'iron', x: 665, y: 450, w: 30, h: 130, static: true },
      { type: 'iron', x: 815, y: 450, w: 28, h: 130 },
      { type: 'iron', x: 965, y: 450, w: 30, h: 130, static: true },
      { type: 'iron', x: 815, y: 375, w: 330, h: 24 },
      { type: 'iron', x: 720, y: 310, w: 28, h: 100, static: true },
      { type: 'iron', x: 910, y: 310, w: 28, h: 100 },
      { type: 'iron', x: 815, y: 250, w: 225, h: 22 },
      { type: 'iron', x: 665, y: 185, w: 120, h: 18, static: true },
      { type: 'iron', x: 620, y: 140, w: 26, h: 70 },
      { type: 'iron', x: 960, y: 165, w: 120, h: 18, static: true },
      { type: 'iron', x: 915, y: 120, w: 26, h: 70 }
    ],
    enemies: [
      { type: 'bearTrombo', x: 740, y: 470, hp: 9.2, r: 34 },
      { type: 'bearTrombo', x: 890, y: 470, hp: 9.2, r: 34 },
      { type: 'bearRobot', x: 815, y: 330, hp: 5.8, r: 26 },
      { type: 'bearParachute', x: 685, y: 150, hp: 3.8, r: 24 },
      { type: 'bearParachute', x: 975, y: 130, hp: 3.8, r: 24 }
    ]
  },
  {
    id: 18, level: 4, stage: 3,
    name: "LVL 4-3: DOUBLE STEEL WALL",
    bg: 'bgNight',
    ammo: ['buffBiker', 'buffToraja', 'buffRocket', 'buffAstro'],
    blocks: [
      { type: 'iron', x: 625, y: 450, w: 30, h: 130 },
      { type: 'iron', x: 660, y: 450, w: 30, h: 130, static: true },
      { type: 'iron', x: 790, y: 450, w: 28, h: 130 },
      { type: 'iron', x: 920, y: 450, w: 30, h: 130, static: true },
      { type: 'iron', x: 955, y: 450, w: 30, h: 130 },
      { type: 'iron', x: 790, y: 375, w: 360, h: 24 },
      { type: 'iron', x: 720, y: 310, w: 28, h: 100, static: true },
      { type: 'iron', x: 860, y: 310, w: 28, h: 100 },
      { type: 'iron', x: 790, y: 250, w: 185, h: 22 }
    ],
    enemies: [
      { type: 'bearTrombo', x: 725, y: 470, hp: 9.5, r: 34 },
      { type: 'bearTrombo', x: 855, y: 470, hp: 9.5, r: 34 },
      { type: 'bearRobot', x: 790, y: 330, hp: 6.2, r: 26 },
      { type: 'bearRobot', x: 790, y: 215, hp: 5.5, r: 26 }
    ]
  },
  {
    id: 19, level: 4, stage: 4,
    name: "LVL 4-4: BLOOD MOON TOWER",
    bg: 'bgNight',
    ammo: ['buffToraja', 'buffRocket', 'buffAstro', 'buffBiker'],
    blocks: [
      { type: 'iron', x: 685, y: 450, w: 30, h: 130, static: true },
      { type: 'iron', x: 835, y: 450, w: 28, h: 130 },
      { type: 'iron', x: 985, y: 450, w: 30, h: 130, static: true },
      { type: 'iron', x: 835, y: 375, w: 330, h: 24 },
      { type: 'iron', x: 720, y: 310, w: 28, h: 100, static: true },
      { type: 'iron', x: 835, y: 310, w: 28, h: 100 },
      { type: 'iron', x: 950, y: 310, w: 28, h: 100, static: true },
      { type: 'iron', x: 835, y: 250, w: 265, h: 22 },
      { type: 'iron', x: 770, y: 195, w: 28, h: 80 },
      { type: 'iron', x: 900, y: 195, w: 28, h: 80 },
      { type: 'iron', x: 835, y: 145, w: 170, h: 20 }
    ],
    enemies: [
      { type: 'bearTrombo', x: 760, y: 470, hp: 9.8, r: 34 },
      { type: 'bearTrombo', x: 910, y: 470, hp: 9.8, r: 34 },
      { type: 'bearRobot', x: 778, y: 330, hp: 6.2, r: 26 },
      { type: 'bearRobot', x: 892, y: 330, hp: 6.2, r: 26 },
      { type: 'bearTrombo', x: 835, y: 210, hp: 7.5, r: 32 }
    ]
  },
    {
    id: 20, level: 4, stage: 5,
    name: "LVL 4-5: NIGHTMARE TONGKONAN",
    bg: 'bgNight',
    ammo: ['buffToraja', 'buffBiker', 'buffRocket', 'buffAstro'],
    blocks: [
      { type: 'iron', x: 635, y: 450, w: 30, h: 130, static: true },
      { type: 'iron', x: 760, y: 450, w: 28, h: 130 },
      { type: 'iron', x: 885, y: 450, w: 28, h: 130 },
      { type: 'iron', x: 1000, y: 450, w: 30, h: 130, static: true },
      { type: 'iron', x: 818, y: 375, w: 395, h: 24 },
      { type: 'iron', x: 700, y: 310, w: 28, h: 100, static: true },
      { type: 'iron', x: 818, y: 310, w: 28, h: 100 },
      { type: 'iron', x: 936, y: 310, w: 28, h: 100, static: true },
      { type: 'iron', x: 818, y: 250, w: 270, h: 22 },
      { type: 'iron', x: 685, y: 155, w: 120, h: 18, static: true },
      { type: 'iron', x: 640, y: 110, w: 26, h: 70 }
    ],
    enemies: [
      { type: 'bearTrombo', x: 698, y: 470, hp: 10.2, r: 34 },
      { type: 'bearTrombo', x: 822, y: 470, hp: 10.2, r: 34 },
      { type: 'bearTrombo', x: 942, y: 470, hp: 10.2, r: 34 },
      { type: 'bearRobot', x: 760, y: 330, hp: 6.5, r: 26 },
      { type: 'bearRobot', x: 876, y: 330, hp: 6.5, r: 26 },
      { type: 'bearParachute', x: 700, y: 120, hp: 4.2, r: 24 }
    ]
  },
  {
    id: 21, level: 5, stage: 1,
    name: "LVL 5-1: MENHIR PERIMETER",
    bg: 'bgMenhir',
    ammo: ['buffToraja', 'buffRocket', 'buffBiker', 'buffAstro'],
    blocks: [
      { type: 'iron', x: 625, y: 450, w: 32, h: 130, static: true },
      { type: 'iron', x: 750, y: 450, w: 30, h: 130 },
      { type: 'iron', x: 875, y: 450, w: 30, h: 130 },
      { type: 'iron', x: 1000, y: 450, w: 32, h: 130, static: true },
      { type: 'iron', x: 812, y: 375, w: 405, h: 24 },
      { type: 'iron', x: 690, y: 310, w: 28, h: 100, static: true },
      { type: 'iron', x: 812, y: 310, w: 28, h: 100 },
      { type: 'iron', x: 935, y: 310, w: 28, h: 100, static: true },
      { type: 'iron', x: 812, y: 250, w: 280, h: 22 }
    ],
    enemies: [
      { type: 'bearTrombo', x: 688, y: 470, hp: 11.0, r: 34 },
      { type: 'bearTrombo', x: 812, y: 470, hp: 11.0, r: 34 },
      { type: 'bearTrombo', x: 938, y: 470, hp: 11.0, r: 34 },
      { type: 'bearRobot', x: 750, y: 330, hp: 7.0, r: 26 },
      { type: 'bearRobot', x: 874, y: 330, hp: 7.0, r: 26 }
    ]
  },
  {
    id: 22, level: 5, stage: 2,
    name: "LVL 5-2: THUNDER MONOLITH",
    bg: 'bgMenhir',
    ammo: ['buffToraja', 'buffAstro', 'buffRocket', 'buffBiker'],
    blocks: [
      { type: 'iron', x: 655, y: 450, w: 32, h: 130, static: true },
      { type: 'iron', x: 810, y: 450, w: 30, h: 130 },
      { type: 'iron', x: 965, y: 450, w: 32, h: 130, static: true },
      { type: 'iron', x: 810, y: 375, w: 340, h: 24 },
      { type: 'iron', x: 715, y: 310, w: 28, h: 100, static: true },
      { type: 'iron', x: 905, y: 310, w: 28, h: 100, static: true },
      { type: 'iron', x: 810, y: 250, w: 225, h: 22 },
      { type: 'iron', x: 655, y: 175, w: 120, h: 18, static: true },
      { type: 'iron', x: 610, y: 130, w: 28, h: 70 },
      { type: 'iron', x: 965, y: 155, w: 120, h: 18, static: true },
      { type: 'iron', x: 920, y: 110, w: 28, h: 70 }
    ],
    enemies: [
      { type: 'bearTrombo', x: 732, y: 470, hp: 11.5, r: 34 },
      { type: 'bearTrombo', x: 888, y: 470, hp: 11.5, r: 34 },
      { type: 'bearTrombo', x: 810, y: 325, hp: 8.5, r: 32 },
      { type: 'bearParachute', x: 680, y: 140, hp: 4.5, r: 24 },
      { type: 'bearParachute', x: 980, y: 120, hp: 4.5, r: 24 }
    ]
  },
  {
    id: 23, level: 5, stage: 3,
    name: "LVL 5-3: FORTRESS OF SIMBUANG",
    bg: 'bgMenhir',
    ammo: ['buffBiker', 'buffToraja', 'buffRocket', 'buffAstro'],
    blocks: [
      { type: 'iron', x: 615, y: 450, w: 30, h: 130 },
      { type: 'iron', x: 650, y: 450, w: 32, h: 130, static: true },
      { type: 'iron', x: 780, y: 450, w: 30, h: 130 },
      { type: 'iron', x: 905, y: 450, w: 30, h: 130 },
      { type: 'iron', x: 1005, y: 450, w: 32, h: 130, static: true },
      { type: 'iron', x: 810, y: 375, w: 420, h: 24 },
      { type: 'iron', x: 705, y: 310, w: 28, h: 100, static: true },
      { type: 'iron', x: 810, y: 310, w: 28, h: 100 },
      { type: 'iron', x: 915, y: 310, w: 28, h: 100, static: true },
      { type: 'iron', x: 810, y: 250, w: 245, h: 22 }
    ],
    enemies: [
      { type: 'bearTrombo', x: 715, y: 470, hp: 11.8, r: 34 },
      { type: 'bearTrombo', x: 842, y: 470, hp: 11.8, r: 34 },
      { type: 'bearTrombo', x: 955, y: 470, hp: 11.8, r: 34 },
      { type: 'bearRobot', x: 758, y: 330, hp: 7.2, r: 26 },
      { type: 'bearRobot', x: 862, y: 330, hp: 7.2, r: 26 }
    ]
  },
  {
    id: 24, level: 5, stage: 4,
    name: "LVL 5-4: WRATH OF BURAKE",
    bg: 'bgMenhir',
    ammo: ['buffToraja', 'buffRocket', 'buffBiker', 'buffAstro'],
    blocks: [
      { type: 'iron', x: 635, y: 450, w: 32, h: 130, static: true },
      { type: 'iron', x: 765, y: 450, w: 30, h: 130 },
      { type: 'iron', x: 895, y: 450, w: 30, h: 130 },
      { type: 'iron', x: 1010, y: 450, w: 32, h: 130, static: true },
      { type: 'iron', x: 822, y: 375, w: 405, h: 24 },
      { type: 'iron', x: 695, y: 310, w: 28, h: 100, static: true },
      { type: 'iron', x: 822, y: 310, w: 28, h: 100 },
      { type: 'iron', x: 950, y: 310, w: 28, h: 100, static: true },
      { type: 'iron', x: 822, y: 250, w: 290, h: 22 },
      { type: 'iron', x: 755, y: 195, w: 28, h: 80, static: true },
      { type: 'iron', x: 890, y: 195, w: 28, h: 80, static: true },
      { type: 'iron', x: 822, y: 145, w: 170, h: 20 }
    ],
    enemies: [
      { type: 'bearTrombo', x: 700, y: 470, hp: 12.2, r: 34 },
      { type: 'bearTrombo', x: 830, y: 470, hp: 12.2, r: 34 },
      { type: 'bearTrombo', x: 952, y: 470, hp: 12.2, r: 34 },
      { type: 'bearRobot', x: 758, y: 330, hp: 7.5, r: 26 },
      { type: 'bearRobot', x: 886, y: 330, hp: 7.5, r: 26 },
      { type: 'bearTrombo', x: 822, y: 210, hp: 9.5, r: 32 }
    ]
  },
  {
    id: 25, level: 5, stage: 5,
    name: "LVL 5-5: IMPOSSIBLE CITADEL (FINAL)",
    bg: 'bgMenhir',
    ammo: ['buffToraja', 'buffBiker', 'buffRocket', 'buffAstro'],
    blocks: [
      { type: 'iron', x: 605, y: 450, w: 30, h: 130 },
      { type: 'iron', x: 640, y: 450, w: 32, h: 130, static: true },
      { type: 'iron', x: 770, y: 450, w: 30, h: 130 },
      { type: 'iron', x: 895, y: 450, w: 30, h: 130 },
      { type: 'iron', x: 1010, y: 450, w: 32, h: 130, static: true },
      { type: 'iron', x: 808, y: 375, w: 435, h: 24 },
      { type: 'iron', x: 680, y: 310, w: 28, h: 100, static: true },
      { type: 'iron', x: 808, y: 310, w: 28, h: 100 },
      { type: 'iron', x: 936, y: 310, w: 28, h: 100, static: true },
      { type: 'iron', x: 808, y: 250, w: 290, h: 22 },
      { type: 'iron', x: 740, y: 195, w: 28, h: 80, static: true },
      { type: 'iron', x: 876, y: 195, w: 28, h: 80, static: true },
      { type: 'iron', x: 808, y: 145, w: 170, h: 20 },
      { type: 'iron', x: 640, y: 155, w: 120, h: 18, static: true },
      { type: 'iron', x: 595, y: 110, w: 28, h: 70 }
    ],
    enemies: [
      { type: 'bearTrombo', x: 705, y: 470, hp: 13.0, r: 34 },
      { type: 'bearTrombo', x: 832, y: 470, hp: 13.0, r: 34 },
      { type: 'bearTrombo', x: 952, y: 470, hp: 13.0, r: 34 },
      { type: 'bearRobot', x: 744, y: 330, hp: 8.0, r: 26 },
      { type: 'bearRobot', x: 872, y: 330, hp: 8.0, r: 26 },
      { type: 'bearTrombo', x: 808, y: 210, hp: 10.5, r: 32 },
      { type: 'bearParachute', x: 660, y: 120, hp: 5.0, r: 24 }
    ]
  }
];

      
