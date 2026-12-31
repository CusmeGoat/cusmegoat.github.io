const terminal = document.querySelector<HTMLDialogElement>('#terminal')!;
const vision = document.querySelector<HTMLDialogElement>('#vision')!;
const incident = document.querySelector<HTMLDetailsElement>('#incidente')!;
const error = document.querySelector<HTMLElement>('#explorer-error')!;
let current = 0;

// Keep the demonstrations and their styles out of the first page load.
async function openTool(kind: 'terminal' | 'vision', project?: string) {
  const ticket = ++current;
  error.hidden = true;
  try {
    if (kind === 'terminal') {
      const { openTerminal } = await import('./terminal');
      if (ticket === current) openTerminal(terminal);
    } else {
      const { openVision } = await import('./vision');
      if (ticket === current) openVision(project);
    }
  } catch {
    if (ticket !== current) return;
    error.textContent = 'No se pudo abrir esta vista. Revisa la conexión y vuelve a intentarlo.';
    error.hidden = false;
  }
}

async function loadChallenge() {
  if (!incident.open) return;
  incident.removeEventListener('toggle', loadChallenge);
  try {
    const { startIncident } = await import('./incident');
    startIncident(incident);
  } catch {
    // The example and its written diagnosis remain readable offline.
    incident.addEventListener('toggle', loadChallenge);
  }
}
incident.addEventListener('toggle', loadChallenge);
loadChallenge();

function route() {
  const hash = location.hash;
  current++;
  if (hash !== '#terminal' && terminal.open) terminal.close();
  if (hash !== '#vision' && vision.open) vision.close();
  if (hash === '#incidente') incident.open = true;
  if (hash === '#terminal' || hash === '#vision') openTool(hash === '#terminal' ? 'terminal' : 'vision');
}

document.addEventListener('click', event => {
  if (!(event.target instanceof Element) || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  const trigger = event.target.closest<HTMLElement>('[data-vision],a[href^="#"]');
  if (!trigger) return;
  const href = trigger.getAttribute('href');
  if (href === '#incidente') incident.open = true;
  if (href === '#vision' || href === '#terminal' || trigger.dataset.vision) {
    event.preventDefault();
    openTool(href === '#terminal' ? 'terminal' : 'vision', trigger.dataset.vision);
  }
});
document.addEventListener('keydown', event => {
  if (event.key !== '/' || event.repeat || event.metaKey || event.ctrlKey || event.altKey || event.isComposing ||
    terminal.open || vision.open || (event.target instanceof HTMLElement && (event.target.isContentEditable ||
    event.target.matches('input,textarea,select')))) return;
  event.preventDefault();
  openTool('terminal');
});
for (const dialog of [terminal, vision]) {
  dialog.addEventListener('close', () => {
    if (location.hash === '#' + dialog.id) history.replaceState(history.state, '', location.pathname + location.search);
  });
}
window.addEventListener('hashchange', route);
route();
export {};
