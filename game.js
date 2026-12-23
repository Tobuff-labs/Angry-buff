const { Engine, World, Bodies, Body, Constraint, Events, Vector } = Matter;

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

const WORLD_W = 1100;
const WORLD_H = 560;
const SLING_X = 190;
const SLING_Y = 415;
const GROUND_Y = 535;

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
  if (type === 'ice')   return { hp: 1.5, density: 0.0012, points: 100 };
  if (type === 'wood')  return { hp: 3.0, density: 0.0020, points: 200 };
  if (type === 'stone') return { hp: 6.5, density: 0.0040, points: 400 };
  return { hp: 9999, density: 0.0080, points: 0 };
}

function spawnNextBird() {
  if (levelEnded) return;

  if (activeBird) {
    World.remove(world, activeBird);
    activeBird = null;
  }
  if (slingConstraint) {
    World.remove(world, slingConstraint);
    slingConstraint = null;
  }

  if (ammoList.length === 0) {
    scheduleEndCheck();
    return;
  }

  const nextType = ammoList.shift();
  updateHUD(LEVELS[currentLevelIndex].id, score, ammoList);

  activeBird = Bodies.circle(SLING_X, SLING_Y, 24, {
    density: nextType === 'buffBiker' ? 0.005 : 0.0035,
    restitution: 0.35,
    friction: 0.5,
    label: 'bird'
  });
  activeBird.gameData = { type: nextType, r: 24 };
  Body.setStatic(activeBird, true);

  slingConstraint = Constraint.create({
    pointA: { x: SLING_X, y: SLING_Y },
    bodyB: activeBird,
    stiffness: 0.06,
    length: 1
  });

  World.add(world, [activeBird, slingConstraint]);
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

  if (type === 'buffClassic') {
    Body.setVelocity(activeBird, { x: vel.x * 1.45, y: vel.y * 0.4 });
  } else if (type === 'buffRocket') {
    const dir = Vector.normalise(vel);
    Body.setVelocity(activeBird, { x: dir.x * 20, y: dir.y * 20 });
  } else if (type === 'buffAstro') {
    Body.setVelocity(activeBird, { x: Math.max(vel.x * 1.2, 14), y: -1.0 });
  } else if (type === 'buffBiker') {
    Body.setVelocity(activeBird, { x: 1.5, y: 20 });
  }
}

function setupCollisions() {
  Events.on(engine, 'collisionStart', event => {
    if (Date.now() - levelStartTime < 1000) return;

    event.pairs.forEach(pair => {
      const impact = Math.max(pair.collision.depth, 1) * Math.hypot(
        pair.bodyA.velocity.x - pair.bodyB.velocity.x,
        pair.bodyA.velocity.y - pair.bodyB.velocity.y
      );
      if (impact < 3.0) return;

      [pair.bodyA, pair.bodyB].forEach(body => {
        if (!body.gameData) return;
        let dmg = impact * 0.32;
        if (pair.bodyA.label === 'bird' || pair.bodyB.label === 'bird') {
          const bird = pair.bodyA.label === 'bird' ? pair.bodyA : pair.bodyB;
          dmg *= 2.0;
          if (bird.gameData.type === 'buffRocket' || bird.gameData.type === 'buffBiker') {
            dmg *= 1.5;
          }
        }

        if (body.label === 'block' && body.gameData.type !== 'iron') {
          body.gameData.hp -= dmg;
          if (body.gameData.hp <= 0) {
            score += body.gameData.points;
            World.remove(world, body);
            updateHUD(LEVELS[currentLevelIndex].id, score, ammoList);
          }
        } else if (body.label === 'enemy') {
          body.gameData.hp -= dmg * 0.75;
          if (body.gameData.hp <= 0) {
            score += body.gameData.points;
            World.remove(world, body);
            updateHUD(LEVELS[currentLevelIndex].id, score, ammoList);
            checkAllEnemiesDead();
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
