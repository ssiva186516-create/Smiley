# Ex07 Smiley Drawing using HTML5 Canvas
## Date: 04-12-2026

## AIM:
To design a web application to draw a smiley face and interactive sketches using HTML5 Canvas and JavaScript.

## DESIGN STEPS:

### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face and freehand sketches.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose, smiling mouth, and interactive sketch tools.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM

### index.html
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AtelierPad â€” HTML5 Canvas Smiley &amp; Sketch</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700&family=DM+Sans:wght@500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="atelier-shell">
    <aside class="sidebar" aria-label="Sketch controls">
      <div class="brand">
        <span class="kicker">EX.07 CANVAS</span>
        <h1>AtelierPad</h1>
        <p>Smiley Graphics &amp; Freehand Sketch</p>
      </div>

      <div class="panel-block">
        <h2>Mode</h2>
        <div class="mode-row">
          <button id="mode-pen" class="pill-btn active" type="button">Pen</button>
          <button id="mode-erase" class="pill-btn" type="button">Erase</button>
        </div>
      </div>

      <div class="panel-block">
        <h2>Ink Palette</h2>
        <div class="palette">
          <button class="dot active" data-ink="#c8553d" style="--ink:#c8553d" title="Terracotta" type="button"></button>
          <button class="dot" data-ink="#2d6a4f" style="--ink:#2d6a4f" title="Forest Green" type="button"></button>
          <button class="dot" data-ink="#1d4ed8" style="--ink:#1d4ed8" title="Ultramarine" type="button"></button>
          <button class="dot" data-ink="#d97706" style="--ink:#d97706" title="Ochre" type="button"></button>
          <button class="dot" data-ink="#9333ea" style="--ink:#9333ea" title="Plum" type="button"></button>
          <button class="dot" data-ink="#1f2937" style="--ink:#1f2937" title="Charcoal" type="button"></button>
        </div>
      </div>

      <div class="panel-block">
        <h2>Stroke Width</h2>
        <div class="size-row">
          <button class="size-btn" data-size="3" type="button">Fine</button>
          <button class="size-btn active" data-size="6" type="button">Medium</button>
          <button class="size-btn" data-size="12" type="button">Bold</button>
        </div>
      </div>

      <div class="panel-block actions">
        <button id="draw-smiley" class="cta-btn" type="button">Draw Smiley</button>
        <button id="clear-pad" class="ghost-btn" type="button">Clear Sheet</button>
        <button id="download-pad" class="ghost-btn" type="button">Download PNG</button>
      </div>
    </aside>

    <main class="board-wrap">
      <div class="board-frame">
        <canvas id="artboard" width="720" height="480"></canvas>
      </div>
      <div class="board-caption">
        <span>HTML5 Canvas <code>arc()</code> Smiley + Interactive Sketching</span>
        <span id="ink-indicator">Pen &bull; 6px</span>
      </div>
    </main>
  </div>

  <script src="script.js"></script>
</body>
</html>
```

### style.css
```css
:root {
  --paper: #f6f0e4;
  --card: #fffdf9;
  --ink: #241f1c;
  --muted: #6c6258;
  --terracotta: #c8553d;
  --terracotta-dark: #a8422d;
  --forest: #2d6a4f;
  --border: #e3d8c6;
}

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: "DM Sans", system-ui, sans-serif;
  min-height: 100vh;
  background: var(--paper);
  color: var(--ink);
  display: grid;
  place-items: center;
  padding: 1.5rem;
}

.atelier-shell {
  width: min(100%, 1020px);
  display: grid;
  grid-template-columns: 245px 1fr;
  gap: 1.4rem;
  align-items: start;
}

.sidebar {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 1.35rem;
  box-shadow: 0 14px 36px rgba(36, 31, 28, 0.08);
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.kicker {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--forest);
}

.brand h1 {
  font-family: "Fraunces", Georgia, serif;
  font-size: 1.7rem;
  line-height: 1.15;
  margin: 0.2rem 0;
}

.brand p {
  font-size: 0.84rem;
  color: var(--muted);
}

.panel-block h2 {
  font-size: 0.76rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--muted);
  margin-bottom: 0.55rem;
}

.mode-row,
.size-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.5rem;
}

.size-row {
  grid-template-columns: repeat(3, 1fr);
}

.pill-btn,
.size-btn {
  padding: 0.48rem 0.5rem;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
}

.pill-btn.active,
.size-btn.active {
  background: var(--forest);
  color: #fff;
  border-color: transparent;
}

.palette {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 0.45rem;
}

.dot {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid transparent;
  background: var(--ink);
  cursor: pointer;
  transition: transform 0.12s ease;
}

.dot.active {
  border-color: var(--ink);
  box-shadow: 0 0 0 2px #fff inset;
  transform: scale(1.12);
}

.actions {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  padding-top: 0.3rem;
  border-top: 1px solid var(--border);
}

.cta-btn,
.ghost-btn {
  padding: 0.65rem 0.9rem;
  border-radius: 11px;
  font: inherit;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
}

.cta-btn {
  background: var(--terracotta);
  color: #fff;
  border: none;
}

.cta-btn:hover {
  background: var(--terracotta-dark);
}

.ghost-btn {
  background: var(--paper);
  color: var(--ink);
  border: 1px solid var(--border);
}

.ghost-btn:hover {
  background: #ede4d3;
}

.board-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.board-frame {
  background: #ffffff;
  border: 2px solid var(--border);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 18px 40px rgba(36, 31, 28, 0.1);
}

#artboard {
  display: block;
  width: 100%;
  height: auto;
  cursor: crosshair;
  touch-action: none;
}

.board-caption {
  display: flex;
  justify-content: space-between;
  font-size: 0.82rem;
  color: var(--muted);
  padding: 0 0.25rem;
}

@media (max-width: 820px) {
  .atelier-shell {
    grid-template-columns: 1fr;
  }
}
```

### script.js
```javascript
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
```

## OUTPUT

![Smiley and Sketch Output](output.png)

## RESULT
Thus the program for creating Smiley and interactive sketch drawing using HTML5 Canvas graphics is successfully executed.
