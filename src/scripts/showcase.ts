// Project IDs are permanent links, also used by the CV.
const links = [...document.querySelectorAll<HTMLAnchorElement>('.show-links a')];
const cards = [...document.querySelectorAll<HTMLElement>('.showcase > article[id]')];

function showProject(id: string) {
  const active = cards.find(card => card.id === id);
  if (!active) return;
  for (const card of cards) card.hidden = card !== active;
  for (const link of links) {
    if (link.hash === '#' + id) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}

for (const [index, link] of links.entries()) {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showProject(link.hash.slice(1));
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    // Keep the controls in view on small screens even when the next card is shorter.
    const top = link.getBoundingClientRect().top;
    if (top < 80 || top > innerHeight * .45) link.closest('nav')?.scrollIntoView({block: 'start'});
  });
  link.addEventListener('keydown', event => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const next = links[(index + (event.key === 'ArrowRight' ? 1 : -1) + links.length) % links.length];
    next.focus();
    next.click();
  });
}
const initial = cards.find(card => card.id === location.hash.slice(1));
if (cards.length) showProject(initial?.id ?? cards[0].id);
window.addEventListener('hashchange', () => {
  if (location.hash === '#proyectos' && cards.length) showProject(cards[0].id);
  else showProject(location.hash.slice(1));
});

const chats = [...document.querySelectorAll<HTMLElement>('.chat')];
let question = 0;
document.querySelector('[data-question]')?.addEventListener('click', () => {
  chats[question].hidden = true;
  question = (question + 1) % chats.length;
  chats[question].hidden = false;
});

const generate = document.querySelector<HTMLButtonElement>('[data-generate]')!;
const output = document.querySelector<HTMLElement>('.package')!;
generate.addEventListener('click', () => {
  output.hidden = !output.hidden;
  generate.querySelector('span')!.textContent = output.hidden ? 'Simular generación' : 'Reiniciar ejemplo';
});

const wallet = document.querySelector<HTMLElement>('.wallet')!;
const amount = wallet.querySelector('input')!;
const income = Number(wallet.dataset.income);
let spent = Number(wallet.dataset.expenses);
const currency = new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' });
function updateBalance(message: string) {
  const balance = currency.format((income - spent) / 100);
  wallet.querySelector('[data-spent]')!.textContent = currency.format(spent / 100);
  wallet.querySelector('[data-balance]')!.textContent = balance;
  wallet.querySelector<HTMLElement>('.balance-chart')!.style.setProperty('--spent', Math.min(spent / income * 100, 100) + '%');
  wallet.querySelector('[role="status"]')!.textContent = message + ' Saldo ' + balance + '.';
}
wallet.querySelector('form')!.addEventListener('submit', event => {
  event.preventDefault();
  const cents = Math.round(amount.valueAsNumber * 100);
  if (!amount.validity.valid || !Number.isSafeInteger(cents) || cents < 1) return;
  spent += cents;
  updateBalance('Gasto de ' + currency.format(cents / 100) + ' registrado.');
});
wallet.querySelector('[data-reset]')!.addEventListener('click', () => {
  spent = Number(wallet.dataset.expenses);
  amount.value = amount.defaultValue;
  updateBalance('Ejemplo reiniciado.');
});

// Update the light only on the card under the pointer.
for (const card of document.querySelectorAll<HTMLElement>('[data-spotlight]')) {
  card.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || document.documentElement.hasAttribute('data-paused')) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--spot-x', event.clientX - box.left + 'px');
    card.style.setProperty('--spot-y', event.clientY - box.top + 'px');
  }, { passive: true });
}
export {};
