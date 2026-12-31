export function startIncident(root: HTMLDetailsElement) {
  const panel = root.querySelector<HTMLElement>('[data-challenge]')!;
  const logs = root.querySelector<HTMLElement>('[data-logs]')!;
  const title = panel.querySelector('h3')!;
  const hint = panel.querySelector<HTMLDetailsElement>('[data-hint]')!;
  const status = panel.querySelector<HTMLElement>('[role="status"]')!;
  const choices = panel.querySelector<HTMLElement>('.choices')!;
  const buttons = choices.querySelectorAll<HTMLButtonElement>('button');
  const steps = [
    {
      evidence: logs.textContent,
      question: 'Los dos pods están listos. ¿Qué revisarías primero?',
      hint: 'La ruta dirige el tráfico a un Service. Comprueba si ese Service encuentra los pods.',
      answers: [
        ['Aumentar el número de réplicas', 'Las dos réplicas ya están listas. Antes de añadir capacidad, comprueba si el tráfico llega a ellas.'],
        ['Consultar los destinos del Service', ''],
        ['Reiniciar los dos pods', 'Reiniciar los pods puede ocultar evidencia. Revisa cómo se conectan con la ruta.'],
      ],
    },
    {
      evidence: '09:42:01  Service  →  0 destinos\n09:42:02  Selector →  app=catalogo-v1\n09:42:03  Pods     →  app=catalogo',
      question: 'El Service no encuentra destinos. ¿Qué cambio propones?',
      hint: 'El selector debe coincidir exactamente con las etiquetas de los pods que sirven el catálogo.',
      answers: [
        ['Aumentar el tiempo de espera', 'Un tiempo mayor no crea destinos. Compara la etiqueta que busca el Service con la que tienen los pods.'],
        ['Volver a publicar la misma imagen', 'La aplicación ya está lista. Publicar otra vez la misma imagen deja intacta la configuración de red.'],
        ['Usar app=catalogo como selector', ''],
      ],
    },
    {
      evidence: '09:43:01  Manifiesto aplicado\n09:43:02  Selector →  app=catalogo\n09:43:03  Service  →  2 destinos',
      question: 'Ya hay dos destinos. ¿Cómo compruebas la recuperación?',
      hint: 'Reproduce la misma petición que fallaba desde el punto de vista del cliente.',
      answers: [
        ['Consultar la ruta y validar los datos', ''],
        ['Comprobar que los pods están listos', 'Los dos pods ya figuraban como listos cuando fallaba el catálogo. Todavía falta probar la ruta.'],
        ['Dar por resuelto el aviso', 'El Service ya encuentra los pods, pero falta confirmar que un cliente puede consultar el catálogo.'],
      ],
    },
  ];
  let index = 0;

  function render() {
    const step = steps[index];
    root.toggleAttribute('data-restored', !step);
    root.querySelector<HTMLElement>('[data-http]')!.textContent = !step ? 'HTTP 200' : index === 2 ? 'Por verificar' : 'HTTP 503';
    panel.querySelector<HTMLElement>('[data-step]')!.textContent = step
      ? `Decisión ${index + 1} de ${steps.length}`
      : 'Caso resuelto';
    hint.open = false;
    hint.hidden = choices.hidden = !step;
    if (!step) {
      title.textContent = 'El catálogo vuelve a responder.';
      logs.textContent = '09:44:01  GET /catalogo  →  200\n09:44:02  Datos validados\n09:44:03  Service  →  2 destinos';
      status.textContent = 'El selector del Service apuntaba a una etiqueta antigua. Corregirlo en el manifiesto restableció el tráfico sin reiniciar los pods. Para prevenirlo, añadiría al pipeline una prueba de la ruta que valide también el contenido.';
      return;
    }
    title.textContent = step.question;
    logs.textContent = step.evidence;
    status.textContent = '';
    hint.querySelector('p')!.textContent = step.hint;
    buttons.forEach((button, i) => {
      button.removeAttribute('data-missed');
      button.lastElementChild!.textContent = step.answers[i][0];
    });
  }

  buttons.forEach((button, i) => button.addEventListener('click', () => {
    const feedback = steps[index].answers[i][1];
    if (feedback) {
      button.setAttribute('data-missed', '');
      status.textContent = feedback;
      return;
    }
    index++;
    render();
    title.focus();
  }));
  panel.querySelector('[data-restart]')!.addEventListener('click', () => {
    index = 0;
    render();
    title.focus();
  });
  render();
  root.querySelector<HTMLElement>('[data-analysis]')!.hidden = true;
  panel.hidden = false;
}
