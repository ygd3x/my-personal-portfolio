const canvas = document.getElementById("particle-background");
const ctx = canvas.getContext("2d");

const reducedMotion = window.matchMedia(
"(prefers-reduced-motion: reduce)"
);

const particles = [];
const mouse = { x: null, y: null };

let width;
let height;
let animationFrame;

function resizeCanvas() {
width = window.innerWidth;
height = window.innerHeight;

const ratio = Math.min(window.devicePixelRatio || 1, 2);

canvas.width = width * ratio;
canvas.height = height * ratio;

canvas.style.width = `${width}px`;
canvas.style.height = `${height}px`;

ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function createParticles() {
particles.length = 0;

const count = Math.min(
Math.floor((width * height) / 16000),
65
);

for (let i = 0; i < count; i++) {
particles.push({
x: Math.random() * width,
y: Math.random() * height,
vx: (Math.random() - 0.5) * 0.35,
vy: (Math.random() - 0.5) * 0.35,
size: Math.random() * 2 + 1
});
}
}

function drawParticles() {
ctx.clearRect(0, 0, width, height);

particles.forEach((p) => {
if (!reducedMotion.matches) {
p.x += p.vx;
p.y += p.vy;

if (p.x < 0 || p.x > width) p.vx *= -1;
if (p.y < 0 || p.y > height) p.vy *= -1;
}

if (mouse.x !== null && !reducedMotion.matches) {
const dx = p.x - mouse.x;
const dy = p.y - mouse.y;
const distance = Math.hypot(dx, dy);

if (distance < 110 && distance > 0) {
p.x += (dx / distance) * 0.7;
p.y += (dy / distance) * 0.7;
}
}

ctx.beginPath();
ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
ctx.fillStyle = "rgba(230, 57, 70, 0.8)";
ctx.fill();
});

particles.forEach((p, i) => {
particles.slice(i + 1).forEach((other) => {
const distance = Math.hypot(
p.x - other.x,
p.y - other.y
);

if (distance < 105) {
ctx.beginPath();
ctx.moveTo(p.x, p.y);
ctx.lineTo(other.x, other.y);

ctx.strokeStyle =
`rgba(230, 57, 70, ${0.16 * (1 - distance / 105)})`;

ctx.lineWidth = 0.7;
ctx.stroke();
}
});
});

if (!reducedMotion.matches) {
animationFrame = requestAnimationFrame(drawParticles);
}
}

function startAnimation() {
cancelAnimationFrame(animationFrame);
drawParticles();
}

canvas.style.position = "fixed";
canvas.style.inset = "0";
canvas.style.pointerEvents = "none";
canvas.style.zIndex = "-1";

resizeCanvas();
createParticles();
startAnimation();

window.addEventListener("resize", () => {
resizeCanvas();
createParticles();
startAnimation();
});

window.addEventListener("pointermove", (event) => {
mouse.x = event.clientX;
mouse.y = event.clientY;
});

window.addEventListener("pointerleave", () => {
mouse.x = null;
mouse.y = null;
});

reducedMotion.addEventListener("change", startAnimation);
