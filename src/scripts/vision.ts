import { paths } from '../data/vision';
import styles from '../styles/vision.css?inline';

const stylesheet = document.createElement('style');
stylesheet.textContent = styles;
document.head.append(stylesheet);

const dialog = document.querySelector<HTMLDialogElement>('#vision')!;
const get = (selector: string) => dialog.querySelector<HTMLElement>(selector)!;
const trial = get('[data-trial]');
const demos: Record<string, [string, string]> = {
  agrocommunity: ['#arquitectura', 'Explorar arquitectura C4'],
  documentacion: ['#devops', 'Simular un despliegue'],
  'caso-5': ['#incidente', 'Resolver el incidente'],
};

export function openVision(card: HTMLElement) {
  const item = paths[card.id];
  let layer = -1;
  let exception = false;
  const list = get('ol');

  function explain() {
    const [question, answer, result] = item.exception;
    const step = item.layers[layer];
    get('[data-title]').textContent = step?.[0] ?? (exception ? question : item.title[0]);
    get('[data-accent]').textContent = step?.[1] ?? (exception ? '' : item.title[1]);
    get('[data-story]').textContent = step?.[2] ?? (exception ? answer : item.decision);
    dialog.toggleAttribute('data-exception', exception);
    get('.lens-result').textContent = exception ? result : item.result;
    trial.textContent = exception ? 'Volver al ejemplo inicial' : item.testLabel;
    list.querySelectorAll('button').forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === layer));
    });
  }

  get('#lens-project').textContent = card.querySelector('h3,h4')!.textContent;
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
      if (get('.lens-copy').getBoundingClientRect().top < get('.lens-bar').getBoundingClientRect().bottom) {
        dialog.scrollTop = 0;
      }
    });
    row.append(button);
    return row;
  }));
  trial.onclick = () => {
    layer = -1;
    exception = !exception;
    explain();
  };
  const link = dialog.querySelector<HTMLAnchorElement>('[data-destination]')!;
  const demo = demos[card.id];
  link.hidden = !demo;
  if (demo) {
    link.href = demo[0];
    link.textContent = demo[1] + ' ↗';
  } else {
    link.removeAttribute('href');
    link.textContent = '';
  }
  explain();
  dialog.showModal();
  dialog.scrollTop = 0;
}
