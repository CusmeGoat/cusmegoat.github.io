const detail = document.querySelector<HTMLDialogElement>('#vision')!;
const demo = document.querySelector<HTMLDialogElement>('#demo-dialog')!;
const panels = Array.from(demo.querySelectorAll<HTMLElement>('[data-demo]'));
const error = document.querySelector<HTMLElement>('#explorer-error')!;
const incident = document.querySelector<HTMLElement>('#incidente')!;
let pending = 0;

function showDemo(panel: HTMLElement) {
  pending++;
  detail.close();
  for (const child of panels) child.hidden = child !== panel;
  demo.setAttribute('aria-label', panel.querySelector('h2,h3,.title strong')?.textContent || 'Demostración');
  if (!demo.open) demo.showModal();
  demo.scrollTop = 0;
  if (panel.contains(incident) && !incident.hasAttribute('data-started')) {
    incident.setAttribute('data-started', '');
    import('./incident').then(({ startIncident }) => startIncident(incident))
      .catch(() => incident.removeAttribute('data-started')); // The written explanation remains available.
  }
}

for (const dialog of [detail, demo]) {
  dialog.querySelector('[data-dismiss]')!.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
}
demo.addEventListener('close', () => {
  if (panels.some(panel => '#' + panel.dataset.demo === location.hash)) {
    history.replaceState(history.state, '', location.pathname + location.search);
  }
});

document.addEventListener('click', async event => {
  if (!(event.target instanceof Element) || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  const button = event.target.closest('[data-vision]');
  const card = button?.closest<HTMLElement>('.project-card');
  const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
  if (!card && !anchor) return;
  const ticket = ++pending;
  error.hidden = true;
  if (card) {
    try {
      const { openVision } = await import('./vision');
      if (pending === ticket) openVision(card);
    } catch {
      if (pending !== ticket) return;
      error.textContent = 'No se pudo cargar el detalle. Revisa tu conexión e inténtalo otra vez.';
      error.hidden = false;
    }
  } else if (anchor) {
    const panel = panels.find(child => '#' + child.dataset.demo === anchor.hash);
    if (panel) {
      event.preventDefault();
      showDemo(panel);
    } else if (demo.open) demo.close();
  }
});

function route() {
  pending++;
  const hash = location.hash.slice(1);
  const panel = panels.find(child => child.dataset.demo === hash);
  if (panel) return showDemo(panel);
  demo.close();
  detail.close();
  const more = document.querySelector<HTMLDetailsElement>('#skills')!;
  if (hash && more.contains(document.getElementById(hash))) more.open = true;
  // Old shared URLs always lead to the same public profile.
  const aliases: Record<string, string> = {
    perfil: 'inicio', reclutador: 'inicio', terminal: 'inicio',
    laboratorio: 'proyectos', vision: 'agrocommunity',
  };
  const url = new URL(location.href);
  if (url.searchParams.has('perfil') || Object.hasOwn(aliases, hash)) {
    url.searchParams.delete('perfil');
    if (Object.hasOwn(aliases, hash)) url.hash = aliases[hash];
    history.replaceState(history.state, '', url);
    document.getElementById(url.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }
}
window.addEventListener('hashchange', route);
route();
export {};
