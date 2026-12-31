export interface Experience {
  role: string;
  organization: string;
  period: string;
  type?: string;
  summary: string;
}

export interface Capability {
  title: string;
  technologies: string[];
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
  email: string;
  github: string;
  linkedin: string;
  cvFormats: CvFormat[];
  experience: Experience[];
  capabilities: Capability[];
  projects: FeaturedProject[];
  workProjects: FeaturedProject[];
  training: Training[];
}

export const profile: Profile = {
  name: 'José Carlos Cusme Montenegro',
  role: 'Ingeniero en Sistemas de Información · Full Stack & DevOps',
  location: 'Guayaquil, Ecuador',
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
      summary: 'Desarrollo aplicaciones con Angular y Spring Boot. Integro servicios REST con Oracle y MongoDB y automatizo despliegues con Jenkins y OpenShift 4.',
    },
    {
      role: 'Pasante desarrollador',
      organization: 'HITSS Ecuador',
      period: 'Jul 2025 — dic 2025',
      summary: 'Trabajé con PL/SQL y servicios REST. Probé las integraciones con Postman y documenté los cambios.',
    },
    {
      role: 'Asistente en desarrollo y soporte técnico',
      organization: 'ARCSA',
      period: 'Ene 2025 — mar 2025',
      type: 'Prácticas preprofesionales',
      summary: 'Resolví incidencias de software, configuré cuentas de correo y respaldé información.',
    },
  ],
  capabilities: [
    { title: 'Full Stack', technologies: ['Java', 'Spring Boot', 'Angular', 'TypeScript'] },
    { title: 'Datos', technologies: ['Oracle', 'PL/SQL', 'MongoDB', 'PostgreSQL'] },
    { title: 'DevOps', technologies: ['Jenkins', 'GitLab CI/CD', 'Docker', 'Kubernetes', 'OpenShift 4'] },
    { title: 'Móvil y API', technologies: ['React Native', 'Node.js', 'Python'] },
  ],
  projects: [
    {
      title: 'AgroCommunity',
      summary: 'Desarrollé una app para una asociación agrícola de Daule. El chat usa búsqueda semántica y cita la página del documento que responde a cada pregunta.',
      category: 'Proyecto de tesis · 2026',
      technologies: ['React Native', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'pgvector', 'Python', 'FastAPI', 'JWT'],
      example: 'agrocommunity',
    },
    {
      title: 'Documentación Automatizada',
      summary: 'Creé una herramienta que lee proyectos Maven y configuraciones de OpenShift para preparar los documentos de cada despliegue en Word y Excel.',
      category: 'DevOps',
      technologies: ['Python', 'Flask', 'Git', 'Maven', 'OpenShift 4', 'OOXML'],
      example: 'documentacion',
    },
    {
      title: 'Mi Bolsillo',
      summary: 'Creé una app para registrar gastos, programar pagos y consultar el saldo mensual. Cada usuario puede ver sus movimientos desde cualquier dispositivo.',
      category: 'Proyecto personal',
      technologies: ['React', 'TypeScript', 'Vite', 'Supabase', 'PostgreSQL'],
      example: 'bolsillo',
    },
  ],
  workProjects: [
    {
      title: 'Portal de gestión de distribuidores',
      category: 'Desarrollo full stack',
      summary: 'Integré formularios de registro y aprobación con servicios REST y Oracle. También participé en la migración a OpenShift 4.',
      technologies: ['Angular', 'TypeScript', 'PrimeNG', 'Java 17', 'Spring Boot', 'Oracle', 'OpenShift 4'],
    },
    {
      title: 'Motor de decisión crediticia',
      category: 'Servicios y reglas de negocio',
      summary: 'Ajusté las reglas de evaluación y mostré a los analistas por qué una solicitud requiere revisión.',
      technologies: ['Java', 'Spring', 'Angular', 'Oracle', 'MongoDB', 'RabbitMQ'],
    },
    {
      title: 'Carga masiva para procesos de crédito',
      category: 'Datos e integración',
      summary: 'Implementé la importación de clientes desde Excel a Oracle y una bitácora para consultar y exportar los resultados de cada lote.',
      technologies: ['Oracle SQL', 'Excel'],
    },
    {
      title: 'Intercambio protegido de listas',
      category: 'Seguridad e integración',
      summary: 'Colaboré en la transferencia de archivos entre una aplicación local y un portal. Añadimos una verificación para detectar alteraciones.',
      technologies: ['Python', 'Angular', 'Java', 'Spring Boot', 'PL/SQL', 'HMAC-SHA256'],
    },
    {
      title: 'Migraciones y entrega en OpenShift 4',
      category: 'DevOps',
      summary: 'Adapté imágenes y manifiestos a cada ambiente. Revisé los pipelines de Jenkins y comprobé el estado de los servicios tras el despliegue.',
      technologies: ['GitLab', 'Jenkins', 'Docker', 'SonarQube', 'Kubernetes', 'OpenShift 4'],
    },
    {
      title: 'Integración de solicitudes y monitoreo',
      category: 'Full Stack y observabilidad',
      summary: 'Integré la consulta de solicitudes en Angular con una API y MySQL. El equipo supervisa el entorno con tableros de Grafana.',
      technologies: ['Angular', 'Java', 'Spring Boot', 'MySQL', 'Docker Compose', 'Grafana'],
    },
  ],
  training: [
    { title: 'OpenShift 4.20 and Docker: From Zero to Production', area: 'Contenedores' },
    { title: 'Jenkins: Beginner to Pro, Learn CI/CD Pipelines & Automation', area: 'CI/CD' },
    { title: 'Oracle PL/SQL avanzado', area: 'Datos' },
    { title: 'AWS Cloud Practitioner Essentials', area: 'Fundamentos de nube' },
  ],
};
