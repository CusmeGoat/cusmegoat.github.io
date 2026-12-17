const root = document.documentElement;
const choices = document.querySelectorAll<HTMLButtonElement>('[data-view-choice]');
const demos = document.querySelectorAll<HTMLAnchorElement>('[data-demo-choice]');
const inLab = () => location.hash === '#arquitectura' || location.hash === '#devops';

function syncControls() {
  for (const button of choices) {
    button.setAttribute('aria-pressed', String(button.dataset.viewChoice === root.dataset.view));
  }
  for (const link of demos) {
    if (link.dataset.demoChoice === root.dataset.demo) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}

function setView(view: string) {
  root.dataset.view = view;
  try { localStorage.setItem('portfolio-view', view); } catch { /* Solo durante esta visita. */ }
  syncControls();
}

for (const button of choices) {
  button.addEventListener('click', () => {
    const view = button.dataset.viewChoice!;
    if (view === root.dataset.view) return;
    const outsideHero = window.scrollY > 100;
    setView(view);
    document.querySelector<HTMLDetailsElement>('.mobile-nav')?.removeAttribute('open');
    if (inLab() || outsideHero) {
      const target = view === 'recruiter' ? 'inicio' : root.dataset.demo === 'devops' ? 'devops' : 'arquitectura';
      history.replaceState(null, '', '#' + target);
      document.getElementById(target)?.scrollIntoView({ behavior: 'instant' });
    }
  });
}

function openDemo(hash: string) {
  root.dataset.demo = hash === '#devops' ? 'devops' : 'architecture';
  setView('technical');
}

// Reveal the target before the browser resolves the anchor, including links from the CV.
for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href="#arquitectura"], a[href="#devops"]')) {
  link.addEventListener('click', (event) => {
    if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) openDemo(link.hash);
  });
}
window.addEventListener('hashchange', () => {
  if (inLab()) {
    openDemo(location.hash);
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
});
syncControls();
