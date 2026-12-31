import { paths } from '../data/vision';
import styles from '../styles/vision.css?inline';

const stylesheet = document.createElement('style');
stylesheet.textContent = styles;
document.head.append(stylesheet);

const dialog = document.querySelector<HTMLDialogElement>('#vision')!;
const cards = Array.from(document.querySelectorAll<HTMLElement>('article.project-card'));
let index = 0;
let technical = false;
let exception = false;
let layer = -1;

// Only static markup is injected. Project entries are assigned as text.
dialog.innerHTML = `
  <header class="lens-bar">
    <div class="lens-brand"><img src="/favicon.svg" alt="" width="32" height="32"> Visión de búho</div>
    <div class="lens-nav">
      <button type="button" data-prev aria-label="Proyecto anterior">←</button>
      <span data-count></span>
      <button type="button" data-next aria-label="Proyecto siguiente">→</button>
    </div>
    <button type="button" data-dismiss aria-label="Cerrar visión de búho">×</button>
  </header>
  <div class="lens-main">
    <div class="lens-copy">
      <p id="lens-project"></p>
      <h2><span data-title></span> <em data-accent></em></h2>
      <p data-story aria-live="polite"></p>
      <div class="lens-controls">
        <button type="button" data-lens-mode>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <path d="M2 12Q12 -2 22 12Q12 26 2 12Z"/><circle cx="12" cy="12" r="3.5"/>
          </svg>
          <span></span>
        </button>
        <button type="button" data-trial></button>
      </div>
    </div>
    <div class="lens-stage">
      <div class="lens-message">
        <strong data-app></strong>
        <p data-question-text></p>
        <div class="lens-answer"><p data-answer></p><span data-source></span></div>
      </div>
      <div class="lens-flow" hidden>
        <ol aria-label="Explorar las etapas del proceso"></ol>
        <div class="lens-result" role="status"></div>
      </div>
    </div>
  </div>
  <footer class="lens-footer">
    <span>Simulación · Datos de ejemplo</span>
    <a data-destination></a>
  </footer>`;
dialog.setAttribute('aria-labelledby', 'lens-project');

const get = (selector: string) => dialog.querySelector<HTMLElement>(selector)!;
const mode = get('[data-lens-mode]');
const trial = get('[data-trial]');

function explain() {
  const item = paths[cards[index].id];
  const step = item.layers[layer];
  const noSource = exception && cards[index].id === 'agrocommunity';
  const title = noSource ? ['¿Y si la guía', 'no lo dice?'] : item.title;
  const detail = noSource
    ? 'Un fragmento puede coincidir con el trámite y no incluir la tarifa. Sin evidencia del costo, la app remite al socio a secretaría.'
    : exception ? item.exception[1] : item.decision;
  get('[data-title]').textContent = technical ? step?.[0] ?? 'Así funciona' : title[0];
  get('[data-accent]').textContent = technical ? step?.[1] ?? 'por dentro.' : title[1];
  get('[data-story]').textContent = technical ? step?.[2] ?? detail
    : noSource ? 'El socio quiere saber cuánto cuesta el certificado. La guía explica cómo solicitarlo, pero no menciona el precio. ¿Qué debería responder el chatbot?' : item.story;
  dialog.querySelectorAll('.lens-flow button').forEach((button, i) => {
    button.setAttribute('aria-pressed', String(i === layer));
  });
}

function render() {
  const card = cards[index];
  const item = paths[card.id];
  const title = card.querySelector('h3,h4')!.textContent!;
  const [question, answer, result] = exception ? item.exception : item.normal;
  get('[data-count]').textContent = `${index + 1} / ${cards.length}`;
  get('#lens-project').textContent = title;
  dialog.toggleAttribute('data-exception', exception);
  get('.lens-message').hidden = technical;
  get('.lens-flow').hidden = !technical;
  get('[data-app]').textContent = title;
  get('[data-question-text]').textContent = question;
  get('[data-answer]').textContent = answer;
  get('[data-source]').textContent = get('.lens-result').textContent = result;
  mode.querySelector('span')!.textContent = technical ? (card.id === 'agrocommunity' ? 'Volver a la app' : 'Ver el caso') : 'Activar vista de búho';
  trial.textContent = (exception ? 'Restaurar ejemplo' : item.testLabel) + ' →';
  const list = get('ol');
  list.replaceChildren(...item.layers.map(([task, tool], i) => {
    const row = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    const label = document.createElement('small');
    label.textContent = `0${i + 1} / ${task}`;
    const name = document.createElement('strong');
    name.textContent = tool;
    button.append(label, name);
    button.addEventListener('click', () => {
      layer = layer === i ? -1 : i;
      explain();
    });
    row.append(button);
    return row;
  }));
  const link = dialog.querySelector<HTMLAnchorElement>('[data-destination]')!;
  const incident = card.id === 'caso-5' && exception;
  link.href = incident ? '#incidente' : '#' + card.id;
  link.textContent = incident ? 'Resolver el incidente ↗' : 'Ver proyecto ↗';
  layer = -1;
  explain();
}

function move(delta: number) {
  index = (index + delta + cards.length) % cards.length;
  exception = false;
  render();
  dialog.scrollTop = 0;
}
get('[data-prev]').onclick = () => move(-1);
get('[data-next]').onclick = () => move(1);
get('[data-dismiss]').onclick = () => dialog.close();
get('[data-destination]').onclick = () => dialog.close();
mode.onclick = () => { technical = !technical; render(); };
trial.onclick = () => { exception = !exception; render(); };
dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});
export function openVision(projectId?: string) {
  index = Math.max(0, cards.findIndex(card => card.id === projectId));
  technical = Boolean(projectId);
  exception = false;
  render();
  dialog.showModal();
  dialog.scrollTop = 0;
  mode.focus({ preventScroll: true });
}
