const canvas = document.getElementById("canvas")
const ctx = canvas.getContext("2d")

canvas.width = 1024
canvas.height = 1024
const scale = 85

function drawLine(fx, fy, tx, ty, w, color) {
  ctx.lineWidth = w
  ctx.strokeStyle = color

  ctx.beginPath()
  ctx.moveTo(fx, fy)
  ctx.lineTo(tx, ty)
  ctx.stroke()
}

function drawPoly(points, w, color) {
  ctx.lineWidth = w
  ctx.strokeStyle = color

  ctx.beginPath()
  ctx.moveTo(points[0][0], points[0][1])
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i][0], points[i][1])
  }
  ctx.stroke()
}

function drawTriangle(x1, y1, x2, y2, x3, y3, color) {
  ctx.fillStyle = color

  ctx.beginPath()
  ctx.moveTo(x1, y1)
  ctx.lineTo(x2, y2)
  ctx.lineTo(x3, y3)
  ctx.fill()
}

function drawRect(x, y, w, h, color) {
  ctx.fillStyle = color

  ctx.fillRect(x, y, w, h)
}

function drawArc(cx, cy, r, sa, ea, color) {
  ctx.fillStyle = color

  ctx.beginPath()
  ctx.lineTo(cx, cy)
  ctx.arc(cx, cy, r, sa, ea)
  ctx.fill()
}

function drawStrokeArc(cx, cy, r, sa, ea, w, color) {
  ctx.lineWidth = w
  ctx.strokeStyle = color

  ctx.beginPath()
  ctx.arc(cx, cy, r, sa, ea)
  ctx.stroke()
}

function drawText(text, x, y, fontsize) {
  ctx.font = `${fontsize}px monospace`

  ctx.fillText(text, x, y)
}
function drawCanvas(r) {

  const style = window.getComputedStyle(document.body)
  const colors = {
    primary: style.getPropertyValue("--pico-primary"),
    primary_transperent: style.getPropertyValue("--pico-primary") + "aa",
    bg: style.getPropertyValue("--pico-background-color"),
    text: style.getPropertyValue("--pico-color")
  }

  const w = canvas.width
  const h = canvas.height
  r *= scale

  drawRect(0, 0, w, h, colors.bg)

  drawLine(w / 2, 10, w / 2, h, 5, colors.text)
  drawLine(0, h / 2, w - 10, h / 2, 5, colors.text)

  drawTriangle(
    w / 2, 0,
    w / 2 - 15, 40,
    w / 2 + 15, 40,
    colors.text
  )
  drawTriangle(
    w, h / 2,
    w - 40, h / 2 - 15,
    w - 40, h / 2 + 15,
    colors.text
  )

  drawLine(
    w / 2 - 10, h / 2 + 10,
    w / 2 + 10, h / 2 - 10,
    5, colors.text
  )
  drawText("0", w / 2 - 35, h / 2 + 40, 30)

  for (let i = 1; i <= 5; i++) {
    let j = i * scale

    drawLine(
      w / 2 - 10, h / 2 - j,
      w / 2 + 10, h / 2 - j,
      5, colors.text
    )
    drawText(i, w / 2 + 15, h / 2 + 10 - j, 30)

    drawLine(
      w / 2 - 10, h / 2 + j,
      w / 2 + 10, h / 2 + j,
      5, colors.text
    )
    drawText(-i, w / 2 + 15, h / 2 + 10 + j, 30)

    drawLine(
      w / 2 - j, h / 2 + 10,
      w / 2 - j, h / 2 - 10,
      5, colors.text
    )
    drawText(-i, w / 2 - 10 - j, h / 2 - 25, 30)

    drawLine(
      w / 2 + j, h / 2 + 10,
      w / 2 + j, h / 2 - 10,
      5, colors.text
    )
    drawText(i, w / 2 - 10 + j, h / 2 - 25, 30)
  }

  drawArc(
    w / 2, h / 2, r / 2,
    Math.PI / 2, Math.PI,
    colors.primary_transperent
  )
  drawRect(
    w / 2, h / 2,
    -r, -r / 2,
    colors.primary_transperent
  )
  drawTriangle(
    w / 2, h / 2,
    w / 2 + r, h / 2,
    w / 2, (h - r) / 2,
    colors.primary_transperent
  )

  drawStrokeArc(
    w / 2, h / 2, r / 2,
    Math.PI / 2, Math.PI,
    10, colors.primary
  )
  drawPoly(
    [
      [w / 2 + r / 2 + 5, h / 2],
      [w / 2, h / 2],
      [w / 2 + r, h / 2],
      [w / 2, (h - r) / 2],
      [w / 2 - r, (h - r) / 2],
      [w / 2 - r, h / 2],
      [(w - r) / 2, h / 2]
    ],
    10, colors.primary
  )
}

export function addCanvasClickListener(fn) {
  canvas.addEventListener("click", e => {
    const r = canvas.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width * canvas.width - canvas.width / 2
    const y = (e.clientY - r.top) / r.height * canvas.height - canvas.height / 2
    fn(x / scale, -y / scale)
  })
}

export function drawPoint(x, y, hit) {
  console.log(`[drawPoint] Drawing point: X=${x}, Y=${y}, Hit=${hit}`);

  const canvasWidth = canvas.width;
  const canvasHeight = canvas.height;

  if (isNaN(x) || isNaN(y)) {
    console.error("[drawPoint] Invalid coordinates (NaN)");
    return;
  }

  const canvasX = x * scale + canvasWidth / 2;
  const canvasY = canvasHeight / 2 - y * scale;

  console.log(`[drawPoint] Canvas coords: X=${canvasX}, Y=${canvasY}`);

  if (canvasX < 0 || canvasX > canvasWidth || canvasY < 0 || canvasY > canvasHeight) {
    console.warn("[drawPoint] Point is outside of canvas boundaries. Check scale or R.");
  }


  const color = hit ? "green" : "red";
  const pointRadius = 5;

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(canvasX, canvasY, pointRadius, 0, 2 * Math.PI);
  ctx.fill();
  ctx.strokeStyle = '#000';
  ctx.lineWidth = 1;
  ctx.stroke();
}
