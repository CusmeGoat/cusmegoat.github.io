// Two ribbons share a single drawing surface. The WebGL context belongs to the badge.
const root = document.documentElement;
const canvas = document.querySelector<HTMLCanvasElement>('[data-ribbons]')!;
const hero = canvas.closest<HTMLElement>('.hero')!;
const pause = hero.querySelector<HTMLButtonElement>('[data-motion]')!;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const ctx = canvas.getContext('2d');
let stopped = false;
let visible = false;
let width = 0, height = 0, frame = 0, last = 0, time = 0;
let x = .75, y = .5, power = 0, pulse = 0;
const pointer = { x, y, power: 0 };
const sparks = Array.from({ length: 132 }, (_, i) => ({
  x: (i * .618034) % 1, y: (i * .7548777) % 1, radius: .4 + 1.05 * Math.sin(i * 5.1) ** 8,
}));

function draw(c: CanvasRenderingContext2D) {
  const mobile = width <= 800;
  const light = root.dataset.theme === 'light';
  const t = time * .6;
  c.clearRect(0, 0, width, height);
  c.globalCompositeOperation = light ? 'source-over' : 'lighter';
  c.fillStyle = light ? '#5342b8' : '#cac8ff';
  for (const star of sparks) {
    c.globalAlpha = (.35 + .24 * Math.sin(star.x * 260 + t)) * (light ? .6 : 1);
    c.beginPath();
    c.arc(star.x * width, star.y * height, star.radius, 0, 2 * Math.PI);
    c.fill();
  }

  const colors = light ? ['#6143d6', '#7733fd', '#005dff', '#008cb7'] : ['#7443fa', '#af55ff', '#4366ff', '#1bdbff'];
  const spectrum = c.createLinearGradient(0, 0, width, 0);
  [0, .51, .79, 1].forEach((offset, i) => spectrum.addColorStop(offset, colors[i]));
  c.strokeStyle = spectrum;
  const count = mobile ? 34 : 54;
  const parts = mobile ? 48 : 92;
  const scale = Math.min(height, width * .83);
  for (let side = 0; side < 2; side++) {
    // Cache the centre line, the spread and the pointer displacement for every strand.
    const samples = [];
    for (let j = 0; j <= parts; j++) {
      const u = j / parts;
      const dx = u - x;
      const influence = Math.exp(-dx * dx * 24) * power;
      const slope = mobile ? .58 - .22 * u : 1.1 - .78 * u;
      const core = slope + .13 * Math.sin(9 * u + .56 * Math.cos(t) + side * 1.35 - .45)
        + .049 * Math.cos(14 * u + t * .81 + side);
      const spread = .125 * Math.sin(u * 9 + .56 * Math.sin(t * .7) + side * 1.6)
        + .055 * Math.cos(4 * u - t * .5);
      const attract = (y - core) * .48 * influence;
      const ripple = .09 * Math.cos(21 * dx - (1 - pulse) * 12) * pulse * Math.exp(-dx * dx * 4);
      samples.push({ core: (core + attract) * height + ripple * scale, spread: spread * scale, influence });
    }
    for (let k = 0; k < count; k++) {
      const f = 2 * k / (count - 1) - 1;
      const edge = Math.abs(f);
      c.globalAlpha = (.115 + .26 * edge ** 3) * (side ? .64 : 1) * (light ? .72 : 1);
      c.lineWidth = k % 12 ? .95 : 1.45;
      c.beginPath();
      for (let j = 0; j <= parts; j++) {
        const s = samples[j];
        const wave = (1 - f * f) * .05 * Math.sin(j / parts * 10 + f * 2 + side + t * .47);
        const v = s.core + s.spread * f + (wave + f * .055 * s.influence) * scale;
        c.lineTo(j / parts * width, v);
      }
      c.stroke();
    }
  }
  c.globalAlpha = 1;
}

function tick(now: number) {
  if (!visible || document.hidden || stopped || !ctx) return;
  frame = requestAnimationFrame(tick);
  if (now - last < 32) return;
  const dt = Math.min(65, now - last) * .001;
  last = now;
  time += dt;
  x += (pointer.x - x) * 6 * dt;
  y += (pointer.y - y) * 6 * dt;
  power += (pointer.power - power) * 4 * dt;
  pulse = Math.max(0, pulse - dt * .7);
  draw(ctx);
}

function update() {
  cancelAnimationFrame(frame);
  if (ctx) draw(ctx);
  if (visible && !stopped && !document.hidden) frame = requestAnimationFrame(tick);
}

function setMotion(off: boolean) {
  stopped = off;
  root.toggleAttribute('data-paused', off);
  pause.title = off ? 'Reanudar animaciones' : 'Pausar animaciones';
  pause.setAttribute('aria-label', pause.title);
  update();
}
pause.addEventListener('click', () => setMotion(!stopped));
reduced.addEventListener('change', () => setMotion(reduced.matches));
setMotion(reduced.matches);
new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }).observe(hero);
new MutationObserver(update).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
new ResizeObserver(([entry]) => {
  ({ width, height } = entry.contentRect);
  const ratio = Math.min(devicePixelRatio, 1.65, 2400 / width);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);
  update();
}).observe(canvas);
document.addEventListener('visibilitychange', update);

function follow(event: PointerEvent) {
  if (stopped) return;
  const box = canvas.getBoundingClientRect();
  pointer.x = (event.clientX - box.left) / box.width;
  pointer.y = (event.clientY - box.top) / box.height;
  pointer.power = 1;
}
hero.addEventListener('pointermove', follow, { passive: true });
hero.addEventListener('pointerleave', () => { pointer.power = 0; });
hero.addEventListener('pointerdown', event => {
  follow(event);
  if (!stopped && (event.target as Element).closest('[data-profile-badge]')) pulse = 1;
}, { passive: true });
hero.addEventListener('pointerup', event => {
  if (event.pointerType !== 'mouse') pointer.power = 0;
});
export {};
