const { Engine, World, Bodies, Body, Events, Vector } = Matter;

let engine, world, canvas, ctx;
let currentLevelIndex = 0;
let score = 0;
let loadedImages = {};
let ammoList = [];
let activeBird = null;
let slingConstraint = null;
let isDragging = false;
let isFlying = false;
let skillUsed = false;
let levelEnded = false;
let checkEndTimer = null;
let levelStartTime = 0;
let particles = [];
let shockwaves = [];
let soundEnabled = true;
let audioCtx = null;

const WORLD_W = 1100;
const WORLD_H = 560;
const WORLD_W = 1100;
const WORLD_H = 560;
const SLING_X = 190;
const SLING_Y = 415;
const GROUND_Y = 515;

const SLING_Y = 415;
const GROUND_Y = 535;

const SFX = {
  init() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  },
  playTone(freq, endFreq, duration, type, vol) {
    if (!soundEnabled) return;
    this.init();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 20), now + duration);
    gain.gain.setValueAtTime(vol || 0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration);
  },
  launch() {
    this.playTone(180, 460, 0.22, 'triangle', 0.2);
  },
  skill(type) {
    if (type === 'buffToraja') {
      this.playTone(620, 65, 0.35, 'sawtooth', 0.22);
    } else if (type === 'buffRocket') {
      this.playTone(260, 720, 0.28, 'sawtooth', 0.18);
    } else {
      this.playTone(320, 580, 0.2, 'square', 0.14);
    }
  },
  hit(mat) {
    if (mat === 'ice') this.playTone(900, 420, 0.09, 'sine', 0.1);
    else if (mat === 'wood') this.playTone(240, 110, 0.11, 'triangle', 0.12);
    else if (mat === 'stone') this.playTone(150, 65, 0.14, 'square', 0.12);
    else this.playTone(520, 260, 0.08, 'sine', 0.08);
  },
  destroy(isEnemy) {
    if (isEnemy) {
      this.playTone(220, 45, 0.38, 'sawtooth', 0.24);
    } else {
      this.playTone(340, 80, 0.18, 'triangle', 0.15);
    }
  }
};

function spawnParticles(x, y, color, count, speedScale) {
  const maxP = 80;
  const total = Math.min(count || 10, maxP - particles.length);
  for (let i = 0; i < total; i++) {
    const angle = Math.random() * Math.PI * 2;
    const spd = (1.5 + Math.random() * 4.5) * (speedScale || 1);
    particles.push({
      x: x,
      y: y,
      vx: Math.cos(angle) * spd,
      vy: Math.sin(angle) * spd - 1.5,
      size: 3 + Math.random() * 4,
      color: color,
      life: 1.0,
      decay: 0.025 + Math.random() * 0.02
    });
  }
}

function addShockwave(x, y, maxR, color) {
  shockwaves.push({
    x: x,
    y: y,
    r: 12,
    maxR: maxR || 95,
    color: color || '#38bdf8',
    life: 1.0
  });
}

function preloadAssets(callback) {
  const keys = Object.keys(ASSETS);
  let loaded = 0;
  keys.forEach(key => {
    const img = new Image();
    img.src = ASSETS[key];
    img.onload = img.onerror = () => {
      loadedImages[key] = img;
      loaded++;
      if (loaded === keys.length) callback();
    };
  });
}
function initGame(levelIdx) {
  currentLevelIndex = levelIdx;
  const lvl = LEVELS[levelIdx];
  score = 0;
  ammoList = [...lvl.ammo];
  activeBird = null;
  slingConstraint = null;
  isDragging = false;
  isFlying = false;
  skillUsed = false;
  levelEnded = false;
  particles = [];
  shockwaves = [];
  levelStartTime = Date.now();
  clearTimeout(checkEndTimer);

  updateHUD(lvl.id, score, ammoList);
  hideSkillHint();

  canvas = document.getElementById('game-canvas');
  ctx = canvas.getContext('2d');
  resizeCanvas();

  engine = Engine.create();
  world = engine.world;
  engine.gravity.y = 1.0;

  const ground = Bodies.rectangle(WORLD_W / 2, GROUND_Y + 25, WORLD_W + 600, 50, {
    isStatic: true,
    friction: 0.9,
    label: 'ground'
  });
  const wallRight = Bodies.rectangle(WORLD_W + 120, WORLD_H / 2, 60, WORLD_H * 2, {
    isStatic: true,
    label: 'wall'
  });
  World.add(world, [ground, wallRight]);

  lvl.blocks.forEach(b => {
    const props = getMaterialProps(b.type);
    const body = Bodies.rectangle(b.x, b.y, b.w, b.h, {
      isStatic: !!b.static,
      density: props.density,
      friction: 0.7,
      restitution: 0.1,
      label: 'block'
    });
    body.gameData = {
      type: b.type,
      w: b.w,
      h: b.h,
      hp: props.hp,
      maxHp: props.hp,
      points: props.points
    };
    World.add(world, body);
  });

  lvl.enemies.forEach(e => {
    const body = Bodies.circle(e.x, e.y, e.r, {
      density: 0.002,
      friction: 0.6,
      restitution: 0.15,
      label: 'enemy'
    });
    body.gameData = {
      type: e.type,
      r: e.r,
      hp: e.hp,
      maxHp: e.hp,
      points: e.type === 'bearTrombo' ? 5000 : 1200
    };
    World.add(world, body);
  });

  setupCollisions();
  spawnNextBird();
}

function getMaterialProps(type) {
  if (type === 'ice') return { hp: 1.5, density: 0.0012, points: 100 };
  if (type === 'wood') return { hp: 3.0, density: 0.0020, points: 200 };
  if (type === 'stone') return { hp: 6.5, density: 0.0040, points: 400 };
  return { hp: 28.0, density: 0.0095, points: 650 };
}

function getBlockColor(type) {
  if (type === 'ice') return '#7dd3fc';
  if (type === 'wood') return '#b45309';
  if (type === 'stone') return '#9ca3af';
  return '#facc15';
}

function spawnNextBird() {
  if (levelEnded) return;
  if (activeBird) {
    World.remove(world, activeBird);
    activeBird = null;
  }
  if (ammoList.length === 0) {
    scheduleEndCheck();
    return;
  }
  const nextType = ammoList.shift();
  updateHUD(LEVELS[currentLevelIndex].id, score, ammoList);

  const isHeavy = nextType === 'buffBiker' || nextType === 'buffToraja';
  activeBird = Bodies.circle(SLING_X, SLING_Y, 24, {
    density: isHeavy ? 0.0055 : 0.0035,
    restitution: 0.35,
    friction: 0.5,
    label: 'bird'
  });
  activeBird.gameData = { type: nextType, r: 24, slamReady: false };
  Body.setStatic(activeBird, true);

  World.add(world, activeBird);
  isDragging = false;
  isFlying = false;
  skillUsed = false;
}

function triggerBirdSkill() {
  if (!activeBird || !isFlying || skillUsed) return;
  skillUsed = true;
  hideSkillHint();

  const type = activeBird.gameData.type;
  const vel = activeBird.velocity;
  SFX.skill(type);

  if (type === 'buffClassic') {
    Body.setVelocity(activeBird, { x: vel.x * 1.48, y: vel.y * 0.4 });
    spawnParticles(activeBird.position.x, activeBird.position.y, '#fbbf24', 10, 1);
  } else if (type === 'buffRocket') {
    const speed = Math.hypot(vel.x, vel.y) || 1;
    Body.setVelocity(activeBird, { x: (vel.x / speed) * 21, y: (vel.y / speed) * 21 });
    spawnParticles(activeBird.position.x, activeBird.position.y, '#f97316', 14, 1.2);
  } else if (type === 'buffAstro') {
    Body.setVelocity(activeBird, { x: Math.max(vel.x * 1.25, 15), y: -1.0 });
    spawnParticles(activeBird.position.x, activeBird.position.y, '#a855f7', 12, 1);
  } else if (type === 'buffBiker') {
    Body.setVelocity(activeBird, { x: 2.0, y: 21 });
    spawnParticles(activeBird.position.x, activeBird.position.y, '#ef4444', 12, 1.1);
  } else if (type === 'buffToraja') {
    activeBird.gameData.slamReady = true;
    Body.setVelocity(activeBird, { x: 1.5, y: 24 });
    spawnParticles(activeBird.position.x, activeBird.position.y, '#38bdf8', 16, 1.3);
  }
}

function triggerThunderSlam(x, y) {
  addShockwave(x, y, 95, '#38bdf8');
  spawnParticles(x, y, '#38bdf8', 22, 1.5);
  spawnParticles(x, y, '#facc15', 14, 1.3);
  SFX.destroy(true);

  const bodies = [...world.bodies];
  bodies.forEach(b => {
    if (!b.gameData) return;
    const dist = Math.hypot(b.position.x - x, b.position.y - y);
    if (dist <= 95) {
      const factor = 1 - dist / 110;
      if (b.label === 'block') {
        b.gameData.hp -= 13 * factor;
        if (b.gameData.hp <= 0) {
          score += b.gameData.points;
          spawnParticles(b.position.x, b.position.y, getBlockColor(b.gameData.type), 10, 1.1);
          World.remove(world, b);
        }
      } else if (b.label === 'enemy') {
        b.gameData.hp -= 6.5 * factor;
        if (b.gameData.hp <= 0) {
          score += b.gameData.points;
          spawnParticles(b.position.x, b.position.y, '#ef4444', 18, 1.4);
          World.remove(world, b);
        }
      }
    }
  });
  updateHUD(LEVELS[currentLevelIndex].id, score, ammoList);
  checkAllEnemiesDead();
}

function setupCollisions() {
  Events.on(engine, 'collisionStart', event => {
    if (Date.now() - levelStartTime < 900) return;

    event.pairs.forEach(pair => {
      const bird = pair.bodyA.label === 'bird' ? pair.bodyA : (pair.bodyB.label === 'bird' ? pair.bodyB : null);
      if (bird && bird.gameData && bird.gameData.slamReady) {
        bird.gameData.slamReady = false;
        triggerThunderSlam(bird.position.x, bird.position.y);
      }

      const impact = Math.max(pair.collision.depth, 1) * Math.hypot(
        pair.bodyA.velocity.x - pair.bodyB.velocity.x,
        pair.bodyA.velocity.y - pair.bodyB.velocity.y
      );
      if (impact < 2.8) return;

      [pair.bodyA, pair.bodyB].forEach(body => {
        if (!body.gameData) return;
        let dmg = impact * 0.36;
        let canBreakIron = false;

        if (bird) {
          dmg *= 2.2;
          const bType = bird.gameData.type;
          if (bType === 'buffRocket' || bType === 'buffBiker' || bType === 'buffToraja') {
            dmg *= 1.65;
            canBreakIron = true;
          }
        }

        if (body.label === 'block') {
          if (body.gameData.type === 'iron' && !canBreakIron) {
            SFX.hit('iron');
            return;
          }
          body.gameData.hp -= dmg;
          if (body.gameData.hp <= 0) {
            score += body.gameData.points;
            SFX.destroy(false);
            spawnParticles(body.position.x, body.position.y, getBlockColor(body.gameData.type), 12, 1.1);
            World.remove(world, body);
            updateHUD(LEVELS[currentLevelIndex].id, score, ammoList);
          } else {
            SFX.hit(body.gameData.type);
            spawnParticles(body.position.x, body.position.y, getBlockColor(body.gameData.type), 4, 0.7);
          }
        } else if (body.label === 'enemy') {
          body.gameData.hp -= dmg * 0.88;
          if (body.gameData.hp <= 0) {
            score += body.gameData.points;
            SFX.destroy(true);
            addShockwave(body.position.x, body.position.y, 85, '#f97316');
            spawnParticles(body.position.x, body.position.y, '#ef4444', 18, 1.4);
            spawnParticles(body.position.x, body.position.y, '#facc15', 10, 1.2);
            World.remove(world, body);
            updateHUD(LEVELS[currentLevelIndex].id, score, ammoList);
            checkAllEnemiesDead();
          } else {
            SFX.hit('stone');
          }
        }
      });
    });
  });
}

function checkAllEnemiesDead() {
  if (levelEnded) return;
  const remaining = world.bodies.filter(b => b.label === 'enemy');
  if (remaining.length === 0) {
    levelEnded = true;
    clearTimeout(checkEndTimer);
    score += ammoList.length * 3000;
    updateHUD(LEVELS[currentLevelIndex].id, score, ammoList);
    setTimeout(() => showEndModal(true, score, ammoList.length), 1100);
  }
}

function scheduleEndCheck() {
  clearTimeout(checkEndTimer);
  checkEndTimer = setTimeout(() => {
    if (levelEnded) return;
    const remaining = world.bodies.filter(b => b.label === 'enemy');
    if (remaining.length === 0) {
      checkAllEnemiesDead();
    } else if (ammoList.length === 0) {
      levelEnded = true;
      showEndModal(false, score, 0);
    } else {
      spawnNextBird();
    }
  }, 3200);
}
