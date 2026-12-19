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
  summary: string;
  category: string;
  technologies: string[];
  example?: 'agrocommunity' | 'documentacion' | 'bolsillo';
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
      summary: 'Desarrollé una app para una asociación agrícola de Daule. Una búsqueda semántica encuentra la respuesta a cada consulta y muestra la página del PDF que la respalda.',
      category: 'Proyecto de tesis · 2026',
      technologies: ['React Native', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'pgvector', 'Python', 'FastAPI', 'JWT'],
      example: 'agrocommunity',
    },
    {
      title: 'Documentación Automatizada',
      summary: 'Creé un generador que lee proyectos Maven y configuraciones de OpenShift desde Git. Prepara borradores de Word y Excel para que el equipo revise cada pase a producción.',
      category: 'DevOps · primera versión',
      technologies: ['Python', 'Flask', 'Git', 'Maven', 'OpenShift 4', 'OOXML'],
      example: 'documentacion',
    },
    {
      title: 'Mi Bolsillo',
      summary: 'Creé una app para registrar gastos, programar pagos recurrentes y consultar el saldo del mes. Usé Supabase para que cada persona vea solo sus movimientos desde cualquier dispositivo.',
      category: 'Proyecto personal · primera versión',
      technologies: ['React', 'TypeScript', 'Vite', 'Supabase', 'PostgreSQL'],
      example: 'bolsillo',
    },
  ],
  workProjects: [
    {
      title: 'Portal de gestión de distribuidores',
      category: 'Desarrollo full stack · empresa',
      summary: 'Desarrollé flujos de registro, consulta, edición y aprobación. Integré frontend, servicios REST y datos en Oracle. También participé en la adaptación y despliegue de sus aplicaciones en OpenShift 4.',
      technologies: ['Angular', 'TypeScript', 'PrimeNG', 'Java 17', 'Spring Boot', 'Oracle', 'OpenShift 4'],
    },
    {
      title: 'Motor de decisión crediticia',
      category: 'Servicios y reglas de negocio · empresa',
      summary: 'Ajusté las reglas que determinan si una orden se aprueba o pasa a revisión crediticia. Añadí mensajes en Angular para que los analistas vean el motivo de la decisión.',
      technologies: ['Java', 'Spring', 'Angular', 'Oracle', 'MongoDB', 'RabbitMQ'],
    },
    {
      title: 'Carga masiva para procesos de crédito',
      category: 'Datos e integración · empresa',
      summary: 'Implementé la carga de clientes desde Excel a Oracle. Añadí una bitácora, búsqueda y exportación de resultados para que el equipo pueda revisar cada lote.',
      technologies: ['Oracle SQL', 'Excel'],
    },
    {
      title: 'Intercambio protegido de listas',
      category: 'Seguridad e integración · empresa',
      summary: 'Colaboré en la transferencia de archivos entre una aplicación local y un portal. Incorporamos una verificación con HMAC-SHA256 para detectar alteraciones en los archivos recibidos.',
      technologies: ['Python', 'Angular', 'Java', 'Spring Boot', 'PL/SQL', 'HMAC-SHA256'],
    },
    {
      title: 'Migraciones y entrega en OpenShift 4',
      category: 'DevOps · empresa',
      summary: 'Ajusté imágenes y manifiestos por ambiente, revisé pipelines de Jenkins, resultados de SonarQube y el estado de servicios. Configuré recursos de proyectos para los despliegues y apoyé pruebas y puesta en producción.',
      technologies: ['GitLab', 'Jenkins', 'Docker', 'SonarQube', 'Kubernetes', 'OpenShift 4'],
    },
    {
      title: 'Integración de solicitudes y monitoreo',
      category: 'Full Stack y observabilidad · empresa',
      summary: 'Trabajé en un flujo que normaliza solicitudes, las guarda en MySQL y las expone mediante una API para la interfaz Angular. El ambiente con Docker Compose incluye Grafana y sus tableros.',
      technologies: ['Angular', 'Java', 'Spring Boot', 'MySQL', 'Docker Compose', 'Grafana'],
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
