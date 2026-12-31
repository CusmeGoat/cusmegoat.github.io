# Portafolio de José Carlos Cusme Montenegro

Portafolio profesional en español para presentar experiencia Full Stack y DevOps. Está publicado en <https://cusmegoat.github.io/> y su código vive en este repositorio público.

## Cómo funciona

Este proyecto usa **Astro + TypeScript** y generación estática. Astro toma el contenido y los componentes, genera archivos HTML, CSS y JavaScript en `dist/`, y GitHub Pages sirve esos archivos. El visitante no necesita un servidor de aplicación, una API ni una base de datos para ver el portafolio.

```text
Datos y componentes en src/ ──> Astro build ──> dist/
                                              │
GitHub Actions al recibir un push en main ────┘
                  │
                  └──> GitHub Pages ──> https://cusmegoat.github.io/
```

La organización sigue **composición de componentes** y **separación entre datos y presentación**: `profile.ts` contiene los datos profesionales; los componentes deciden cómo mostrarlos. El portafolio incluye el retrato de José Carlos, una franja móvil de tecnologías, habilidades detalladas, casos de proyectos y un selector de tema claro u oscuro. Las animaciones son una mejora progresiva: el contenido permanece disponible sin JavaScript y con la preferencia de movimiento reducido. El tema elegido se guarda en el navegador cuando este permite almacenamiento local.

## Estructura del repositorio

| Ruta | Función |
| --- | --- |
| `src/data/profile.ts` | Datos tipados de perfil, experiencia, habilidades, proyectos, formación y enlaces. |
| `src/pages/index.astro` | Página principal; reúne las secciones y define la ruta `/`. |
| `src/layouts/BaseLayout.astro` | Estructura HTML, metadatos y recursos comunes. |
| `src/components/` | Secciones reutilizables: presentación, franja de tecnologías, perfil, experiencia, habilidades, proyectos, formación y contacto. |
| `src/styles/global.css` | Colores, tipografía, diseño adaptable y reglas de movimiento reducido. |
| `public/` | Archivos que se copian tal cual al sitio, incluidos el retrato, el icono y el CV público. |
| `scripts/cv_content.py` | Contenido del CV público, sin datos de contacto privados. |
| `scripts/build_cv_word.py` | Maquetación en Word con foto, experiencia, proyectos, conocimientos y formación. |
| `scripts/build_public_cv.py` | Genera y valida el Word editable y su exportación en PDF. |
| `.github/workflows/deploy.yml` | Comprueba, construye y publica el sitio automáticamente. |
| `package.json` / `package-lock.json` | Dependencias y comandos de desarrollo, con versiones reproducibles. |
| `astro.config.mjs` / `tsconfig.json` | Configuración de Astro y TypeScript. |
| `.gitignore` | Evita subir dependencias, archivos temporales y la salida generada. |

`dist/` se genera al compilar y no se guarda en Git. GitHub Actions lo vuelve a generar en cada publicación.

La credencial se muestra desde el HTML. `ProfileBadge.astro` y `src/scripts/badge.ts` implementan el giro con teclado o un toque y el balanceo al arrastrar. El navegador anima las transformaciones sin inicializar WebGL. La imagen WebP de la portada conserva las dimensiones del PNG que utiliza el generador del CV. El laboratorio sigue cargando React al entrar en pantalla.

## Portada y proyectos interactivos

Las ondas se dibujan en dos capas de Canvas 2D al cambiar de tamaño o de tema. El navegador mueve esas capas con CSS y las pausa al salir de la pantalla. El botón de pausa controla también el balanceo y la banda de tecnologías. El diseño de la credencial se inspira en [Lanyard de React Bits](https://reactbits.dev/components/lanyard).

Las ideas visuales se inspiraron en [Floating Lines](https://reactbits.dev/backgrounds/floating-lines), [Magic Bento](https://reactbits.dev/components/magic-bento) y [Logo Loop](https://reactbits.dev/animations/logo-loop). Las fuentes se sirven desde el sitio. Las licencias de DM Sans, Space Grotesk y los iconos están en `public/licenses/`.

Los proyectos se pueden compartir por separado. Cada demostración funciona en el navegador con datos ficticios, sin enviar formularios a un servidor. Los tres proyectos y los casos de experiencia profesional se muestran juntos en la página.

- [AgroCommunity](https://cusmegoat.github.io/#agrocommunity) muestra tres consultas con su fuente de ejemplo.
- [Documentación Automatizada](https://cusmegoat.github.io/#documentacion) simula el contenido de un ZIP para revisión. La demo no crea archivos.
- [Mi Bolsillo](https://cusmegoat.github.io/#bolsillo) registra gastos en memoria y permite reiniciar el saldo.

Los textos profesionales están en `src/data/profile.ts`. Las demostraciones se definen en `src/components/ProjectExample.astro`, `src/scripts/showcase.ts` y `src/styles/showcase.css`.

## Recorridos interactivos

- La [Visión de búho](https://cusmegoat.github.io/#vision) muestra un ejemplo de uso, la arquitectura y una situación alternativa por proyecto. Las fichas se definen en `src/data/vision.ts` con el identificador del proyecto o `caso-N` según el orden de los casos empresariales.
- La [terminal](https://cusmegoat.github.io/#terminal) se abre con la tecla `/`. Usa `help` para ver los comandos. Solo consulta información local del portafolio.
- El [incidente de OpenShift](https://cusmegoat.github.io/#incidente) permite analizar registros ficticios y probar decisiones de diagnóstico. Todo ocurre en el navegador.
- El modo reclutador personaliza la introducción y destaca las habilidades y los proyectos relacionados con [Backend](https://cusmegoat.github.io/?perfil=backend#reclutador), [Full Stack](https://cusmegoat.github.io/?perfil=fullstack#reclutador) o [DevOps](https://cusmegoat.github.io/?perfil=devops#reclutador). Cada perfil tiene un enlace compartible.
- La [constelación](https://cusmegoat.github.io/#constelacion) relaciona tecnologías a partir de los proyectos. La [trayectoria](https://cusmegoat.github.io/#experiencia) permite explorar los aprendizajes de cada etapa.

Los módulos de visión, terminal e incidente se descargan al abrirlos. La constelación y la trayectoria usan controles nativos. Los ejemplos son ilustrativos y omiten información privada.

## Skills de IA y laboratorio

La página presenta las aplicaciones, los casos profesionales y el laboratorio en un único recorrido. La sección [Skills de IA](https://cusmegoat.github.io/#skills) distingue las instrucciones para agentes de IA de los programas de automatización. Los ejemplos son ilustrativos y no incluyen datos de repositorios privados.

- [Arquitectura C4](https://cusmegoat.github.io/#arquitectura) permite seleccionar niveles y recorrer una consulta con datos ficticios. Los niveles de contexto y contenedores presentan AgroCommunity. Los componentes y clases son ejemplos conceptuales. En el nivel Código se puede probar un ejercicio guiado de ordenación SQL con datos locales. El contenido está en `src/components/Architecture.tsx`.
- [Simulador DevOps](https://cusmegoat.github.io/#devops) permite desplegar v1.2, simular un HTTP 503 y revertir a v1.1. El estado se gestiona en `src/components/Deployment.tsx` con temporizadores locales. No ejecuta comandos ni se conecta a Jenkins o a OpenShift.

Antes de publicar, prueba los enlaces directos, la navegación por teclado, los dos temas y las dos rutas del simulador. Comprueba que las tres demos están visibles y siguen disponibles el CV y el contacto.

## Desarrollo local

Requiere Node.js 24 o superior. Desde la carpeta del proyecto:

```bash
npm ci
npm run dev
```

Astro muestra una dirección local para revisar los cambios. Antes de enviarlos:

```bash
npm run check
npm run build
```

Para cambiar textos, fechas o enlaces, edita `src/data/profile.ts`. Para cambiar el aspecto, edita `src/styles/global.css` o el componente correspondiente. Si añades una sección, crea su componente y agrégalo a `src/pages/index.astro`.

Los casos empresariales usan títulos genéricos y descripciones públicas de alto nivel; no incluyen código, clientes, nombres internos ni enlaces a repositorios privados. Antes de editar un caso, verifica que el reto, el aporte personal y el stack puedan divulgarse.

## CV público

El botón **Descargar CV** ofrece el [PDF](public/cv-jose-carlos-cusme-montenegro.pdf) y el [Word editable](public/cv-jose-carlos-cusme.docx) de tres páginas. Las direcciones PDF anteriores con sufijos `-ats`, `-moderno` y `-editorial` conservan copias idénticas para los enlaces que ya se compartieron.

Edita `scripts/cv_content.py` y ejecuta `python -B scripts/build_public_cv.py` en Windows con PowerShell 7, Microsoft Word, las fuentes Calibri y Aptos y los paquetes de Python `python-docx` y `pypdf`. El generador crea el Word desde datos públicos y lo exporta a PDF en una carpeta temporal. Antes de copiar los archivos a `public/`, comprueba el contenido, la paginación del PDF, los destinos de los enlaces y los datos de contacto. Revisa la maquetación antes de publicar.

Para validar los archivos existentes en cualquier plataforma con ambos paquetes de Python, ejecuta `python -B scripts/build_public_cv.py --check`. La compilación de Astro y GitHub Pages utilizan los documentos ya generados y no requieren Word.

## Publicación

El nombre `cusmegoat.github.io` identifica un sitio personal de GitHub Pages y permite usar <https://cusmegoat.github.io/> sin comprar dominio. En **Settings → Pages**, el origen está configurado como **GitHub Actions**.

Cada `push` a `main` ejecuta `.github/workflows/deploy.yml`:

1. Descarga el código y ejecuta `npm ci` y `npm run check`.
2. Astro genera el sitio en `dist/`.
3. GitHub Actions entrega los archivos generados a GitHub Pages.
4. Pages actualiza la dirección pública.

Para comprobarlo, abre **Actions → Publicar portafolio** y verifica que `build` y `deploy` aparezcan en verde. Después abre la página y descarga el CV.

### Sobre la X roja del primer commit

Al crear el repositorio, Pages inició automáticamente con el origen **Deploy from a branch**. Su flujo predeterminado intentó construir los archivos `.astro` con Jekyll y falló. Cambié el origen a **GitHub Actions**; el flujo **Publicar portafolio** del mismo commit terminó correctamente y el sitio quedó publicado. GitHub conserva el resultado fallido de aquel flujo inicial en el historial de comprobaciones.
