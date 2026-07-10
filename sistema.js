// ---------- Scroll flow: dots navigation ----------
const scrollEl = document.getElementById("flowScroll");
const steps = Array.from(document.querySelectorAll(".flow-full"));
const dots = Array.from(document.querySelectorAll(".flow-dot"));

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const i = parseInt(dot.dataset.i, 10);
    steps[i].scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const i = steps.indexOf(entry.target);
        dots.forEach((d) => d.classList.remove("active"));
        if (dots[i]) dots[i].classList.add("active");
      }
    });
  },
  { root: scrollEl, threshold: 0.6 }
);
steps.forEach((s) => io.observe(s));

// ---------- Canvas animations ----------
const PALETTE = ["#e8623c", "#f2efe9", "#8f8b83", "#5c5850"];

function setupCanvas(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  function resize() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
  }
  resize();
  window.addEventListener("resize", resize);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  return ctx;
}

function animBars(canvas) {
  const ctx = setupCanvas(canvas);
  const N = 46;
  let phase = 0;
  function frame() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    ctx.clearRect(0, 0, w, h);
    const barW = w / N;
    for (let i = 0; i < N; i++) {
      const t = i / N;
      const v = Math.abs(Math.sin(phase * 0.05 + t * 10)) * 0.6 + Math.abs(Math.sin(phase * 0.13 + t * 22)) * 0.4;
      const bh = v * h * 0.7 + h * 0.03;
      ctx.fillStyle = i % 7 === 0 ? "#e8623c" : "rgba(242,239,233,0.55)";
      ctx.fillRect(i * barW + barW * 0.2, (h - bh) / 2, barW * 0.6, bh);
    }
    phase += 1;
    requestAnimationFrame(frame);
  }
  frame();
}

function animBands(canvas) {
  const ctx = setupCanvas(canvas);
  let phase = 0;
  const bands = [
    { label: "GRAVES", color: "#5b8def", speed: 0.03, rows: 5 },
    { label: "MÉDIOS", color: "#e8623c", speed: 0.05, rows: 5 },
    { label: "AGUDOS", color: "#f2efe9", speed: 0.08, rows: 5 },
  ];
  function frame() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    ctx.clearRect(0, 0, w, h);
    const bandH = h / bands.length;
    bands.forEach((band, bi) => {
      const N = 24;
      for (let i = 0; i < N; i++) {
        const t = i / N;
        const v = Math.abs(Math.sin(phase * band.speed + t * 14 + bi));
        const barW = w / N;
        const bh = v * bandH * 0.5 + 4;
        ctx.fillStyle = band.color;
        ctx.globalAlpha = 0.35 + v * 0.5;
        ctx.fillRect(i * barW + barW * 0.15, bandH * bi + (bandH - bh) / 2, barW * 0.7, bh);
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = "rgba(242,239,233,0.4)";
      ctx.font = "10px Helvetica, Arial, sans-serif";
      ctx.fillText(band.label, 6, bandH * bi + 14);
    });
    phase += 1;
    requestAnimationFrame(frame);
  }
  frame();
}

function animMorph(canvas) {
  const ctx = setupCanvas(canvas);
  const N = 30;
  let t = 0;
  function frame() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    ctx.clearRect(0, 0, w, h);
    const cycle = (Math.sin(t * 0.02) + 1) / 2; // 0 = bars, 1 = circles
    for (let i = 0; i < N; i++) {
      const ft = i / N;
      const barX = ft * w;
      const barY = h * 0.5;
      const angle = ft * Math.PI * 2 + t * 0.01;
      const radius = Math.min(w, h) * 0.32;
      const circX = w / 2 + Math.cos(angle) * radius;
      const circY = h / 2 + Math.sin(angle) * radius;
      const x = barX + (circX - barX) * cycle;
      const y = barY + (circY - barY) * cycle;
      const size = 4 + Math.abs(Math.sin(t * 0.04 + i)) * 6;
      ctx.beginPath();
      ctx.fillStyle = i % 5 === 0 ? "#e8623c" : "rgba(242,239,233,0.7)";
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
    t += 1;
    requestAnimationFrame(frame);
  }
  frame();
}

function animBlobs(canvas) {
  const ctx = setupCanvas(canvas);
  const blobs = [
    { x: 0.3, y: 0.35, r: 0.28, color: "232,98,60", sx: 0.0007, sy: 0.0005, phase: 0 },
    { x: 0.65, y: 0.55, r: 0.24, color: "91,141,239", sx: 0.0005, sy: 0.0008, phase: 2 },
    { x: 0.5, y: 0.7, r: 0.22, color: "242,239,233", sx: 0.0006, sy: 0.0004, phase: 4 },
  ];
  let t = 0;
  function frame() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#0a0a0a";
    ctx.fillRect(0, 0, w, h);
    blobs.forEach((b) => {
      const cx = (b.x + Math.sin(t * b.sx + b.phase) * 0.12) * w;
      const cy = (b.y + Math.cos(t * b.sy + b.phase) * 0.12) * h;
      const r = b.r * Math.min(w, h);
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      grad.addColorStop(0, `rgba(${b.color},0.55)`);
      grad.addColorStop(1, `rgba(${b.color},0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
    t += 1;
    requestAnimationFrame(frame);
  }
  frame();
}

function animReveal(canvas) {
  const ctx = setupCanvas(canvas);
  const img = new Image();
  img.src = "assets/img/clarice.png";
  let t = 0;
  let loaded = false;
  img.onload = () => { loaded = true; };

  function frame() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#1a1a1a";
    ctx.fillRect(0, 0, w, h);

    if (loaded) {
      const cycle = (t % 260) / 260; // 0 -> 1 -> hold -> repeat
      const progress = Math.min(cycle * 1.4, 1);

      const imgRatio = img.width / img.height;
      const boxW = w * 0.6, boxH = boxW / imgRatio;
      const ix = (w - boxW) / 2, iy = (h - boxH) / 2;

      ctx.save();
      ctx.beginPath();
      const maxR = Math.hypot(boxW, boxH) * 0.7;
      const nPoints = 6;
      for (let p = 0; p < nPoints; p++) {
        const seed = p * 137.5;
        const px = ix + boxW * (0.15 + 0.7 * ((Math.sin(seed) + 1) / 2));
        const py = iy + boxH * (0.15 + 0.7 * ((Math.cos(seed * 1.3) + 1) / 2));
        const r = maxR * progress * (0.5 + 0.5 * Math.sin(seed * 2));
        ctx.moveTo(px + r, py);
        ctx.arc(px, py, Math.max(r, 0), 0, Math.PI * 2);
      }
      ctx.clip();
      ctx.drawImage(img, ix, iy, boxW, boxH);
      ctx.restore();

      ctx.strokeStyle = "rgba(242,239,233,0.15)";
      ctx.strokeRect(ix, iy, boxW, boxH);
    }
    t += 1;
    requestAnimationFrame(frame);
  }
  frame();
}

const ANIMS = { bars: animBars, bands: animBands, morph: animMorph, blobs: animBlobs, reveal: animReveal };

document.querySelectorAll("canvas[data-anim]").forEach((canvas) => {
  const kind = canvas.dataset.anim;
  if (ANIMS[kind]) ANIMS[kind](canvas);
});
