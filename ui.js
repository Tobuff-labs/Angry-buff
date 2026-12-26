let unlockedStage = parseInt(localStorage.getItem('ab_unlocked_stage') || '1', 10);
let stageScores = JSON.parse(localStorage.getItem('ab_stage_scores') || '{}');
let playerName = localStorage.getItem('ab_player_name') || 'TORAJA WARRIOR';

canvas = document.getElementById('game-canvas');
ctx = canvas ? canvas.getContext('2d') : null;
let flightTrail = [];
let slingAnchorX = SLING_X;
let slingAnchorY = SLING_Y;
let ambientMotes = [];
let lightningFlash = 0;

for (let i = 0; i < 18; i++) {
  ambientMotes.push({
    x: Math.random() * WORLD_W,
    y: Math.random() * (GROUND_Y - 20),
    r: 1.5 + Math.random() * 2.5,
    vx: -0.35 + Math.random() * 0.7,
    vy: -0.25 - Math.random() * 0.45,
    phase: Math.random() * Math.PI * 2
  });
}

function getTotalPoints() {
  return Object.values(stageScores).reduce((sum, val) => sum + (Number(val) || 0), 0);
}

function saveStageScore(stageId, newScore) {
  const prev = stageScores[stageId] || 0;
  if (newScore > prev) {
    stageScores[stageId] = newScore;
    localStorage.setItem('ab_stage_scores', JSON.stringify(stageScores));
  }
}

function renderLeaderboard() {
  const listEl = document.getElementById('rank-list');
  const inputEl = document.getElementById('player-name-input');
  if (inputEl) inputEl.value = playerName;
  if (!listEl) return;

  const myTotal = getTotalPoints();
  const board = [
    { name: 'BURAKE LEGEND', score: 125000 },
    { name: 'TEDONG BONGA', score: 88000 },
    { name: 'LEMO GUARDIAN', score: 54000 },
    { name: 'SIMBUANG CHIEF', score: 28000 },
    { name: playerName + ' (YOU)', score: myTotal, isMe: true }
  ];

  board.sort((a, b) => b.score - a.score);
  listEl.innerHTML = '';
  board.forEach((entry, idx) => {
    const row = document.createElement('div');
    row.className = 'rank-item' + (entry.isMe ? ' me' : '');
    const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`;
    row.innerHTML = `<span>${medal} ${entry.name}</span><span>${entry.score.toLocaleString()} PTS</span>`;
    listEl.appendChild(row);
  });
}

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
    SFX.init();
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
    const isHeavy = oldType === 'buffBiker' || oldType === 'buffToraja';
    World.remove(world, activeBird);

    activeBird = Bodies.circle(slingAnchorX, slingAnchorY, 24, {
      density: isHeavy ? 0.0055 : 0.0035,
      restitution: 0.35,
      friction: 0.5,
      frictionAir: 0.004,
      label: 'bird'
    });
    activeBird.gameData = { type: oldType, r: 24, slamReady: false };
    World.add(world, activeBird);
    Body.setVelocity(activeBird, { x: dx * 0.21, y: dy * 0.21 });

    SFX.launch();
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
function drawAmbientEffects(bgKey) {
  const t = Date.now() * 0.002;
  if (bgKey === 'bgMenhir') {
    if (Math.random() < 0.012) lightningFlash = 0.45;
    if (lightningFlash > 0) {
      ctx.fillStyle = `rgba(216, 180, 254, ${lightningFlash})`;
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);
      lightningFlash = Math.max(0, lightningFlash - 0.04);
    }
  }

  if (bgKey === 'bgCliff') {
    const fogX = ((Date.now() * 0.025) % (WORLD_W + 400)) - 200;
    ctx.fillStyle = 'rgba(226, 232, 240, 0.14)';
    ctx.beginPath();
    ctx.ellipse(fogX, 260, 220, 38, 0, 0, Math.PI * 2);
    ctx.ellipse(WORLD_W - fogX, 340, 250, 42, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ambientMotes.forEach(m => {
    m.x += m.vx + Math.sin(t + m.phase) * 0.2;
    m.y += m.vy;
    if (m.y < 20) m.y = GROUND_Y - 15;
    if (m.x < 0) m.x = WORLD_W;
    if (m.x > WORLD_W) m.x = 0;

    if (bgKey === 'bgNight') {
      ctx.fillStyle = `rgba(251, 191, 36, ${0.45 + Math.sin(t * 2 + m.phase) * 0.35})`;
    } else if (bgKey === 'bgMenhir') {
      ctx.fillStyle = 'rgba(192, 132, 252, 0.55)';
    } else {
      ctx.fillStyle = 'rgba(254, 240, 138, 0.45)';
    }
    ctx.beginPath();
    ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
    ctx.fill();
  });
}

function updateAndDrawParticles() {
  for (let i = shockwaves.length - 1; i >= 0; i--) {
    const sw = shockwaves[i];
    sw.r += (sw.maxR - sw.r) * 0.18;
    sw.life -= 0.055;
    if (sw.life <= 0) {
      shockwaves.splice(i, 1);
      continue;
    }
    ctx.save();
    ctx.strokeStyle = sw.color;
    ctx.globalAlpha = sw.life;
    ctx.lineWidth = 5 * sw.life;
    ctx.beginPath();
    ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.18;
    p.life -= p.decay;
    if (p.life <= 0) {
      particles.splice(i, 1);
      continue;
    }
    ctx.save();
    ctx.fillStyle = p.color;
    ctx.globalAlpha = p.life;
    ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    ctx.restore();
  }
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
  const bgImg = loadedImages[lvlBgKey] || loadedImages.bgDay;
  if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
    ctx.drawImage(bgImg, 0, 0, WORLD_W, WORLD_H);
  } else {
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);
  }

  drawAmbientEffects(lvlBgKey);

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

  updateAndDrawParticles();
  ctx.restore();
}

function updateHUD(stageId, currentScore, remainingAmmo) {
  const lvl = LEVELS[currentLevelIndex];
  const label = lvl ? `LVL ${lvl.level}-${lvl.stage}` : `STAGE ${stageId}`;
  document.getElementById('hud-level').textContent = label;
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
  const lvl = LEVELS[currentLevelIndex];

  if (isWin) {
    saveStageScore(lvl.id, finalScore);
    const isLevelEnd = lvl.stage === 5;
    title.textContent = lvl.id === LEVELS.length ? 'CHAMPION OF TORAJA!' : (isLevelEnd ? `LEVEL ${lvl.level} CLEARED!` : `STAGE ${lvl.level}-${lvl.stage} CLEAR!`);
    title.style.color = '#4ade80';
    stars.textContent = leftAmmo >= 2 ? '⭐⭐⭐' : leftAmmo === 1 ? '⭐⭐' : '⭐';
    if (lvl.id + 1 > unlockedStage && currentLevelIndex + 1 < LEVELS.length) {
      unlockedStage = lvl.id + 1;
      localStorage.setItem('ab_unlocked_stage', unlockedStage);
    }
    nextBtn.textContent = isLevelEnd ? `LEVEL ${lvl.level + 1}` : 'NEXT STAGE';
    nextBtn.style.display = currentLevelIndex + 1 < LEVELS.length ? 'inline-block' : 'none';
  } else {
    title.textContent = 'OUT OF BUFFS!';
    title.style.color = '#f87171';
    stars.textContent = '☆☆☆';
    nextBtn.style.display = 'none';
  }

  document.getElementById('end-score').textContent = `Stage Score: ${finalScore.toLocaleString()}`;
  document.getElementById('end-total').textContent = `Total Points: ${getTotalPoints().toLocaleString()}`;
  modal.classList.add('active');
}
function renderLevelMenu() {
  const totalEl = document.getElementById('home-total-score');
  if (totalEl) totalEl.textContent = `TOTAL POINTS: ${getTotalPoints().toLocaleString()}`;

  const grid = document.getElementById('level-buttons');
  grid.innerHTML = '';

  for (let lv = 1; lv <= 5; lv++) {
    const firstStageId = (lv - 1) * 5 + 1;
    const lastStageId = lv * 5;
    const locked = unlockedStage < firstStageId;
    const completed = unlockedStage > lastStageId;

    let subText = 'LOCKED';
    if (completed) {
      subText = '5/5 CLEAR';
    } else if (!locked) {
      const currentStg = unlockedStage - firstStageId + 1;
      subText = `STAGE ${currentStg}/5`;
    }

    const btn = document.createElement('button');
    btn.className = 'lvl-btn' + (locked ? ' locked' : '') + (completed ? ' completed' : '');
    btn.innerHTML = `LEVEL ${lv}<small>${subText}</small>`;
    if (!locked) {
      btn.onclick = () => startLevel(firstStageId - 1);
    }
    grid.appendChild(btn);
  }
}



function renderLevelMenu() {
  const totalEl = document.getElementById('home-total-score');
  if (totalEl) totalEl.textContent = `TOTAL POINTS: ${getTotalPoints().toLocaleString()}`;

  const grid = document.getElementById('level-buttons');
  grid.innerHTML = '';

  for (let lv = 1; lv <= 5; lv++) {
    const firstStageId = (lv - 1) * 5 + 1;
    const lastStageId = lv * 5;
    const locked = unlockedStage < firstStageId;
    const completed = unlockedStage > lastStageId;

    let subText = 'LOCKED';
    if (completed) {
      subText = '5/5 CLEAR';
    } else if (!locked) {
      const currentStg = unlockedStage - firstStageId + 1;
      subText = `STAGE ${currentStg}/5`;
    }

    const btn = document.createElement('button');
    btn.className = 'lvl-btn' + (locked ? ' locked' : '') + (completed ? ' completed' : '');
    btn.innerHTML = `LEVEL ${lv}<small>${subText}</small>`;
    if (!locked) {
      btn.onclick = () => startLevel(firstStageId - 1);
    }
    grid.appendChild(btn);
  }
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
const btnSound = document.getElementById('btn-sound');
if (btnSound) {
  btnSound.onclick = () => {
    soundEnabled = !soundEnabled;
    btnSound.textContent = soundEnabled ? '🔊' : '🔇';
  };
}

const rankModal = document.getElementById('rank-modal');
document.getElementById('btn-open-rank').onclick = () => {
  renderLeaderboard();
  rankModal.classList.add('active');
};
document.getElementById('btn-close-rank').onclick = () => rankModal.classList.remove('active');
document.getElementById('btn-save-name').onclick = () => {
  const val = document.getElementById('player-name-input').value.trim();
  if (val) {
    playerName = val.toUpperCase();
    localStorage.setItem('ab_player_name', playerName);
    renderLeaderboard();
  }
};

preloadAssets(() => {
  renderLevelMenu();
  bindInputEvents();
  renderLoop();
});

