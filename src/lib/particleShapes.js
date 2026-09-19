// Builds a point cloud for a shape by drawing it onto an offscreen canvas
// and sampling the filled pixels, then mapping them into [-1, 1] space.
const SAMPLE_SIZE = 220;

function sampleShape(draw, count) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SAMPLE_SIZE;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.clearRect(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
  ctx.fillStyle = "#fff";
  ctx.strokeStyle = "#fff";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  draw(ctx, SAMPLE_SIZE);

  const data = ctx.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE).data;
  const filled = [];
  for (let y = 0; y < SAMPLE_SIZE; y++) {
    for (let x = 0; x < SAMPLE_SIZE; x++) {
      if (data[(y * SAMPLE_SIZE + x) * 4 + 3] > 120) filled.push(x + y * SAMPLE_SIZE);
    }
  }

  const points = new Array(count);
  if (!filled.length) return points.fill([0, 0, 0]);
  for (let i = 0; i < count; i++) {
    const px = filled[(Math.random() * filled.length) | 0];
    const x = px % SAMPLE_SIZE;
    const y = (px / SAMPLE_SIZE) | 0;
    points[i] = [
      (x / SAMPLE_SIZE - 0.5) * 2.25,
      -(y / SAMPLE_SIZE - 0.5) * 2.25,
      (Math.random() - 0.5) * 0.2,
    ];
  }
  return points;
}

function drawPerson(ctx, size) {
  const n = size / 220;
  ctx.beginPath();
  ctx.arc(110 * n, 42 * n, 20 * n, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(88 * n, 76 * n);
  ctx.lineTo(132 * n, 76 * n);
  ctx.lineTo(126 * n, 144 * n);
  ctx.lineTo(94 * n, 144 * n);
  ctx.closePath();
  ctx.fill();
  ctx.lineWidth = 11 * n;
  ctx.beginPath();
  ctx.moveTo(92 * n, 84 * n);
  ctx.lineTo(58 * n, 116 * n);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(128 * n, 84 * n);
  ctx.lineTo(162 * n, 116 * n);
  ctx.stroke();
  ctx.lineWidth = 14 * n;
  ctx.beginPath();
  ctx.moveTo(101 * n, 144 * n);
  ctx.lineTo(95 * n, 202 * n);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(119 * n, 144 * n);
  ctx.lineTo(127 * n, 202 * n);
  ctx.stroke();
}

function drawCap(ctx, size) {
  const n = size / 220;
  ctx.beginPath();
  ctx.moveTo(110 * n, 60 * n);
  ctx.lineTo(190 * n, 92 * n);
  ctx.lineTo(110 * n, 124 * n);
  ctx.lineTo(30 * n, 92 * n);
  ctx.closePath();
  ctx.fill();
  ctx.lineWidth = 8 * n;
  ctx.beginPath();
  ctx.moveTo(64 * n, 106 * n);
  ctx.lineTo(64 * n, 146 * n);
  ctx.bezierCurveTo(64 * n, 168 * n, 156 * n, 168 * n, 156 * n, 146 * n);
  ctx.lineTo(156 * n, 106 * n);
  ctx.stroke();
  ctx.lineWidth = 6 * n;
  ctx.beginPath();
  ctx.moveTo(178 * n, 98 * n);
  ctx.lineTo(178 * n, 150 * n);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(178 * n, 160 * n, 7 * n, 0, Math.PI * 2);
  ctx.fill();
}

function drawBriefcase(ctx, size) {
  const n = size / 220;
  ctx.lineWidth = 9 * n;
  ctx.beginPath();
  ctx.roundRect(34 * n, 84 * n, 152 * n, 100 * n, 10 * n);
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(80 * n, 58 * n, 60 * n, 30 * n, 8 * n);
  ctx.stroke();
  ctx.lineWidth = 10 * n;
  ctx.beginPath();
  ctx.moveTo(34 * n, 128 * n);
  ctx.lineTo(186 * n, 128 * n);
  ctx.stroke();
  ctx.lineWidth = 12 * n;
  ctx.beginPath();
  ctx.moveTo(110 * n, 118 * n);
  ctx.lineTo(110 * n, 140 * n);
  ctx.stroke();
}

function drawDocument(ctx, size) {
  const n = size / 220;
  ctx.lineWidth = 8 * n;
  ctx.beginPath();
  ctx.roundRect(58 * n, 34 * n, 104 * n, 152 * n, 10 * n);
  ctx.stroke();
  ctx.lineWidth = 7 * n;
  [66, 88, 110, 132, 154].forEach((yy) => {
    ctx.beginPath();
    ctx.moveTo(76 * n, yy * n);
    ctx.lineTo(146 * n, yy * n);
    ctx.stroke();
  });
}

function fibonacciSphere(count) {
  const points = new Array(count);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = golden * i;
    points[i] = [Math.cos(theta) * radius, y, Math.sin(theta) * radius];
  }
  return points;
}

const cache = {};

export function getShapePoints(shape, count) {
  const key = `${shape}-${count}`;
  if (cache[key]) return cache[key];
  let points;
  switch (shape) {
    case "person":
      points = sampleShape(drawPerson, count);
      break;
    case "cap":
      points = sampleShape(drawCap, count);
      break;
    case "briefcase":
      points = sampleShape(drawBriefcase, count);
      break;
    case "document":
      points = sampleShape(drawDocument, count);
      break;
    default:
      points = fibonacciSphere(count);
  }
  cache[key] = points;
  return points;
}
