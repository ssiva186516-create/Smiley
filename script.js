const artboard = document.getElementById("artboard");
const ctx = artboard.getContext("2d");

const modePen = document.getElementById("mode-pen");
const modeErase = document.getElementById("mode-erase");
const dots = document.querySelectorAll(".dot");
const sizeBtns = document.querySelectorAll(".size-btn");
const drawSmileyBtn = document.getElementById("draw-smiley");
const clearPadBtn = document.getElementById("clear-pad");
const downloadPadBtn = document.getElementById("download-pad");
const indicator = document.getElementById("ink-indicator");

let sketching = false;
let mode = "pen";
let inkColor = "#c8553d";
let strokeWidth = 6;

function clearSheet() {
  ctx.fillStyle = "#fffdf8";
  ctx.fillRect(0, 0, artboard.width, artboard.height);
}

function renderSmiley() {
  const cx = artboard.width / 2;
  const cy = artboard.height / 2;
  const r = 132;

  // Warm sun-gold circular face using arc()
  const fillGrad = ctx.createRadialGradient(cx - 32, cy - 38, 18, cx, cy, r);
  fillGrad.addColorStop(0, "#fde68a");
  fillGrad.addColorStop(0.65, "#fbbf24");
  fillGrad.addColorStop(1, "#f59e0b");

  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = fillGrad;
  ctx.fill();
  ctx.lineWidth = 4.5;
  ctx.strokeStyle = "#78350f";
  ctx.stroke();

  // Soft blush circles
  ctx.fillStyle = "rgba(200, 85, 61, 0.25)";
  ctx.beginPath();
  ctx.arc(cx - 66, cy + 16, 20, 0, Math.PI * 2);
  ctx.arc(cx + 66, cy + 16, 20, 0, Math.PI * 2);
  ctx.fill();

  // Eyes with highlights
  [cx - 46, cx + 46].forEach((x) => {
    ctx.beginPath();
    ctx.arc(x, cy - 34, 15, 0, Math.PI * 2);
    ctx.fillStyle = "#241f1c";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x - 4, cy - 39, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
  });

  // Small triangular-rounded nose
  ctx.beginPath();
  ctx.arc(cx, cy + 4, 6.5, 0, Math.PI * 2);
  ctx.fillStyle = "#b45309";
  ctx.fill();

  // Joyful wide smile using arc()
  ctx.beginPath();
  ctx.arc(cx, cy + 14, 68, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.lineWidth = 7.5;
  ctx.lineCap = "round";
  ctx.strokeStyle = "#241f1c";
  ctx.stroke();
}

function getPos(e) {
  const rect = artboard.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (artboard.width / rect.width),
    y: (e.clientY - rect.top) * (artboard.height / rect.height),
  };
}

function updateIndicator() {
  indicator.textContent = `${mode === "erase" ? "Eraser" : "Pen"} â€¢ ${strokeWidth}px`;
}

artboard.addEventListener("pointerdown", (e) => {
  sketching = true;
  const p = getPos(e);
  ctx.beginPath();
  ctx.moveTo(p.x, p.y);
});

artboard.addEventListener("pointermove", (e) => {
  if (!sketching) return;
  const p = getPos(e);
  ctx.lineTo(p.x, p.y);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = mode === "erase" ? strokeWidth * 2.5 : strokeWidth;
  ctx.strokeStyle = mode === "erase" ? "#fffdf8" : inkColor;
  ctx.stroke();
});

window.addEventListener("pointerup", () => {
  if (!sketching) return;
  sketching = false;
  ctx.closePath();
});

modePen.addEventListener("click", () => {
  mode = "pen";
  modePen.classList.add("active");
  modeErase.classList.remove("active");
  updateIndicator();
});

modeErase.addEventListener("click", () => {
  mode = "erase";
  modeErase.classList.add("active");
  modePen.classList.remove("active");
  updateIndicator();
});

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    dots.forEach((d) => d.classList.remove("active"));
    dot.classList.add("active");
    inkColor = dot.dataset.ink;
    mode = "pen";
    modePen.classList.add("active");
    modeErase.classList.remove("active");
    updateIndicator();
  });
});

sizeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    sizeBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    strokeWidth = Number(btn.dataset.size);
    updateIndicator();
  });
});

drawSmileyBtn.addEventListener("click", renderSmiley);
clearPadBtn.addEventListener("click", clearSheet);
downloadPadBtn.addEventListener("click", () => {
  const a = document.createElement("a");
  a.download = "atelier-smiley-sketch.png";
  a.href = artboard.toDataURL("image/png");
  a.click();
});

clearSheet();
renderSmiley();
