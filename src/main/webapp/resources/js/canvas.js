const CANVAS_WIDTH = 1024;
const CANVAS_HEIGHT = 1024;
const SCALE = 85;

let canvas, ctx;

document.addEventListener("DOMContentLoaded", () => {
  window.redrawGraph();
});

window.redrawGraph = function() {
  canvas = document.getElementById("canvas");

  if (!canvas) return;

  ctx = canvas.getContext("2d");

  canvas.width = CANVAS_WIDTH;
  canvas.height = CANVAS_HEIGHT;

  setupClickListener(canvas);

  const style = getComputedStyle(canvas);
  const colors = {
    primary: style.getPropertyValue("--primary-color").trim() || '#3B82F6',
    primary_transparent: (style.getPropertyValue("--primary-color").trim() || '#3B82F6') + "33",
    bg: style.getPropertyValue("--surface-card").trim() || '#ffffff',
    text: style.getPropertyValue("--text-color").trim() || '#495057',
    axis: style.getPropertyValue("--text-color-secondary").trim() || '#6c757d'
  };

  let rInput = document.getElementById('coordinatesForm:r-input');
  let r = rInput ? parseFloat(rInput.value.replace(',', '.')) : NaN;

  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  drawRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT, colors.bg);

  drawGrid(colors);

  if (!isNaN(r) && r > 0) {
    drawAreas(r, colors);
  } else {
    ctx.fillStyle = colors.text;
    ctx.font = "40px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Please enter R", CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 - 100);
  }

  if (window.serverPoints && Array.isArray(window.serverPoints)) {
    window.serverPoints.forEach(p => {
      if (!isNaN(r) && Math.abs(p.r - r) < 0.0000001) {
        drawPoint(p.x, p.y, p.hit);
      }
    });
  }
}

function setupClickListener(canvasElement) {
  canvasElement.onclick = function(e) {
    let rInput = document.getElementById('coordinatesForm:r-input');
    let rVal = rInput ? parseFloat(rInput.value.replace(',', '.')) : NaN;

    if (isNaN(rVal) || rVal <= 0) return;

    const rect = canvasElement.getBoundingClientRect();

    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const scaleX = CANVAS_WIDTH / rect.width;
    const scaleY = CANVAS_HEIGHT / rect.height;

    const internalX = clickX * scaleX;
    const internalY = clickY * scaleY;

    const mathX = (internalX - CANVAS_WIDTH / 2) / SCALE;
    const mathY = -(internalY - CANVAS_HEIGHT / 2) / SCALE;

    if (typeof sendClick === 'function') {
      sendClick([
        { name: 'x', value: mathX.toFixed(3) },
        { name: 'y', value: mathY.toFixed(3) }
      ]);
    }
  };
}


function drawGrid(colors) {
  const w = CANVAS_WIDTH;
  const h = CANVAS_HEIGHT;

  drawLine(w / 2, 0, w / 2, h, 3, colors.axis);
  drawLine(0, h / 2, w, h / 2, 3, colors.axis);

  drawTriangle(w / 2, 0, w / 2 - 10, 25, w / 2 + 10, 25, colors.axis);
  drawTriangle(w, h / 2, w - 25, h / 2 - 10, w - 25, h / 2 + 10, colors.axis);

  ctx.fillStyle = colors.text;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "24px monospace";

  for (let i = 1; i <= 5; i++) {
    let j = i * SCALE;

    drawLine(w / 2 + j, h / 2 - 5, w / 2 + j, h / 2 + 5, 2, colors.axis);
    drawText(i, w / 2 + j, h / 2 + 30, 24, colors.text);

    drawLine(w / 2 - j, h / 2 - 5, w / 2 - j, h / 2 + 5, 2, colors.axis);
    drawText(-i, w / 2 - j, h / 2 + 30, 24, colors.text);

    drawLine(w / 2 - 5, h / 2 - j, w / 2 + 5, h / 2 - j, 2, colors.axis);
    drawText(i, w / 2 - 30, h / 2 - j, 24, colors.text);

    drawLine(w / 2 - 5, h / 2 + j, w / 2 + 5, h / 2 + j, 2, colors.axis);
    drawText(-i, w / 2 - 30, h / 2 + j, 24, colors.text);
  }
}

function drawAreas(r, colors) {
  const w = CANVAS_WIDTH;
  const h = CANVAS_HEIGHT;
  const rPx = r * SCALE;

  ctx.fillStyle = colors.primary_transparent;

  ctx.beginPath();
  ctx.moveTo(w / 2, h / 2);
  ctx.arc(w / 2, h / 2, rPx / 2, Math.PI, 1.5 * Math.PI);
  ctx.fill();

  drawRect(w / 2 - rPx, h / 2, rPx, rPx / 2, colors.primary_transparent);

  drawTriangle(w / 2, h / 2, w / 2 + rPx, h / 2, w / 2, h / 2 + rPx / 2, colors.primary_transparent);
}

function drawPoint(x, y, hit) {
  const w = CANVAS_WIDTH;
  const h = CANVAS_HEIGHT;
  const px = w / 2 + x * SCALE;
  const py = h / 2 - y * SCALE;

  ctx.beginPath();
  ctx.arc(px, py, 7, 0, 2 * Math.PI);
  ctx.fillStyle = hit ? "#22c55e" : "#ef4444";
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawLine(x1, y1, x2, y2, w, color) {
  ctx.lineWidth = w;
  ctx.strokeStyle = color;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function drawRect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function drawTriangle(x1, y1, x2, y2, x3, y3, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.fill();
}

function drawText(text, x, y, size, color) {
  ctx.fillStyle = color;
  ctx.font = size + "px monospace";
  ctx.fillText(text, x, y);
}
