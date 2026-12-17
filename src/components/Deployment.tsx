import { useEffect, useState } from 'react';

const pipeline = [
  { name: 'Pruebas', tool: 'Jenkins', detail: 'Se ejecutan las pruebas de la nueva versión antes de construir la imagen.' },
  { name: 'Imagen', tool: 'Docker', detail: 'Se construye la imagen del servicio y se etiqueta como inventario:1.2.' },
  { name: 'Despliegue', tool: 'OpenShift', detail: 'Se inicia una réplica de v1.2. La versión estable continúa recibiendo las solicitudes.' },
  { name: 'Disponibilidad', tool: 'GET /health', detail: 'La comprobación de disponibilidad determina si la nueva réplica puede recibir tráfico.' },
];
const outcomes = {
  ready: ['Versión preparada', 'Despliega v1.2 o simula un fallo en la comprobación de disponibilidad. La versión estable es v1.1.'],
  success: ['HTTP 200 · Despliegue completado', 'La réplica está lista y recibe las solicitudes. El despliegue terminó y se retiró la versión anterior.'],
  failed: ['HTTP 503 · Nueva versión sin tráfico', 'La réplica v1.2 no está disponible. La versión anterior sigue atendiendo las solicitudes. Revierte el despliegue para retirar la réplica fallida.'],
  reverting: ['Revirtiendo el cambio', 'Se retira la réplica de v1.2 y se comprueba el estado de v1.1.'],
  restored: ['HTTP 200 · Versión estable restaurada', 'Se retiró v1.2 y se verificó v1.1. Antes de reintentar, revisaría los registros de arranque y la configuración de la réplica fallida.'],
};
type State = { phase: keyof typeof outcomes } | { phase: 'running'; step: number; fail: boolean };

const labels = { waiting: 'Pendiente', active: 'En curso', passed: 'Correcto', error: 'Error', reverted: 'Revertido' };
const marks = { waiting: '○', active: '◌', passed: '✓', error: '×', reverted: '↶' };

function status(state: State, i: number): keyof typeof marks {
  if (state.phase === 'ready') return 'waiting';
  if (state.phase === 'running') {
    if (state.step === i) return 'active';
    if (state.step < i) return 'waiting';
  }
  if (state.phase === 'failed' && i === 3) return 'error';
  if (state.phase === 'reverting' && i >= 2) return 'active';
  if (state.phase === 'restored' && i === 2) return 'reverted';
  return 'passed';
}

function nextPhase(state: State): State | undefined {
  if (state.phase === 'reverting') return { phase: 'restored' };
  if (state.phase !== 'running') return;
  if (state.step + 1 < pipeline.length) return { ...state, step: state.step + 1 };
  return { phase: state.fail ? 'failed' : 'success' };
}

export default function Deployment() {
  const [state, setState] = useState<State>({ phase: 'ready' });
  const running = state.phase === 'running';
  const busy = running || state.phase === 'reverting';
  const live = state.phase === 'success' ? 'v1.2' : 'v1.1';

  useEffect(() => {
    const next = nextPhase(state);
    if (!next) return;
    const timer = window.setTimeout(() => setState(next), 900);
    return () => window.clearTimeout(timer);
  }, [state]);

  const scenario = state.phase === 'failed' || (state.phase === 'running' && state.fail)
    ? 'Fallo de disponibilidad'
    : state.phase === 'restored' || state.phase === 'reverting' ? 'Reversión' : 'Entrega de una versión';
  const [title, description] = state.phase === 'running'
    ? [`Etapa ${state.step + 1} de ${pipeline.length} · ${pipeline[state.step].name}`, pipeline[state.step].detail]
    : outcomes[state.phase];

  return (
    <article aria-labelledby="deploy-title">
      <header className="lab-heading">
        <div><p className="lab-kicker">Simulación local · Servicio ficticio</p><h3 id="deploy-title">Despliegue en OpenShift</h3></div>
        <span className="lab-live">En servicio <strong>{live}</strong></span>
      </header>
      <p className="lab-question">Servicio de inventario <span className="lab-version">v1.1 → v1.2</span></p>
      <div className="lab-map">
        <p className="lab-scope">Pipeline CI/CD · {scenario}</p>
        <ol className="lab-flow lab-quad" aria-label="Estado del despliegue">
          {pipeline.map(({ name, tool }, i) => {
            const flag = status(state, i);
            return (
              <li className="lab-station" key={name} data-status={flag}>
                <div className="lab-node">
                  <span className="lab-indicator"><b aria-hidden="true">{marks[flag]}</b>{labels[flag]}</span>
                  <strong>{name}</strong><small>{tool}</small>
                </div>
                {i < pipeline.length - 1 && <div className="lab-arrow" aria-hidden="true" data-passed={flag === 'passed'} />}
              </li>
            );
          })}
        </ol>
      </div>
      <div className="lab-bottom">
        <div role="status" aria-atomic="true">
          <h4>{title}</h4><p>{description}</p>
        </div>
        <div className="lab-actions">
          {state.phase === 'ready' || running ? (
            <>
              <button className="button button-secondary" type="button" disabled={busy} onClick={() => setState({phase:'running', step:0, fail:true})}>Simular un fallo</button>
              <button className="button button-primary" type="button" disabled={busy} onClick={() => setState({phase:'running', step:0, fail:false})}>Desplegar v1.2</button>
            </>
          ) : state.phase === 'failed' || state.phase === 'reverting' ? (
            <button className="button button-primary" type="button" disabled={busy} onClick={() => setState({phase:'reverting'})}>Revertir a v1.1</button>
          ) : (
            <button className="button button-primary" type="button" onClick={() => setState({phase:'ready'})}>Reiniciar simulación <span aria-hidden="true">↺</span></button>
          )}
        </div>
      </div>
    </article>
  );
}
