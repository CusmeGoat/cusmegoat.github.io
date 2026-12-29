const stage = document.querySelector<HTMLElement>('[data-profile-badge]')!;
const pendulum = stage.querySelector<HTMLElement>('.pendulum')!;
const badge = stage.querySelector<HTMLButtonElement>('.badge')!;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const canAnimate = () => !reduced.matches && !document.documentElement.hasAttribute('data-paused');

let swing: Animation | undefined;
let drag: { id: number; start: number; angle: number; limit: number; radius: number } | undefined;
let moved = false;

function settle(angle: number) {
  swing?.cancel();
  pendulum.style.removeProperty('transform');
  if (!angle || !canAnimate()) return;
  // The browser interpolates the pendulum arc and releases the layer at rest.
  swing = pendulum.animate(
    [1, -.48, .21, -.08, 0].map(factor => ({
      transform: `rotate(${angle * factor}deg)`, easing: 'ease-in-out',
    })),
    { duration: 1250 },
  );
}

badge.disabled = false;
badge.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return;
  moved = false;
  if (!canAnimate()) return;
  const radius = pendulum.offsetHeight;
  const space = (stage.clientWidth - badge.offsetWidth) / 2;
  const limit = Math.min(24, Math.atan2(space, radius) * 180 / Math.PI);
  drag = { id: event.pointerId, start: event.clientX, angle: 0, limit, radius };
  badge.setPointerCapture(event.pointerId);
});

badge.addEventListener('pointermove', event => {
  if (!drag || drag.id !== event.pointerId) return;
  const dx = event.clientX - drag.start;
  if (!moved && Math.abs(dx) < 5) return;
  moved = true;
  swing?.cancel();
  const angle = -Math.atan2(dx, drag.radius * .65) * 180 / Math.PI;
  drag.angle = Math.max(-drag.limit, Math.min(drag.limit, angle));
  pendulum.style.transform = `rotate(${drag.angle}deg)`;
});

badge.addEventListener('lostpointercapture', event => {
  if (drag?.id !== event.pointerId) return;
  if (moved) settle(drag.angle);
  drag = undefined;
});

badge.addEventListener('click', event => {
  if (event.detail && moved) return;
  badge.setAttribute('aria-pressed', String(badge.getAttribute('aria-pressed') !== 'true'));
});

function stop() {
  if (canAnimate()) return;
  swing?.cancel();
  drag = undefined;
  pendulum.style.removeProperty('transform');
}
new MutationObserver(stop).observe(document.documentElement, { attributes: true, attributeFilter: ['data-paused'] });
reduced.addEventListener('change', stop);
settle(-5);
export {};
