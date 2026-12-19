export interface Experience {
  role: string;
  organization: string;
  period: string;
  type?: string;
  summary: string;
  highlights: string[];
}

export interface Capability {
  number: string;
  title: string;
  description: string;
  technologies: string[];
  details: string[];
}

export interface Training {
  title: string;
  area: string;
}

export interface FeaturedProject {
  title: string;
  summary?: string;
  category: string;
  challenge: string;
  contribution: string;
  outcome?: string;
  technologies: string[];
  disclosure: string;
  process?: string[];
  example?: 'agrocommunity' | 'documentacion' | 'bolsillo';
  detail?: { title: string; description: string };
}

interface CvFormat {
  label: string;
  description: string;
  href: string;
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  introduction: string;
  about: string;
  email: string;
  github: string;
  linkedin: string;
  cvFormats: CvFormat[];
  experience: Experience[];
  capabilities: Capability[];
  stack: string[];
  projects: FeaturedProject[];
  workProjects: FeaturedProject[];
  languages: string[];
  training: Training[];
}

export const profile: Profile = {
  name: 'José Carlos Cusme Montenegro',
  role: 'Ingeniero en Sistemas de Información · Full Stack & DevOps',
  location: 'Guayaquil, Ecuador',
  introduction:
    'Desarrollo soluciones que conectan interfaces, servicios y datos. También participo en la automatización que permite llevarlas a cada ambiente con mayor consistencia.',
  about:
    'En HITSS Ecuador trabajo con Java, Spring Boot, Angular, APIs REST, Oracle y MongoDB. Mi experiencia también abarca pipelines CI/CD, contenedores y despliegues en OpenShift. Me interesa entender el recorrido completo de una solución: desde la necesidad de quien la usa hasta su operación.',
  email: 'cusmegoat2003@hotmail.com',
  github: 'https://github.com/CusmeGoat',
  linkedin: 'https://www.linkedin.com/in/jose-carlos-cusme-montenegro-a87b432b0/',
  cvFormats: [
    {
      label: 'PDF',
      description: 'Para leer, imprimir o compartir',
      href: '/cv-jose-carlos-cusme-montenegro.pdf',
    },
    {
      label: 'Word (.docx)',
      description: 'Documento editable',
      href: '/cv-jose-carlos-cusme.docx',
    },
  ],
  experience: [
    {
      role: 'Desarrollador full stack / Ingeniero de proyectos',
      organization: 'HITSS Ecuador',
      period: 'Ene 2026 — actualidad',
      summary:
        'Desarrollo y mantenimiento de soluciones empresariales, desde la interfaz hasta la integración de datos y el despliegue.',
      highlights: [
        'Implementación de flujos de registro, consulta, edición y validación con Angular, Java y Spring Boot.',
        'Integración de APIs REST y trabajo con Oracle SQL/PLSQL y MongoDB.',
        'Configuración de pipelines CI/CD, Dockerfiles y manifiestos para Kubernetes y OpenShift 4.',
        'Apoyo a pruebas, análisis de logs y despliegues en diferentes ambientes.',
      ],
    },
    {
      role: 'Pasante desarrollador',
      organization: 'HITSS Ecuador',
      period: 'Jul 2025 — dic 2025',
      summary:
        'Participación en desarrollo, pruebas y documentación técnica de soluciones empresariales.',
      highlights: [
        'Trabajo con frontend, backend, PL/SQL y servicios REST.',
        'Uso de Postman, Jenkins, SonarQube y OpenShift 4 en el ciclo de desarrollo.',
      ],
    },
    {
      role: 'Asistente en desarrollo y soporte técnico',
      organization: 'ARCSA',
      period: 'Ene 2025 — mar 2025',
      type: 'Prácticas preprofesionales',
      summary:
        'Atención de incidencias y apoyo a actividades de desarrollo y soporte institucional.',
      highlights: [
        'Instalación y mantenimiento de software y equipos.',
        'Configuración de herramientas de correo y respaldo de información.',
      ],
    },
  ],
  capabilities: [
    {
      number: '01',
      title: 'Desarrollo Full Stack',
      description:
        'Construyo interfaces y servicios que responden a procesos reales, con atención a la integración y al mantenimiento.',
      technologies: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'APIs REST'],
      details: [
        'Desarrollo de interfaces y flujos de registro, consulta, edición y validación con Angular.',
        'Implementación e integración de servicios REST con Java y Spring Boot.',
        'Pruebas funcionales de endpoints y apoyo a la resolución de incidencias con Postman.',
      ],
    },
    {
      number: '02',
      title: 'Datos e integración',
      description:
        'Trabajo con consultas, procedimientos y modelos de datos para conectar aplicaciones con sus fuentes de información.',
      technologies: ['Oracle SQL', 'PL/SQL', 'MongoDB', 'PostgreSQL'],
      details: [
        'Consultas y lógica de datos con Oracle SQL y PL/SQL.',
        'Integración de aplicaciones con datos relacionales y documentos en MongoDB.',
        'Uso de PostgreSQL en proyectos personales.',
      ],
    },
    {
      number: '03',
      title: 'DevOps y despliegue',
      description:
        'Participo en la automatización de entrega y en la configuración de recursos para ejecutar aplicaciones en distintos ambientes.',
      technologies: ['Jenkins', 'GitLab CI/CD', 'Docker', 'Kubernetes', 'OpenShift 4'],
      details: [
        'Configuración de pipelines CI/CD y acompañamiento de despliegues en varios ambientes.',
        'Creación de Dockerfiles y manifiestos para Kubernetes y OpenShift 4.',
        'Administración de recursos de proyecto y análisis de logs durante pruebas y soporte.',
      ],
    },
    {
      number: '04',
      title: 'Exploración personal',
      description:
        'Amplío mi práctica con aplicaciones móviles, servicios y herramientas desarrolladas fuera de mi trabajo principal.',
      technologies: ['React Native', 'Node.js', 'Python', 'FastAPI', 'pgvector'],
      details: [
        'Exploración de aplicaciones móviles con React Native y TypeScript.',
        'Desarrollo personal con Node.js, Python y PostgreSQL.',
        'Interés por conectar nuevas herramientas con necesidades concretas.',
      ],
    },
  ],
  stack: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'JavaScript', 'Oracle SQL', 'PL/SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'APIs REST', 'JWT', 'Jenkins', 'GitLab', 'GitHub', 'Docker', 'Kubernetes', 'OpenShift 4', 'Nginx', 'Postman', 'SonarQube', 'React Native', 'Node.js', 'Express', 'Python', 'FastAPI', 'pgvector', 'RabbitMQ', 'PrimeNG', 'C#', '.NET', 'Dart', 'Flutter', 'TypeORM', 'Power BI', 'Playwright', 'MCP', 'AWS'],
  projects: [
    {
      title: 'AgroCommunity',
      summary: 'Desarrollé una app para que los socios de una asociación agrícola de Daule consulten sus documentos desde el celular. Cada respuesta indica en qué página del PDF pueden verificarla.',
      category: 'Proyecto de tesis · 2026',
      challenge: 'Una asociación agrícola de Daule necesitaba mejorar la comunicación con sus socios y darles acceso remoto a documentos institucionales que antes debían consultar presencialmente.',
      contribution: 'Desarrollé la aplicación móvil y conecté sus consultas con una API. Integré un backend para documentos y autenticación, además de un servicio que indexa PDF y recupera fragmentos relevantes desde una base vectorial para responder preguntas sobre el contenido.',
      outcome: 'La solución reúne documentos y permite consultarlos mediante una búsqueda semántica con referencia a las fuentes.',
      technologies: ['React Native', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'pgvector', 'Python', 'FastAPI', 'JWT'],
      disclosure: 'Aplicación móvil · comunicación y consulta documental',
      process: ['Documentos', 'Búsqueda semántica', 'Respuesta con fuentes'],
      example: 'agrocommunity',
    },
    {
      title: 'Documentación Automatizada',
      summary: 'Creé una herramienta que lee un repositorio Git y prepara los borradores de Word y Excel de un pase a producción. El equipo revisa las fuentes y completa las aprobaciones.',
      category: 'DevOps · primera versión',
      challenge: 'Preparar los documentos de un pase a producción requiere reunir información del código y completar datos que solo conoce el equipo que ejecuta el cambio.',
      contribution: 'Construí un generador local que lee un repositorio Git, recoge datos del pase en un formulario y prepara borradores de Word y Excel. El primer lector cubre proyectos Maven con manifiestos de OpenShift 4.',
      outcome: 'Entrega los borradores, un registro de fuentes y un ZIP para revisión. Los datos de ejecución y las aprobaciones quedan pendientes hasta que el equipo los confirme.',
      disclosure: 'Herramienta local para preparar pases a producción',
      technologies: ['Python', 'Flask', 'Git', 'Maven', 'OpenShift 4', 'OOXML'],
      process: ['Leer el repositorio', 'Completar el pase', 'Generar borradores'],
      example: 'documentacion',
      detail: {
        title: 'Skill de desarrollo · solid-documentacion',
        description: 'Escribí una guía para ampliar y revisar la herramienta. Por ejemplo, un lector para otro tipo de repositorio puede incorporarse sin cambiar el formulario ni los renderizadores de Office.',
      },
    },
    {
      title: 'Bolsillo Claro',
      summary: 'Construí una aplicación web para registrar ingresos y gastos desde el celular o el computador. Cada movimiento actualiza el saldo del mes y se sincroniza a través de Supabase.',
      category: 'Proyecto personal · primera versión',
      challenge: 'Registrar ingresos y gastos y consultar cuánto queda disponible durante el mes desde el celular o el computador.',
      contribution: 'Desarrollé una aplicación web adaptable con reglas de dinero y fechas separadas de la interfaz. Usé Supabase para autenticar y guardar los movimientos, con acceso a los mismos datos desde ambos dispositivos.',
      outcome: 'Cada movimiento actualiza el resumen de ingresos, gastos y saldo del mes.',
      disclosure: 'Aplicación web de finanzas personales',
      technologies: ['React', 'TypeScript', 'Vite', 'Supabase', 'PostgreSQL'],
      process: ['Registrar un gasto', 'Guardar el movimiento', 'Actualizar el resumen'],
      example: 'bolsillo',
    },
  ],
  workProjects: [
    {
      title: 'Portal de gestión de distribuidores',
      category: 'Desarrollo full stack · empresa',
      challenge: 'Reunir en un portal solicitudes, aprobaciones y transferencias de procesos de gestión de distribuidores.',
      contribution: 'Desarrollé flujos de registro, consulta, edición y aprobación; integré frontend, servicios REST y datos en Oracle. También participé en la adaptación y despliegue de sus aplicaciones en OpenShift 4.',
      technologies: ['Angular', 'TypeScript', 'PrimeNG', 'Java 17', 'Spring Boot', 'Oracle', 'OpenShift 4'],
      disclosure: 'Descripción general · repositorio privado',
    },
    {
      title: 'Motor de decisión crediticia',
      category: 'Servicios y reglas de negocio · empresa',
      challenge: 'Evaluar solicitudes de servicios móviles y fijos con reglas de crédito y riesgo para decidir si continúan o pasan a revisión.',
      contribution: 'Participé en mejoras de servicios backend e interfaz: validaciones, reglas de evaluación, mensajes de diagnóstico para analistas, ajustes de datos y revisión del flujo de solicitudes.',
      technologies: ['Java', 'Spring', 'Angular', 'Oracle', 'MongoDB', 'RabbitMQ'],
      disclosure: 'Descripción general · repositorio privado',
    },
    {
      title: 'Carga masiva para procesos de crédito',
      category: 'Datos e integración · empresa',
      challenge: 'Incorporar grandes conjuntos de clientes desde archivos Excel y facilitar su consulta posterior.',
      contribution: 'Implementé la carga hacia Oracle y funciones de consulta paginada, búsqueda, exportación y bitácora para dar seguimiento al procesamiento.',
      technologies: ['Oracle SQL', 'Excel'],
      disclosure: 'Descripción general · repositorio privado',
    },
    {
      title: 'Intercambio protegido de listas',
      category: 'Seguridad e integración · empresa',
      challenge: 'Permitir la entrega de listas sensibles entre una aplicación local y un portal sin exponer su contenido durante el intercambio.',
      contribution: 'Trabajé en el flujo de carga local y recepción en el portal, con tratamiento controlado de los archivos y validación de integridad mediante HMAC-SHA256.',
      technologies: ['Python', 'Angular', 'Java', 'Spring Boot', 'PL/SQL', 'HMAC-SHA256'],
      disclosure: 'Descripción general · repositorio privado',
    },
    {
      title: 'Migraciones y entrega en OpenShift 4',
      category: 'DevOps · empresa',
      challenge: 'Adaptar el despliegue de aplicaciones existentes a OpenShift 4 y mantener su operación en distintos ambientes.',
      contribution: 'Ajusté imágenes y manifiestos por ambiente, revisé pipelines de Jenkins, resultados de SonarQube y el estado de servicios. Configuré recursos de proyectos para los despliegues y apoyé pruebas y puesta en producción.',
      technologies: ['GitLab', 'Jenkins', 'Docker', 'SonarQube', 'Kubernetes', 'OpenShift 4'],
      disclosure: 'Descripción general · repositorios privados',
    },
    {
      title: 'Integración de solicitudes y monitoreo',
      category: 'Full Stack y observabilidad · empresa',
      challenge: 'Dar visibilidad a solicitudes de un sistema interno mediante una interfaz de consulta y un tablero de métricas.',
      contribution: 'Trabajé en un flujo que normaliza solicitudes, las guarda en MySQL y las expone mediante una API para la interfaz Angular. El ambiente con Docker Compose incluye Grafana y sus tableros.',
      technologies: ['Angular', 'Java', 'Spring Boot', 'MySQL', 'Docker Compose', 'Grafana'],
      disclosure: 'Descripción general · repositorios privados',
    },
  ],
  languages: ['Java', 'TypeScript', 'JavaScript', 'Python', 'SQL / PL/SQL', 'C#', 'Dart'],
  training: [
    { title: 'OpenShift 4.20 and Docker: From Zero to Production', area: 'Contenedores' },
    { title: 'Jenkins: Beginner to Pro, Learn CI/CD Pipelines & Automation', area: 'CI/CD' },
    { title: 'Oracle PL/SQL avanzado', area: 'Datos' },
    { title: 'AWS Cloud Practitioner Essentials', area: 'Fundamentos de nube' },
  ],
};
