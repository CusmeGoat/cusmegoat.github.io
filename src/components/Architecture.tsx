import { useState } from 'react';

const symbols = {
  user: 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2',
  system: 'M3 4h18v13H3ZM8 21h8M12 17v4M3 8h18',
  mobile: 'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1M10 5h4M11 19h2',
  api: 'M12 2 3 6v6c0 5 6 9 9 10 3-1 9-5 9-10V6ZM8 12l3 3 5-6',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
  data: 'M3 6a9 4 0 1 0 18 0 9 4 0 1 0-18 0v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0',
  file: 'M5 2h9l5 5v15H5ZM14 2v6h5M9 12h6M9 16h5',
  code: 'm7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
};

interface Element {
  name: string;
  kind: string;
  icon: keyof typeof symbols;
  description: string;
  relation?: string;
}

interface Level {
  label: string;
  scope: string;
  nodes: Element[];
}

// This is a public, simplified view of one use case, not the private implementation.
const levels: Level[] = [
  {
    label: 'Contexto',
    scope: 'Persona y sistema de software',
    nodes: [
      { name: 'Socio', kind: 'Persona', icon: 'user', relation: 'Consulta',
        description: 'Un socio de una asociación agrícola de Daule necesita consultar un trámite sin desplazarse a la sede.' },
      { name: 'AgroCommunity', kind: 'Sistema de software', icon: 'system',
        description: 'El sistema permite consultar documentos de la asociación. Cada resultado conserva una referencia para que el socio pueda comprobar la información.' },
    ],
  },
  {
    label: 'Contenedores',
    scope: 'AgroCommunity / recorrido de lectura',
    nodes: [
      { name: 'App móvil', kind: 'React Native', icon: 'mobile', relation: 'HTTPS',
        description: 'La app envía la pregunta y el token de sesión a la API. El teléfono no necesita almacenar ni indexar la colección de documentos.' },
      { name: 'API REST', kind: 'Node.js · Express', icon: 'api', relation: 'Consulta',
        description: 'La API valida el token JWT del socio y delega la consulta documental al servicio de búsqueda. Así la autenticación queda separada del procesamiento de PDF.' },
      { name: 'Búsqueda', kind: 'Python · FastAPI', icon: 'search', relation: 'SQL',
        description: 'El servicio transforma la pregunta en una representación vectorial y busca fragmentos relacionados. Los PDF se indexan previamente para evitar releerlos en cada consulta.' },
      { name: 'Datos', kind: 'PostgreSQL · pgvector', icon: 'data',
        description: 'La búsqueda por similitud recupera los fragmentos más cercanos a la pregunta. El servicio devuelve el texto y su fuente a la aplicación a través de la API.' },
    ],
  },
  {
    label: 'Componentes',
    scope: 'Servicio de búsqueda / diseño ilustrativo',
    nodes: [
      { name: 'Entrada', kind: 'Controlador HTTP', icon: 'api', relation: 'Texto',
        description: 'El controlador valida que la pregunta tenga contenido. Delega la búsqueda sin conocer cómo se almacenan los documentos.' },
      { name: 'Vectorización', kind: 'Adaptador de modelo', icon: 'code', relation: 'Vector',
        description: 'El adaptador representa la pregunta con el mismo modelo que los fragmentos indexados para que sus vectores sean comparables.' },
      { name: 'Recuperación', kind: 'Repositorio', icon: 'search', relation: 'Pasajes',
        description: 'El repositorio consulta pgvector. Conserva el texto, el documento y la página de cada coincidencia para no perder su procedencia.' },
      { name: 'Respuesta', kind: 'Formateador', icon: 'file',
        description: 'El formateador vincula los fragmentos con sus fuentes. Si no hay evidencia suficiente, puede devolver una respuesta sin resultados.' },
    ],
  },
  {
    label: 'Código',
    scope: 'Recuperación / modelo de clases ilustrativo',
    nodes: [
      { name: 'Buscador', kind: '+ buscar(vector)', icon: 'code', relation: '0..*',
        description: 'El contrato de búsqueda acepta un vector y devuelve una lista de coincidencias. Una lista vacía representa una consulta sin resultados.' },
      { name: 'Coincidencia', kind: '+ texto: string', icon: 'file', relation: '1 fuente',
        description: 'Cada resultado contiene el fragmento encontrado y una referencia a su fuente. El texto se puede presentar sin exponer la representación vectorial.' },
      { name: 'Fuente', kind: '+ página: int', icon: 'file',
        description: 'La fuente identifica el documento y la página original. Separarla del texto facilita mostrar la cita en la aplicación móvil.' },
    ],
  },
];

export default function Architecture() {
  const [level, setLevel] = useState(1);
  const [step, setStep] = useState(0);
  const { nodes, scope } = levels[level];
  const node = nodes[step];
  const result = step === nodes.length;
  const last = step === nodes.length - 1;

  return (
    <article aria-labelledby="agro-title">
      <header className="lab-heading">
        <div><p className="lab-kicker">Proyecto de tesis</p><h3 id="agro-title">AgroCommunity</h3></div>
        <div className="lab-options" role="group" aria-label="Nivel del modelo C4">
          {levels.map(({ label }, i) => (
            <button type="button" key={label} aria-pressed={level === i}
              onClick={() => { setLevel(i); setStep(0); }}>
              <span>C{i + 1}</span> {label}
            </button>
          ))}
        </div>
      </header>
      <p className="lab-question">¿Qué necesito para solicitar un certificado de afiliación?</p>
      <div className="lab-map">
        <p className="lab-scope">{scope}</p>
        <div className={nodes.length === 4 ? 'lab-flow lab-quad' : 'lab-flow'} role="group" aria-label={scope}>
          {nodes.map(({ name, kind, icon, relation }, i) => (
            <div className="lab-station" key={name}>
              <button type="button" className="lab-node" aria-pressed={step === i} onClick={() => setStep(i)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={symbols[icon]} /></svg>
                <strong>{name}</strong><small>{kind}</small>
              </button>
              {relation && <div className="lab-arrow" data-passed={step > i}><span>{relation}</span></div>}
            </div>
          ))}
        </div>
      </div>
      <div className="lab-bottom">
        <div role="status" aria-atomic="true">
          <h4>{result ? 'Respuesta de ejemplo · Datos ficticios' : `${step + 1} de ${nodes.length} · ${node.name}`}</h4>
          <p>{result ? 'Presenta el formulario y una copia de tu identificación en secretaría. Puedes comprobarlo en la Guía de trámites de la asociación, página 3.' : node.description}</p>
        </div>
        <div className="lab-actions">
          <button type="button" className="lab-back" disabled={step === 0} aria-label="Paso anterior" onClick={() => setStep(step - 1)}>←</button>
          <button type="button" className="button button-primary" onClick={() => setStep(result ? 0 : step + 1)}>
            {result ? 'Reiniciar' : last ? 'Ver respuesta' : 'Siguiente paso'} <span aria-hidden="true">{result ? '↺' : '→'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
