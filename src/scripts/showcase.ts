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
