let unlockedLevel = parseInt(localStorage.getItem('ab_unlocked') || '1', 10);
canvas = document.getElementById('game-canvas');
ctx = canvas ? canvas.getContext('2d') : null;
let flightTrail = [];
let slingAnchorX = SLING_X;
let slingAnchorY = SLING_Y;

function enterFullScreen() {
  const el = document.documentElement;
  if (el.requestFullscreen) {
    el.requestFullscreen().catch(() => {});
  } else if (el.webkitRequestFullscreen) {
    el.webkitRequestFullscreen();
  }
}

function resizeCanvas() {
  if (!canvas) canvas = document.getElementById('game-canvas');
  if (!canvas) return;
  const w = window.innerWidth || document.documentElement.clientWidth || WORLD_W;
  const h = window.innerHeight || document.documentElement.clientHeight || WORLD_H;
  if (w > 0 && h > 0) {
    canvas.width = w;
    canvas.height = h;
  }
}
window.addEventListener('resize', resizeCanvas);
window.addEventListener('orientationchange', () => setTimeout(resizeCanvas, 200));

function toWorldCoords(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * WORLD_W,
    y: ((clientY - rect.top) / rect.height) * WORLD_H
  };
}

function bindInputEvents() {
  if (!canvas) canvas = document.getElementById('game-canvas');
  if (!canvas) return;

  const startDrag = (x, y) => {
    if (levelEnded) return;
    if (isFlying) {
      triggerBirdSkill();
      return;
    }
    if (!activeBird) return;
    const pos = toWorldCoords(x, y);
    const distToBird = Math.hypot(pos.x - slingAnchorX, pos.y - slingAnchorY);
    const distToSling = Math.hypot(pos.x - SLING_X, pos.y - SLING_Y);
    if (distToBird < 140 || distToSling < 140) {
      isDragging = true;
    }
  };

  const moveDrag = (x, y) => {
    if (!isDragging || !activeBird) return;
    const pos = toWorldCoords(x, y);
    const dx = pos.x - SLING_X;
    const dy = pos.y - SLING_Y;
    const dist = Math.min(Math.hypot(dx, dy), 125);
    const angle = Math.atan2(dy, dx);
    slingAnchorX = SLING_X + Math.cos(angle) * dist;
    slingAnchorY = SLING_Y + Math.sin(angle) * dist;
  };

  const endDrag = () => {
    if (!isDragging || !activeBird) return;
    isDragging = false;
    const dx = SLING_X - slingAnchorX;
    const dy = SLING_Y - slingAnchorY;
    if (Math.hypot(dx, dy) < 15) {
      slingAnchorX = SLING_X;
      slingAnchorY = SLING_Y;
      return;
    }

    const oldType = activeBird.gameData.type;
    World.remove(world, activeBird);

    activeBird = Bodies.circle(slingAnchorX, slingAnchorY, 24, {
      density: oldType === 'buffBiker' ? 0.005 : 0.0035,
      restitution: 0.35,
      friction: 0.5,
      frictionAir: 0.004,
      label: 'bird'
    });
    activeBird.gameData = { type: oldType, r: 24 };
    World.add(world, activeBird);
    Body.setVelocity(activeBird, { x: dx * 0.21, y: dy * 0.21 });

    flightTrail = [];
    isFlying = true;
    showSkillHint();
    scheduleEndCheck();
  };

  canvas.addEventListener('mousedown', e => startDrag(e.clientX, e.clientY));
  window.addEventListener('mousemove', e => moveDrag(e.clientX, e.clientY));
  window.addEventListener('mouseup', endDrag);

  canvas.addEventListener('touchstart', e => {
    e.preventDefault();
    if (e.touches.length > 0) {
      startDrag(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: false });

  canvas.addEventListener('touchmove', e => {
    e.preventDefault();
    if (!isDragging) return;
    if (e.touches.length > 0) {
      moveDrag(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: false });

  canvas.addEventListener('touchend', e => {
    e.preventDefault();
    endDrag();
  }, { passive: false });

  canvas.addEventListener('touchcancel', endDrag);
}

function renderLoop() {
  requestAnimationFrame(renderLoop);
  if (!engine || !ctx || !world) return;
  if (canvas.width === 0 || canvas.height === 0) resizeCanvas();

  if (activeBird && !isFlying) {
    if (!isDragging) {
      slingAnchorX = SLING_X;
      slingAnchorY = SLING_Y;
    }
    Body.setPosition(activeBird, { x: slingAnchorX, y: slingAnchorY });
    Body.setVelocity(activeBird, { x: 0, y: 0 });
    Body.setAngularVelocity(activeBird, 0);
  }

  Engine.update(engine, 1000 / 60);

  if (isFlying && activeBird) {
    if (flightTrail.length === 0 || Math.hypot(activeBird.position.x - flightTrail[flightTrail.length - 1].x, activeBird.position.y - flightTrail[flightTrail.length - 1].y) > 18) {
      flightTrail.push({ x: activeBird.position.x, y: activeBird.position.y });
      if (flightTrail.length > 35) flightTrail.shift();
    }
  }

  const scaleX = canvas.width / WORLD_W;
  const scaleY = canvas.height / WORLD_H;

  ctx.save();
  ctx.scale(scaleX, scaleY);

  const lvlBgKey = LEVELS[currentLevelIndex].bg;
  const bgImg = loadedImages[lvlBgKey] || loadedImages[lvlBgKey === ASSETS.bgSunset ? 'bgSunset' : 'bgDay'];
  if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
    ctx.drawImage(bgImg, 0, 0, WORLD_W, WORLD_H);
  } else {
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);
  }

  ctx.fillStyle = '#3f2305';
  ctx.fillRect(0, GROUND_Y, WORLD_W, WORLD_H - GROUND_Y);
  ctx.fillStyle = '#4d7c0f';
  ctx.fillRect(0, GROUND_Y, WORLD_W, 10);

  const slingImg = loadedImages.slingshot;
  if (slingImg && slingImg.complete && slingImg.naturalWidth > 0) {
    ctx.drawImage(slingImg, SLING_X - 38, SLING_Y - 22, 76, 145);
  }

  ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
  flightTrail.forEach(pt => {
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
    ctx.fill();
  });

  if (activeBird && !isFlying) {
    ctx.strokeStyle = '#5c2d0c';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(SLING_X - 22, SLING_Y - 12);
    ctx.lineTo(slingAnchorX, slingAnchorY);
    ctx.stroke();
  }

  world.bodies.forEach(body => {
    if (!body.gameData) return;
    const img = loadedImages[body.gameData.type];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    ctx.save();
    ctx.translate(body.position.x, body.position.y);
    if (body.label === 'bird' && isFlying) {
      ctx.rotate(Math.atan2(body.velocity.y, body.velocity.x));
    } else {
      ctx.rotate(body.angle);
    }

    if (body.label === 'block') {
      if (body.gameData.hp < body.gameData.maxHp * 0.6) ctx.globalAlpha = 0.72;
      ctx.drawImage(img, -body.gameData.w / 2, -body.gameData.h / 2, body.gameData.w, body.gameData.h);
    } else {
      const d = body.gameData.r * 2.4;
      ctx.drawImage(img, -d / 2, -d / 2, d, d);
    }
    ctx.restore();
  });

  if (activeBird && !isFlying) {
    ctx.strokeStyle = '#9a3412';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(SLING_X + 20, SLING_Y - 10);
    ctx.lineTo(slingAnchorX, slingAnchorY);
    ctx.stroke();
  }

  if (isDragging && activeBird) {
    const vx = (SLING_X - slingAnchorX) * 0.21;
    const vy = (SLING_Y - slingAnchorY) * 0.21;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    for (let t = 3; t <= 36; t += 4) {
      const px = slingAnchorX + vx * t;
      const py = slingAnchorY + vy * t + 0.5 * 0.34 * t * t;
      ctx.beginPath();
      ctx.arc(px, py, 3.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

function updateHUD(lvlNum, currentScore, remainingAmmo) {
  document.getElementById('hud-level').textContent = `LEVEL ${lvlNum}`;
  document.getElementById('hud-score').textContent = `SCORE: ${currentScore}`;
  const queue = document.getElementById('ammo-queue');
  queue.innerHTML = '';
  remainingAmmo.forEach(key => {
    const img = document.createElement('img');
    img.src = ASSETS[key];
    img.className = 'ammo-icon';
    queue.appendChild(img);
  });
}

function showSkillHint() {
  document.getElementById('skill-hint').classList.add('visible');
}
function hideSkillHint() {
  document.getElementById('skill-hint').classList.remove('visible');
}

function showEndModal(isWin, finalScore, leftAmmo) {
  const modal = document.getElementById('end-modal');
  const title = document.getElementById('end-title');
  const stars = document.getElementById('star-display');
  const nextBtn = document.getElementById('btn-modal-next');

  document.getElementById('end-score').textContent = `Score: ${finalScore}`;

  if (isWin) {
    title.textContent = 'VICTORY!';
    title.style.color = '#4ade80';
    stars.textContent = leftAmmo >= 2 ? '⭐⭐⭐' : leftAmmo === 1 ? '⭐⭐' : '⭐';
    if (currentLevelIndex + 2 > unlockedLevel && currentLevelIndex + 1 < LEVELS.length) {
      unlockedLevel = currentLevelIndex + 2;
      localStorage.setItem('ab_unlocked', unlockedLevel);
    }
    nextBtn.style.display = currentLevelIndex + 1 < LEVELS.length ? 'inline-block' : 'none';
  } else {
    title.textContent = 'OUT OF BUFFS!';
    title.style.color = '#f87171';
    stars.textContent = '☆☆☆';
    nextBtn.style.display = 'none';
  }
  modal.classList.add('active');
}

function renderLevelMenu() {
  const grid = document.getElementById('level-buttons');
  grid.innerHTML = '';
  LEVELS.forEach((lvl, idx) => {
    const btn = document.createElement('button');
    const locked = lvl.id > unlockedLevel;
    btn.className = 'lvl-btn' + (locked ? ' locked' : '');
    btn.innerHTML = `LVL ${lvl.id}<small>${locked ? 'LOCKED' : lvl.name}</small>`;
    if (!locked) {
      btn.onclick = () => startLevel(idx);
    }
    grid.appendChild(btn);
  });
}

function startLevel(idx) {
  enterFullScreen();
  flightTrail = [];
  slingAnchorX = SLING_X;
  slingAnchorY = SLING_Y;
  document.getElementById('end-modal').classList.remove('active');
  document.getElementById('home-screen').classList.remove('active');
  document.getElementById('game-screen').classList.add('active');
  initGame(idx);
  setTimeout(resizeCanvas, 120);
}

document.getElementById('btn-home').onclick = () => {
  document.getElementById('end-modal').classList.remove('active');
  document.getElementById('game-screen').classList.remove('active');
  document.getElementById('home-screen').classList.add('active');
  renderLevelMenu();
};

document.getElementById('btn-restart').onclick = () => startLevel(currentLevelIndex);
document.getElementById('btn-modal-retry').onclick = () => startLevel(currentLevelIndex);
document.getElementById('btn-modal-next').onclick = () => startLevel(currentLevelIndex + 1);

preloadAssets(() => {
  renderLevelMenu();
  bindInputEvents();
  renderLoop();
});
