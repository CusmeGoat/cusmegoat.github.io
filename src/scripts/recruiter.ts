const panel = document.querySelector<HTMLElement>('#reclutador')!;
const roles = [...panel.querySelectorAll<HTMLButtonElement>('button[data-role]')];
const intro = document.querySelector<HTMLElement>('.hero-description')!;
const original = [...intro.childNodes];
const trigger = document.querySelector<HTMLAnchorElement>('.hero-tools a[href="#reclutador"]');
const label = trigger?.querySelector('[data-recruiter-label]');
const result = panel.querySelector<HTMLElement>('[data-share-result]')!;
const fallback = panel.querySelector<HTMLInputElement>('input')!;
const anchor = '#reclutador';
let active: string | undefined;

function roleUrl(role: string) {
  const url = new URL(location.href);
  url.searchParams.set('perfil', role);
  url.hash = anchor;
  return url;
}

function sync() {
  const value = new URLSearchParams(location.search).get('perfil');
  const selected = roles.find(button => button.dataset.role === (value === 'full-stack' ? 'fullstack' : value))
    ?? (location.hash === anchor ? roles.find(button => button.dataset.role === 'fullstack') : undefined);
  const role = selected?.dataset.role;
  if (role !== active) {
    active = role;
    panel.hidden = !selected;
    fallback.hidden = true;
    result.textContent = '';
    for (const button of roles) {
      const content = document.getElementById(button.getAttribute('aria-controls')!)!;
      content.hidden = button !== selected;
      button.setAttribute('aria-pressed', String(button === selected));
      if (button === selected) intro.textContent = content.querySelector('[data-intro]')!.textContent;
    }
    if (!selected) intro.replaceChildren(...original);
    if (label) label.textContent = selected ? `Perfil · ${selected.textContent}` : 'Modo reclutador';
  }
  if (!selected || !role || (location.hash && location.hash !== anchor)) return;
  // Keep the role when a recruiter follows another in-page link.
  if (role !== value) history.replaceState(history.state, '', roleUrl(role));
  selected.focus({ preventScroll: true });
  panel.scrollIntoView({ block: 'start', behavior: 'instant' });
}

function selectRole(role: string) {
  const url = roleUrl(role);
  if (url.href !== location.href) history.pushState(null, '', url);
  sync();
}

for (const entry of document.querySelectorAll<HTMLAnchorElement>('a[href="#reclutador"]')) entry.addEventListener('click', event => {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  selectRole(active ?? 'fullstack');
});
for (const button of roles) button.addEventListener('click', () => selectRole(button.dataset.role!));

panel.querySelector('[data-exit-role]')!.addEventListener('click', () => {
  const url = new URL(location.href);
  url.searchParams.delete('perfil');
  url.hash = 'inicio';
  history.pushState(null, '', url);
  sync();
  trigger?.focus({ preventScroll: true });
  document.getElementById('inicio')?.scrollIntoView({ behavior: 'instant' });
});

panel.querySelector('[data-share-role]')!.addEventListener('click', async () => {
  const role = active;
  if (!role) return;
  const url = new URL(location.pathname, location.origin);
  url.searchParams.set('perfil', role);
  url.hash = anchor;
  try {
    await navigator.clipboard.writeText(url.href);
    if (active === role) result.textContent = 'Enlace copiado';
  } catch {
    if (active !== role) return;
    result.textContent = 'Copia el enlace del campo seleccionado.';
    fallback.hidden = false;
    fallback.value = url.href;
    fallback.select();
  }
});

window.addEventListener('hashchange', sync);
window.addEventListener('popstate', sync);
sync();
export {};
