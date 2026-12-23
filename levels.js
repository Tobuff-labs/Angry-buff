const ASSETS = {
  bearHalfRobot: '1000723519-removebg.webp',
  bearParachute: '1000723521-removebg.webp',
  bearRobot: '1000723690-removebg.webp',
  bearTrombo: '1000723688-removebg.webp',
  buffAstro: '1000723783-removebg.webp',
  buffClassic: '1000723784-removebg.webp',
  buffRocket: '1000723785-removebg.webp',
  buffBiker: '1000723786-removebg.webp',
  slingshot: '1000723790-removebg.webp',
  wood: '1000723791-removebg.webp',
  stone: '1000723792-removebg.webp',
  ice: '1000723793-removebg.webp',
  iron: '1000723794-removebg.webp',
  bgSunset: 'download (67).jpeg',
  bgDay: 'download (70).jpeg'
};

const LEVELS = [
  {
    id: 1,
    name: "TONGKONAN GATE",
    bg: 'bgDay',
    ammo: ['buffClassic', 'buffClassic', 'buffAstro'],
    blocks: [
      { type: 'wood', x: 760, y: 460, w: 22, h: 110 },
      { type: 'wood', x: 880, y: 460, w: 22, h: 110 },
      { type: 'wood', x: 820, y: 395, w: 160, h: 22 },
      { type: 'ice',  x: 780, y: 340, w: 20, h: 85 },
      { type: 'ice',  x: 860, y: 340, w: 20, h: 85 },
      { type: 'wood', x: 820, y: 288, w: 130, h: 20 }
    ],
    enemies: [
      { type: 'bearHalfRobot', x: 820, y: 485, hp: 1.5, r: 24 },
      { type: 'bearHalfRobot', x: 820, y: 360, hp: 1.5, r: 24 }
    ]
  },
  {
    id: 2,
    name: "SKY RAID",
    bg: 'bgDay',
    ammo: ['buffAstro', 'buffClassic', 'buffRocket'],
    blocks: [
      { type: 'wood',  x: 680, y: 460, w: 22, h: 110 },
      { type: 'wood',  x: 770, y: 460, w: 22, h: 110 },
      { type: 'ice',   x: 725, y: 395, w: 130, h: 20 },
      { type: 'stone', x: 880, y: 450, w: 24, h: 130 },
      { type: 'stone', x: 980, y: 450, w: 24, h: 130 },
      { type: 'wood',  x: 930, y: 375, w: 140, h: 22 },
      { type: 'iron',  x: 820, y: 210, w: 130, h: 18, static: true }
    ],
    enemies: [
      { type: 'bearHalfRobot', x: 725, y: 485, hp: 1.5, r: 24 },
      { type: 'bearRobot',     x: 930, y: 480, hp: 2.8, r: 26 },
      { type: 'bearParachute', x: 820, y: 175, hp: 1.4, r: 24 }
    ]
  },
  {
    id: 3,
    name: "BURAKE FORTRESS",
    bg: 'bgSunset',
    ammo: ['buffBiker', 'buffRocket', 'buffClassic', 'buffAstro'],
    blocks: [
      { type: 'stone', x: 720, y: 450, w: 26, h: 130 },
      { type: 'wood',  x: 820, y: 450, w: 22, h: 130 },
      { type: 'stone', x: 920, y: 450, w: 26, h: 130 },
      { type: 'stone', x: 820, y: 375, w: 240, h: 24 },
      { type: 'ice',   x: 760, y: 320, w: 20, h: 80 },
      { type: 'ice',   x: 880, y: 320, w: 20, h: 80 },
      { type: 'stone', x: 820, y: 270, w: 160, h: 22 }
    ],
    enemies: [
      { type: 'bearRobot',     x: 770, y: 480, hp: 2.8, r: 26 },
      { type: 'bearRobot',     x: 870, y: 480, hp: 2.8, r: 26 },
      { type: 'bearHalfRobot', x: 820, y: 335, hp: 1.5, r: 24 }
    ]
  },
  {
    id: 4,
    name: "TROMBO'S CITADEL",
    bg: 'bgSunset',
    ammo: ['buffAstro', 'buffRocket', 'buffBiker', 'buffClassic'],
    blocks: [
      { type: 'stone', x: 690, y: 450, w: 26, h: 130 },
      { type: 'stone', x: 810, y: 450, w: 26, h: 130 },
      { type: 'stone', x: 950, y: 450, w: 26, h: 130 },
      { type: 'iron',  x: 750, y: 375, w: 150, h: 20 },
      { type: 'stone', x: 880, y: 375, w: 170, h: 24 },
      { type: 'ice',   x: 830, y: 315, w: 20, h: 90 },
      { type: 'ice',   x: 930, y: 315, w: 20, h: 90 },
      { type: 'wood',  x: 880, y: 260, w: 140, h: 20 },
      { type: 'iron',  x: 730, y: 190, w: 120, h: 18, static: true }
    ],
    enemies: [
      { type: 'bearRobot',     x: 750, y: 480, hp: 2.8, r: 26 },
      { type: 'bearTrombo',    x: 880, y: 470, hp: 6.0, r: 34 },
      { type: 'bearParachute', x: 730, y: 155, hp: 1.4, r: 24 }
    ]
  }
];
