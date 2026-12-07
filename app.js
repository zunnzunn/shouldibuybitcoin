const ANSWERS = [
  "Yeah 👍",
  "Go for it.",
  "Uhhhh...yes.",
  "Do it. 🔥",
  "Buy a little.",
  "Yup.",
  "Saylor says yes. 🏦",
  "Sure. Why not?",
  "Yes. Then look away. 🙈",
  "Of course. What else? 🙄",
  "Retardmaxx and listen to your guts.",
  "Buy the top, sell the bottom! 🔥",
  "Yes, sell your fiat.",
  "Yes, but just...one BTC, no more? Okay?",
  "Absolutely. Famous last words. ☠️",
  "I'm always bullish. YES! 🐂",
  "Green-ish light. 🟢",
  "Yeah. Stay humble though.",
  "Ask your ancestors. 👻",
  "Just copy whatever El Salvador is doing.",
  "Yes, you coward.",
  "Do it, for Sminem. 🫡",
  "Nah 👎",
  "Not today.",
  "*laughs menacingly* 😈",
  "Hmmmm, idk. Ask again.",
  "Hard no. ❌",
  "Depends on how poor you are.",
  "The spirits are ambivalent today. 🌫️",
  "Nah. Keep the money.",
  "No. Stop asking.",
  "Not today, but come back tomorrow.",
  "Absolutely not.",
  "One Bogdanov says 'Yes', the other says 'No'. 👯",
  "Forget about the chart and go outside. 🌳",
  "The market will crash. With. No. Survivors. 💀",
  "Just HODL for now. No more, no less. 💎",
  "Wait a bit more.",
  "Not yet.",
  "I'm still thinking. Ask me again. 🤔",
  "Give it a day.",
  "Go all in with your granny's inheritance! 👵",
  "YES! Rob a bank or get a big fat loan! 🏦",
  "Sleep on it. 😴",
  "I'm tired, boss. 😮‍💨",
  "Wait for a duller day.",
  "The Bogdanovs are gonna dump it, so wait.",
  "Ask again. I blinked. 👁️",
  "The ball is on break. 🎱",
  "*inaudible whispers* 🤫",
  "I see a candle. Or a fire... 🕯️",
  "Ask your group chat. 💬",
  "Only fools analyze charts. Trust your instincts.",
  "Vibes only. Numbers are for delusional schizos. ✨",
  "Schizomaxx and go all in! 🚀",
  "Divine revelation: don't buy. 🙏",
  "The remnants of Genghis Khan in your DNA say yes. ⚔️",
  "Are you really that desparate?",
  "Depends. Can you HODL 3 more years?",
  "AaAAaaaaAarrrghhhh 🫨",
  "Check again in four minutes. ⏱️",
  "No, keep your money. Otherwise, your government has nothing to gnaw upon.",
  "Maybe...do it...no, don't. 🤷",
  "In a few weeks, we're gonna mOOoOOoooooN! 🌕",
  "Holy duck! Buy it! 🦆",
  "What would you have done 5 years ago?",
  "Touch grass, then buy. 🌱",
  "Buy it before the boomers find out. 👴",
  "Your landlord is gonna love this bet. 🏚️",
  "Yes, but only if your wife's boyfriend approves. 🫣",
  "Ramen-for-a-month-maxxing starts today. 🍜",
  "Financially ruin yourself in style. 💅",
  "This is not financial advice, it's financial vibes. 🧿",
  "WAGMI, probably. 🤝",
  "Ser, this is a casino. 🎰",
  "NGMI if you don't. 💀",
  "Bears are coping, buy. 🐻‍❄️",
  "Sell your kidneys, buy BTC. 🫘",
  "Even your ex would buy this dip. 💔",
  "Laser eyes engaged. 🟠👀",
  "Just dump your ETF and ascend. 📈",
  "The Fed is printing, you're not. Buy. 🖨️",
  "Boomer generational wealth transfer? Yes. 🧓",
  "Do it, the vibes are immaculate. ✨",
  "No cap, this is bullish. 🧢",
  "It's giving... generational wealth. 💰",
  "Your cousin in Serbia already did. 🇷🇸",
  "Buy high, panic, and post about it on X. 🐦",
  "Yes, but say a prayer to Saylor first. 🕯️",
  "Not until your horoscope aligns. ♏",
  "Guaranteed rug, buy anyway. 🧶",
  "Yes. Source: 3 schizos and a raccoon. 🦝",
  "Self-custody or it never happened. 🔑",
  "Not your keys, not your vibes. 🗝️",
  "me when someone asks me if they should buy bitcoin: yes",
  "Yes. Inflation is eating your salary for breakfast. 🍳",
  "Go touch a chart, then decide. 📊",
  "Do it before your mom asks what crypto is. 👩",
  "This is the way. 🛸",
  "Hodl till it hurts, then hodl more. 💎🙌",
  "Bought the top? Same. Do it again. 🤡",
  "Your future self called and side 'DO IT!'. 📞",
  "Only if you promise not to check the price every 4 seconds. 👁️👁️",
  "Yes, but delete the app so you don't paper-hand. 📵",
  "Bear market? Skill issue. Buy. 🐂",
  "You only live once, and fiat is fake. 🧾",
  "Buy it, your therapist can afford it. 🛋️",
  "FOMO is a signal. Buy. 🏃",
  "Lambo or Ramen, either way: yes. 🏎️",
  "The aliens are buying, join them. 👽",
  "Ask Sminem, he already knows. 🗿",
  "Yes, but don't tell your taxman. 🤫",
  "Bro, the whip is cracking. Buy it. 🐎",
  "No. Invest in yourself, buy a gym membership. 🏋️",
  "Sell everything and buy a boat instead. ⛵",
  "Put it all in dog coin. Trust me, bro. 🐕",
  "'Holy shit, it's so over. Panic-sell everything!' - Warren Buffet",
  "Wait for the next halving, then panic. 🧊",
  "Buy now, cry later. Or cry now, buy later. 🤷",
];

const THRESHOLD = 1400;
const DECAY = 220;
const REVEAL_MS = 1200;
const REVEAL_MS_STILL = 280;
const priceEl = document.getElementById("price");
const oracle = document.getElementById("oracle");
const verdictEl = document.getElementById("verdict");
const blot = document.getElementById("blot");
const ripples = document.getElementById("ripples");
const sparks = document.getElementById("sparks");
const sparkCtx = sparks.getContext("2d");

const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
let reduce = motionQuery.matches;
motionQuery.addEventListener("change", (event) => {
  reduce = event.matches;
  if (reduce) particles.length = 0;
});

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

let lastAnswer = -1;
const particles = [];
const MAX_PARTICLES = 90;
let emitCarry = 0;
let rubX = 0;
let rubY = 0;

function pickAnswer() {
  let index = Math.floor(Math.random() * ANSWERS.length);
  if (index === lastAnswer) index = (index + 1) % ANSWERS.length;
  lastAnswer = index;
  return ANSWERS[index];
}

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function spawnParticle(intensity, x, y) {
  const kind = Math.random() < 0.42 ? "star" : "dot";
  const burst = 0.55 + intensity * 0.9;
  const angle = Math.random() * Math.PI * 2;
  const speed = rand(18, 55 + intensity * 90) * burst;
  particles.push({
    kind,
    x: x + rand(-8, 8),
    y: y + rand(-8, 8),
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed - rand(12, 40 + intensity * 50),
    life: 1,
    decay: rand(0.55, 1.15) * (0.85 + intensity * 0.55),
    size: kind === "star" ? rand(7, 14 + intensity * 10) : rand(2.8, 5.5 + intensity * 4.5),
    spin: rand(-4, 4),
    rot: Math.random() * Math.PI,
    twinkle: rand(4, 11),
    hue: Math.random() < 0.55 ? 42 : Math.random() < 0.5 ? 28 : 55,
  });
  if (particles.length > MAX_PARTICLES) particles.shift();
}

function emitSparks(dt, intensity, active, x, y) {
  if (reduce || !active || intensity <= 0) return;
  const rate = 8 + intensity * 55;
  emitCarry += rate * dt;
  while (emitCarry >= 1) {
    spawnParticle(intensity, x, y);
    emitCarry -= 1;
  }
}

function drawStar(ctx, x, y, spikes, outer, inner, rot) {
  let rotAngle = (Math.PI / 2) * 3 + rot;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(x, y - outer);
  for (let i = 0; i < spikes; i += 1) {
    ctx.lineTo(x + Math.cos(rotAngle) * outer, y + Math.sin(rotAngle) * outer);
    rotAngle += step;
    ctx.lineTo(x + Math.cos(rotAngle) * inner, y + Math.sin(rotAngle) * inner);
    rotAngle += step;
  }
  ctx.closePath();
  ctx.fill();
}

function paintSparks(dt) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const size = Math.max(1, Math.round(geo.w * dpr));
  if (sparks.width !== size || sparks.height !== size) {
    sparks.width = size;
    sparks.height = size;
  }

  sparkCtx.setTransform(1, 0, 0, 1, 0, 0);
  sparkCtx.clearRect(0, 0, sparks.width, sparks.height);
  if (reduce || particles.length === 0) return;

  sparkCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  for (let i = particles.length - 1; i >= 0; i -= 1) {
    const p = particles[i];
    p.life -= p.decay * dt;
    if (p.life <= 0) {
      particles.splice(i, 1);
      continue;
    }

    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= 0.985;
    p.vy *= 0.985;
    p.vy -= 18 * dt;
    p.rot += p.spin * dt;

    const alpha = Math.max(0, Math.min(1, p.life));
    const twinkle = 0.65 + 0.35 * Math.sin(performance.now() * 0.001 * p.twinkle + p.rot);
    sparkCtx.globalAlpha = alpha * twinkle;

    if (p.kind === "star") {
      sparkCtx.fillStyle = `hsl(${p.hue} 95% 72%)`;
      sparkCtx.shadowColor = `hsla(${p.hue} 100% 70% / 0.85)`;
      sparkCtx.shadowBlur = 16;
      drawStar(sparkCtx, p.x, p.y, 4, p.size, p.size * 0.38, p.rot);
      sparkCtx.shadowBlur = 0;
      sparkCtx.fillStyle = "rgb(255 252 245)";
      drawStar(sparkCtx, p.x, p.y, 4, p.size * 0.45, p.size * 0.16, p.rot);
    } else {
      const glow = sparkCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.4);
      glow.addColorStop(0, `hsla(${p.hue} 100% 88% / 1)`);
      glow.addColorStop(0.45, `hsla(${p.hue} 95% 70% / 0.55)`);
      glow.addColorStop(1, `hsla(${p.hue} 90% 60% / 0)`);
      sparkCtx.fillStyle = glow;
      sparkCtx.beginPath();
      sparkCtx.arc(p.x, p.y, p.size * 2.4, 0, Math.PI * 2);
      sparkCtx.fill();
    }
  }
  sparkCtx.globalAlpha = 1;
}

async function loadPrice() {
  try {
    const response = await fetch("https://api.coinbase.com/v2/prices/BTC-USD/spot", {
      cache: "no-store",
    });
    if (!response.ok) throw new Error("price");
    const payload = await response.json();
    const amount = Number(payload.data.amount);
    if (!Number.isFinite(amount)) throw new Error("price");
    priceEl.textContent = money.format(amount);
  } catch {
    priceEl.textContent = "price went quiet";
  }
}

const geo = { w: 0, h: 0, cx: 0, cy: 0, r: 0 };

let state = "idle";
let energy = 0;
let rubbing = false;
let keyRubbing = false;
let keyAngle = 0;
let lastX = 0;
let lastY = 0;
let verdictShown = false;
let lastFrame = 0;

function resize() {
  const rect = oracle.getBoundingClientRect();
  geo.w = Math.max(1, rect.width);
  geo.h = Math.max(1, rect.height);
  geo.cx = geo.w / 2;
  geo.cy = geo.h / 2;
  geo.r = Math.min(geo.w, geo.h) / 2;
}

function inBall(x, y, slack = 1) {
  const dx = x - geo.cx;
  const dy = y - geo.cy;
  const limit = geo.r * slack;
  return dx * dx + dy * dy <= limit * limit;
}

function localPoint(event) {
  const rect = oracle.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

function placeBlot(x, y) {
  rubX = x;
  rubY = y;
  blot.style.left = `${(x / geo.w) * 100}%`;
  blot.style.top = `${(y / geo.h) * 100}%`;
  blot.style.opacity = "0.95";
}

function trace(x, y) {
  const dist = Math.hypot(x - lastX, y - lastY);
  if (dist > 520) {
    lastX = x;
    lastY = y;
    return 0;
  }
  placeBlot(x, y);
  lastX = x;
  lastY = y;
  return dist;
}

function burstAt(x, y, count, intensity) {
  if (reduce) return;
  for (let i = 0; i < count; i += 1) spawnParticle(intensity, x, y);
}

function pulseRipple() {
  if (reduce) return;
  const ring = document.createElement("span");
  ring.className = "ripple";
  ripples.appendChild(ring);
  ring.addEventListener(
    "animationend",
    () => {
      ring.remove();
    },
    { once: true },
  );
}

function clearRipples() {
  ripples.replaceChildren();
}

function clearVerdict() {
  verdictEl.classList.remove("is-in");
  verdictEl.textContent = "";
  verdictShown = false;
  oracle.setAttribute("aria-disabled", "false");
  state = "idle";
  energy = 0;
  clearRipples();
}

function showVerdict() {
  if (verdictShown) return;
  verdictShown = true;
  verdictEl.textContent = pickAnswer();
  verdictEl.classList.add("is-in");
}

function beginReveal(now) {
  if (state !== "idle") return;
  state = "reveal";
  rubbing = false;
  keyRubbing = false;
  oracle.classList.remove("is-rubbing");
  blot.style.opacity = "0";
  energy = THRESHOLD;
  verdictShown = false;
  oracle.setAttribute("aria-disabled", "true");
  burstAt(geo.cx, geo.cy, 28, 1);
  clearRipples();
  pulseRipple();
  const duration = reduce ? REVEAL_MS_STILL : REVEAL_MS;
  if (!reduce) {
    window.setTimeout(() => {
      if (state === "reveal") pulseRipple();
    }, 220);
    window.setTimeout(() => {
      if (state === "reveal") pulseRipple();
    }, 440);
    window.setTimeout(() => {
      if (state === "reveal") pulseRipple();
    }, 680);
  }
  window.setTimeout(() => {
    if (state !== "reveal") return;
    showVerdict();
  }, duration * 0.7);
  window.setTimeout(() => {
    if (state !== "reveal") return;
    state = "answered";
    energy = 0;
    oracle.setAttribute("aria-disabled", "false");
  }, duration);
}

function charge(dist, now) {
  if (state !== "idle" || dist <= 0) return;
  energy += dist;
  const intensity = Math.min(1, Math.max(0.12, energy / THRESHOLD));
  const extra = Math.min(8, Math.floor(dist / 18));
  if (extra > 0) burstAt(rubX, rubY, extra, intensity);
  if (energy >= THRESHOLD) beginReveal(now);
}

function onPointerDown(event) {
  if (event.button != null && event.button !== 0) return;
  if (state === "reveal") return;
  const point = localPoint(event);
  if (!inBall(point.x, point.y, 1.05)) return;
  if (state === "answered") clearVerdict();
  rubbing = true;
  oracle.classList.add("is-rubbing");
  lastX = point.x;
  lastY = point.y;
  placeBlot(point.x, point.y);
  burstAt(point.x, point.y, 6, Math.max(0.15, energy / THRESHOLD));
  try {
    oracle.setPointerCapture(event.pointerId);
  } catch {
    /* The pointer can already be gone. The rub still counts. */
  }
}

function onPointerMove(event) {
  const point = localPoint(event);
  const hot = inBall(point.x, point.y, 1.08);
  oracle.classList.toggle("is-hot", hot && !rubbing);
  if (!rubbing || state !== "idle") return;
  if (!inBall(point.x, point.y, 1.28)) return;
  charge(trace(point.x, point.y), performance.now());
}

function onPointerUp() {
  rubbing = false;
  oracle.classList.remove("is-rubbing");
  if (!keyRubbing) blot.style.opacity = "0";
}

oracle.addEventListener("pointerdown", onPointerDown);
oracle.addEventListener("pointermove", onPointerMove);
oracle.addEventListener("pointerup", onPointerUp);
oracle.addEventListener("pointercancel", onPointerUp);

oracle.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  event.preventDefault();
  if (event.repeat || state === "reveal") return;
  if (state === "answered") clearVerdict();
  keyRubbing = true;
  oracle.classList.add("is-rubbing");
  const orbit = geo.r * 0.62;
  lastX = geo.cx + Math.cos(keyAngle) * orbit;
  lastY = geo.cy + Math.sin(keyAngle) * orbit * 0.72;
  placeBlot(lastX, lastY);
  burstAt(lastX, lastY, 6, Math.max(0.15, energy / THRESHOLD));
});

oracle.addEventListener("keyup", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  keyRubbing = false;
  oracle.classList.remove("is-rubbing");
});

oracle.addEventListener("blur", () => {
  keyRubbing = false;
  rubbing = false;
  oracle.classList.remove("is-rubbing");
});

function paintWarmth() {
  const warmth = state === "reveal" ? 1 : Math.min(1, energy / THRESHOLD);
  oracle.style.setProperty("--warmth", warmth.toFixed(3));
}

function frame(now) {
  const dt = Math.min(0.05, lastFrame ? (now - lastFrame) / 1000 : 0.016);
  lastFrame = now;

  if (keyRubbing && state === "idle") {
    keyAngle += 2.6 * dt;
    const orbit = geo.r * 0.62;
    const x = geo.cx + Math.cos(keyAngle) * orbit;
    const y = geo.cy + Math.sin(keyAngle) * orbit * 0.72;
    charge(trace(x, y), now);
  }

  if (!rubbing && !keyRubbing && state === "idle") {
    energy = Math.max(0, energy - DECAY * dt);
  }

  const active = (rubbing || keyRubbing) && state === "idle";
  const intensity =
    state === "reveal" ? 1 : Math.min(1, Math.max(active ? 0.12 : 0, energy / THRESHOLD));
  emitSparks(dt, intensity, active || state === "reveal", rubX || geo.cx, rubY || geo.cy * 0.7);
  paintSparks(dt);
  paintWarmth();
  requestAnimationFrame(frame);
}

resize();
new ResizeObserver(resize).observe(oracle);
document.fonts.load('500 34px "Shantell Sans"').catch(() => {});
loadPrice();
setInterval(loadPrice, 30000);
requestAnimationFrame(frame);
