import styles from '../styles/terminal.css?inline';

const stylesheet = document.createElement('style');
stylesheet.textContent = styles;
document.head.append(stylesheet);

function element<K extends keyof HTMLElementTagNameMap>(tag: K, text = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function link(href: string, label: string) {
  const anchor = element('a', label);
  anchor.href = href;
  if (href.startsWith('https://')) {
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
  }
  return anchor;
}

function output(command: string) {
  const block = element('div');
  const echo = element('p');
  echo.append(element('b', 'jc@cusme ~ $'), ' ', command);
  block.append(echo);
  const links = element('nav');
  switch (command) {
    case 'whoami': {
      const name = document.querySelector('.contact-card a[href*="linkedin.com"] strong')?.textContent;
      const city = document.querySelector('.hero-links > span')?.textContent;
      const intro = document.querySelector('.hero-description')?.textContent?.trim();
      block.append(element('strong', name || 'José Carlos Cusme'), element('p', ['Full Stack & DevOps', city].filter(Boolean).join(' · ')));
      if (intro) block.append(element('p', intro));
      links.append(link('#experiencia', 'Evolución profesional'), link('#reclutador', 'Modo reclutador'));
      break;
    }
    case 'skills':
      document.querySelectorAll('#capacidades .capability-card').forEach(card => {
        const tools = Array.from(card.querySelectorAll('.tech-list li'), item => item.textContent);
        const line = element('p');
        line.append(element('strong', card.querySelector('h3')?.textContent ?? ''), ' · ', tools.join(', '));
        block.append(line);
      });
      links.append(link('#constelacion', 'Constelación tecnológica'), link('#skills', 'Skills de IA'));
      break;
    case 'projects':
      links.className = 'terminal-projects';
      document.querySelectorAll<HTMLElement>('#proyectos .project-card[id]').forEach(card => {
        const name = card.querySelector('.project-intro :is(h3,h4)')?.textContent;
        if (name && card.id) links.append(link('#' + card.id, name));
      });
      break;
    case 'contact':
      document.querySelectorAll<HTMLAnchorElement>('#contacto .contact-card > a').forEach(item => {
        const label = item.querySelector('span')?.textContent;
        const value = item.querySelector('strong')?.textContent;
        if (value && (item.protocol === 'mailto:' || item.protocol === 'https:')) {
          links.append(link(item.href, item.protocol === 'mailto:' ? value : label + ' · ' + value));
        }
      });
      break;
    case 'help':
      block.append(
        element('p', 'whoami · Perfil y trayectoria'),
        element('p', 'skills · Habilidades y tecnologías'),
        element('p', 'projects · Proyectos y casos de empresa'),
        element('p', 'contact · Correo y redes'),
        element('p', 'clear · Limpiar la sesión'),
        element('p', 'exit · Cerrar la terminal'),
        element('p', 'Usa ↑ y ↓ para recorrer el historial.'),
      );
      links.append(link('#vision', 'Visión de búho'), link('#incidente', 'Incidente en producción'),
        link('#constelacion', 'Constelación tecnológica'), link('#experiencia', 'Evolución profesional'),
        link('#reclutador', 'Modo reclutador'));
      break;
    default:
      block.append(element('p', 'Comando desconocido. Escribe help para ver las opciones.'));
  }
  if (links.childElementCount) {
    links.setAttribute('aria-label', 'Enlaces de ' + command);
    block.append(links);
  }
  return block;
}

function setup(dialog: HTMLDialogElement) {
  dialog.setAttribute('aria-label', 'Terminal de José Carlos Cusme');
  const header = element('header');
  const logo = document.querySelector('.brand .owl-mark')?.cloneNode(true);
  if (logo) header.append(logo);
  const close = element('button', '×');
  close.type = 'button';
  close.setAttribute('aria-label', 'Cerrar terminal');
  header.append(element('strong', 'Terminal'), element('small', '~/portafolio'), close);
  const log = element('div');
  log.setAttribute('role', 'log');
  log.setAttribute('aria-label', 'Historial de comandos');
  log.tabIndex = 0;
  const form = element('form');
  const input = element('input');
  input.setAttribute('aria-label', 'Comando');
  input.placeholder = 'Escribe help';
  input.maxLength = 64;
  input.autocomplete = 'off';
  input.autocapitalize = 'none';
  input.spellcheck = false;
  input.enterKeyHint = 'go';
  input.autofocus = true;
  const run = element('button', '↵');
  run.setAttribute('aria-label', 'Ejecutar comando');
  form.append(element('b', '$'), input, run);
  const shortcuts = element('div');
  shortcuts.className = 'terminal-commands';
  dialog.append(header, log, shortcuts, form);

  const history: string[] = [];
  let cursor = 0;
  let draft = '';
  function execute(value: string) {
    const command = value.trim().toLowerCase();
    input.value = draft = '';
    if (command === 'exit') {
      dialog.close();
      return;
    }
    if (command === 'clear') {
      log.replaceChildren();
      history.length = 0;
    } else if (command) {
      history.push(command);
      if (history.length > 40) history.shift();
      const entry = output(command);
      log.append(entry);
      if (log.childElementCount > 20) log.firstElementChild?.remove();
      log.scrollTop = entry.offsetTop;
    }
    cursor = history.length;
    input.focus({ preventScroll: true });
  }
  for (const name of ['whoami', 'skills', 'projects', 'contact', 'help', 'clear']) {
    const button = element('button', name);
    button.type = 'button';
    button.dataset.command = name;
    button.addEventListener('click', () => execute(name));
    shortcuts.append(button);
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    execute(input.value);
  });
  input.addEventListener('keydown', event => {
    if (event.isComposing || !['ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    if (cursor === history.length) draft = input.value;
    cursor = Math.max(0, Math.min(history.length, cursor + (event.key === 'ArrowUp' ? -1 : 1)));
    input.value = history[cursor] ?? draft;
    input.setSelectionRange(input.value.length, input.value.length);
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    } else if (event.target instanceof Element && event.target.closest('a[href^="#"]') &&
      !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      dialog.close();
    }
  });
  log.append(output('whoami'));
}

export function openTerminal(dialog: HTMLDialogElement) {
  if (!dialog.querySelector('input')) setup(dialog);
  if (!dialog.open) dialog.showModal();
  dialog.querySelector('input')!.focus({ preventScroll: true });
}
