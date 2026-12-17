"""Información del CV público compartida por Word y PDF."""

EMAIL = "cusmegoat2003@hotmail.com"
NAME = "José Carlos Cusme Montenegro"
ROLE = "Ingeniero en Sistemas de Información  |  Full Stack y DevOps"
PORTFOLIO = "https://cusmegoat.github.io/"
GITHUB = "https://github.com/CusmeGoat"
LINKEDIN = "https://www.linkedin.com/in/jose-carlos-cusme-montenegro-a87b432b0/"

SUMMARY = (
    "Desarrollador full stack en HITSS Ecuador. Construyo sistemas de evaluación crediticia y gestión de "
    "distribuidores con Java, Spring Boot, Angular, Oracle y MongoDB. Mi trabajo abarca las reglas de negocio, "
    "la integración de servicios y los despliegues en OpenShift 4 con Jenkins y GitLab CI/CD. En mis proyectos "
    "aplico el modelo C4 para documentar cómo se comunican las aplicaciones y qué datos comparten."
)

JOBS = [
    (
        "Desarrollador full stack / Ingeniero de proyectos",
        "HITSS Ecuador",
        "Enero de 2026 - actualidad",
        [
            "Ajusté en Java las reglas que determinan si una orden de venta se aprueba o pasa a revisión crediticia. Añadí mensajes en Angular para que los analistas identifiquen el motivo de la revisión.",
            "Implementé la carga masiva de clientes desde Excel a Oracle para los procesos de crédito corporativo y masivo. Añadí una bitácora de procesamiento, búsqueda, consultas paginadas y exportación de resultados.",
            "Desarrollé los flujos de registro y aprobación de distribuidores con Angular y PrimeNG. Integré las API REST de Spring Boot con Oracle y colaboré en la gestión de roles, permisos y notificaciones.",
            "Configuré pipelines de Jenkins y GitLab CI/CD para desplegar aplicaciones en OpenShift 4. Preparé imágenes Docker y manifiestos de Kubernetes, y definí cuotas y límites de CPU y memoria por proyecto.",
            "Apoyé migraciones y despliegues en producción. Preparé scripts SQL para aplicar y revertir cambios, ejecuté pruebas por ambiente y analicé registros de los servicios para diagnosticar incidencias.",
            "Colaboré en el intercambio de archivos entre una aplicación local y un portal. Incorporamos una verificación con HMAC-SHA256 para detectar alteraciones en los archivos recibidos.",
            "Contribuí a un flujo que normaliza solicitudes, las almacena en MySQL y las expone a Angular mediante una API de Spring Boot. El entorno en Docker Compose incluye tableros de Grafana.",
        ],
    ),
    (
        "Pasante desarrollador",
        "HITSS Ecuador",
        "Julio de 2025 - diciembre de 2025",
        [
            "Apoyé el desarrollo y la documentación de interfaces, servicios REST y consultas PL/SQL. Verifiqué servicios con Postman, revisé compilaciones en Jenkins y resultados de SonarQube, y probé aplicaciones en OpenShift 4.",
        ],
    ),
    (
        "Asistente en desarrollo y soporte técnico",
        "ARCSA",
        "Enero de 2025 - marzo de 2025  |  Prácticas preprofesionales",
        [
            "Atendí incidencias, instalé software y realicé mantenimiento de equipos. Configuré Outlook, respaldé archivos de Zimbra y apoyé al equipo de desarrollo.",
        ],
    ),
]

EDUCATION = [
    (
        "Ingeniería en Sistemas de Información",
        "Universidad de Guayaquil, Facultad de Ingeniería Industrial. Título obtenido.",
    ),
    ("Bachiller", "Colegio Fiscal Carlos Estarellas Avilés."),
]

PROJECTS = [
    (
        "AgroCommunity",
        "Proyecto de tesis  |  2026",
        "#agrocommunity",
        [
            "Desarrollé una aplicación en React Native y TypeScript para que los socios de una asociación agrícola de Daule pudieran consultar documentos sin trasladarse a la sede.",
            "Integré una API de Node.js y Express con autenticación JWT y un servicio en Python y FastAPI. El servicio indexa los PDF en PostgreSQL con pgvector y devuelve los fragmentos pertinentes junto con sus fuentes.",
        ],
    ),
    (
        "Documentación Automatizada",
        "Herramienta para pases a producción",
        "#documentacion",
        [
            "Construí un generador en Python y Flask que lee proyectos Maven y manifiestos de OpenShift 4 desde Git. Produce borradores de Word y Excel, un registro JSON de las fuentes y un ZIP para revisión.",
            "Separé la lógica del pase de los lectores y generadores de archivos mediante puertos y adaptadores. Así se pueden incorporar otros formatos sin modificar el formulario ni las reglas del proceso.",
            "Creé la skill solid-documentacion para guiar a los agentes de programación en la implementación y revisión de nuevos adaptadores con principios SOLID.",
        ],
    ),
    (
        "Bolsillo Claro",
        "Finanzas personales  |  Versión web y prototipo Android",
        "#bolsillo",
        [
            "Desarrollé una aplicación web en React, TypeScript y Vite para registrar movimientos y consultar el saldo mensual. Usé Supabase Auth y políticas de seguridad por fila en PostgreSQL para aislar los datos de cada usuario.",
            "Separé los cálculos en centavos y las reglas de fechas de la interfaz y del acceso a datos. Creé un prototipo independiente para Android con Flutter, Dart y SQLite.",
        ],
    ),
    (
        "Automatización interna de solicitudes operativas",
        "2026",
        None,
        [
            "Desarrollé una herramienta con Python, Playwright y Model Context Protocol (MCP) que valida perfiles JSON, detecta duplicados y permite revisar las solicitudes antes de generar borradores para aprobación.",
        ],
    ),
    (
        "Portafolio profesional",
        "Astro, TypeScript y GitHub Pages",
        "",
        [
            "Automaticé la comprobación de tipos, la compilación y la publicación con GitHub Actions. Integré una credencial 3D interactiva con una alternativa estática para quienes prefieren reducir el movimiento.",
        ],
    ),
    (
        "Notas de voz a tareas",
        "Prototipo Android",
        None,
        [
            "Diseñé un prototipo en Kotlin, Jetpack Compose y Room para transcribir audio y generar tareas localmente.",
        ],
    ),
]

SKILLS = [
    (
        "Arquitectura",
        "Diagramas de contexto y contenedores del modelo C4, puertos y adaptadores, principios SOLID y desarrollo guiado por especificaciones con Spec Kit.",
    ),
    (
        "Backend e integración",
        "Java 17, Spring Boot, microservicios, API REST, JWT, RabbitMQ, Node.js, Express, TypeORM, Python, FastAPI y Flask. Conocimientos de C# y .NET.",
    ),
    (
        "Frontend y móvil",
        "Angular, PrimeNG, React, TypeScript, JavaScript, HTML5, CSS3, Astro, React Native, Flutter y Dart. Kotlin y Jetpack Compose en prototipos.",
    ),
    (
        "Bases de datos y BI",
        "Oracle SQL y PL/SQL, MongoDB, PostgreSQL, pgvector, Supabase, MySQL, SQLite y Power BI.",
    ),
    (
        "CI/CD y contenedores",
        "Jenkins, GitLab CI/CD, GitHub Actions, Docker, Docker Compose, Kubernetes y OpenShift 4. Deployment, ConfigMap, Route, PVC, ResourceQuota y LimitRange.",
    ),
    (
        "Calidad y operación",
        "Git, GitHub, Linux, PuTTY, Nginx, Maven, Postman, SonarQube, Playwright y Grafana.",
    ),
    (
        "Nube y gestión de API",
        "Formación en fundamentos de AWS y Microsoft Azure, backend con Java en Azure y diseño y administración de API con WSO2 API Manager.",
    ),
    (
        "IA y automatización",
        "Agentes con MCP, ingeniería de prompts y búsqueda semántica en documentos.",
    ),
]
LANGUAGES = "Español nativo  |  Inglés B1"

TRAINING = [
    ("Diseño y administración de APIs con WSO2 API Management", "Udemy · 6 h · dic. 2026"),
    ("Comunicación efectiva y asertiva", "Udemy · 3 h 30 min · dic. 2026"),
    ("Backend con Java y Azure", "Código Facilito · 7 h 28 min · nov. 2026"),
    ("Ingeniería de prompts", "Código Facilito · 4 h 57 min · nov. 2026"),
    ("Fundamentos de Azure", "Código Facilito · 4 h 30 min · nov. 2026"),
    ("AWS Cloud Practitioner Essentials", "AWS Training and Certification · oct. 2026"),
    (
        "AWS Certified Cloud Practitioner (CLF-C02) - Official Practice Question Set",
        "Práctica de examen · AWS · oct. 2026",
    ),
    ("Job Roles in the Cloud", "AWS Training and Certification · oct. 2026"),
    ("Jenkins: Beginner to Pro, Learn CI/CD Pipelines & Automation", "Udemy · 2 h 30 min · sep. 2026"),
    ("OpenShift 4.20 and Docker: From Zero to Production", "Udemy · 6 h 30 min · sep. 2026"),
    ("Oracle PL/SQL avanzado", "Udemy · 10 h 30 min · ago. 2026"),
    ("Curso completo de Oracle PL/SQL de cero a avanzado", "Udemy · 7 h · ago. 2026"),
    ("Obsidian y Zettelkasten: Construye tu segundo cerebro", "Udemy · 1 h 30 min · ago. 2026"),
    (
        "Preparación para Professional Scrum Master I (PSM I) y pruebas de práctica",
        "Curso preparatorio · Udemy · 1 h · ago. 2026",
    ),
    ("Grafana desde cero a avanzado", "Udemy · 10 h 30 min · ago. 2026"),
    ("Introducción a la gestión de servicios", "Udemy · 2 h 30 min · jul. 2026"),
    ("MCP: Conecta LLMs y agentes de IA con apps externas", "Udemy · 8 h · jul. 2026"),
    ("Practical OpenShift for Developers - OpenShift 4", "Udemy · 6 h 30 min · jun. 2026"),
    ("Power BI intermedio", "HITSS Ecuador · 10 h · feb. 2026"),
]
