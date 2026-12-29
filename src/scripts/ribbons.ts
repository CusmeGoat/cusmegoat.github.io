// Draw each ribbon once at its display size. Only transforms change during motion.
const root = document.documentElement;
const hero = document.querySelector<HTMLElement>('.hero')!;
const field = hero.querySelector<HTMLElement>('[data-ribbons]')!;
const layers = field.querySelectorAll('canvas');
const pause = hero.querySelector<HTMLButtonElement>('[data-motion]')!;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let width = 0, height = 0;

function paint() {
  if (!width || !height) return;
  const mobile = width <= 800;
  const light = root.dataset.theme === 'light';
  const colors = light ? ['#6143d6', '#7733fd', '#005dff', '#008cb7'] : ['#7443fa', '#af55ff', '#4366ff', '#1bdbff'];
  const ratio = Math.min(devicePixelRatio, 1.6, Math.sqrt(1_600_000 / (width * height)));
  const scale = Math.min(height, width * .83);
  const count = mobile ? 34 : 54;
  const parts = mobile ? 64 : 108;

  layers.forEach((canvas, side) => {
    const c = canvas.getContext('2d');
    if (!c) return;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    c.setTransform(ratio, 0, 0, ratio, 0, 0);
    c.globalCompositeOperation = light ? 'source-over' : 'lighter';
    c.fillStyle = light ? '#5342b8' : '#cac8ff';
    for (let i = side; i < 132; i += 2) {
      c.globalAlpha = (.35 + .24 * Math.sin(i * 3.8)) * (light ? .6 : 1);
      c.beginPath();
      c.arc((i * .618034 % 1) * width, (i * .7548777 % 1) * height, .4 + Math.sin(i * 5.1) ** 8, 0, Math.PI * 2);
      c.fill();
    }

    const spectrum = c.createLinearGradient(0, 0, width, 0);
    [0, .51, .79, 1].forEach((offset, i) => spectrum.addColorStop(offset, colors[i]));
    c.strokeStyle = spectrum;
    const samples = Array.from({ length: parts + 1 }, (_, j) => {
      const u = j / parts;
      const slope = mobile ? .58 - .22 * u : 1.1 - .78 * u;
      const core = slope + .13 * Math.sin(9 * u + side * 1.35 - .5) + .049 * Math.cos(14 * u + 1.35 + side);
      const spread = .125 * Math.sin(9 * u + .52 + side * 1.6) + .055 * Math.cos(4 * u - .83);
      return { u, core: core * height, spread: spread * scale };
    });
    for (let k = 0; k < count; k++) {
      const f = 2 * k / (count - 1) - 1;
      c.globalAlpha = (.115 + .26 * Math.abs(f) ** 3) * (side ? .64 : 1) * (light ? .72 : 1);
      c.lineWidth = k % 12 ? .95 : 1.45;
      c.beginPath();
      for (const { u, core, spread } of samples) {
        const wave = (1 - f * f) * .05 * Math.sin(u * 10 + f * 2 + side + .78);
        c.lineTo(u * width, core + spread * f + wave * scale);
      }
      c.stroke();
    }
  });
}

new ResizeObserver(([entry]) => {
  ({ width, height } = entry.contentRect);
  paint();
}).observe(field);
new MutationObserver(paint).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

function setMotion(off: boolean) {
  root.toggleAttribute('data-paused', off);
  pause.title = off ? 'Reanudar animaciones' : 'Pausar animaciones';
  pause.setAttribute('aria-label', pause.title);
  field.style.removeProperty('translate');
  pulse?.cancel();
}
let pulse: Animation | undefined;
pause.addEventListener('click', () => setMotion(!root.hasAttribute('data-paused')));
reduced.addEventListener('change', () => setMotion(reduced.matches));
setMotion(reduced.matches);

const visibility = new IntersectionObserver(entries => {
  for (const entry of entries) entry.target.toggleAttribute('data-offscreen', !entry.isIntersecting);
}, { rootMargin: '-72px 0px 0px' }); // Exclude the strip hidden behind the fixed header.
visibility.observe(hero);
visibility.observe(document.querySelector('.stack-marquee')!);

hero.addEventListener('pointermove', event => {
  if (event.pointerType === 'touch' || root.hasAttribute('data-paused')) return;
  const displacement = (event.clientY / window.innerHeight - .5) * 8;
  field.style.translate = `0 ${displacement.toFixed(1)}%`;
}, { passive: true });
hero.addEventListener('pointerleave', () => field.style.removeProperty('translate'));
hero.querySelector('[data-profile-badge]')?.addEventListener('pointerdown', () => {
  if (root.hasAttribute('data-paused')) return;
  pulse?.cancel();
  pulse = field.animate([{ scale: '1' }, { scale: '1 1.09' }, { scale: '1' }], { duration: 620, easing: 'ease-out' });
}, { passive: true });
export {};
