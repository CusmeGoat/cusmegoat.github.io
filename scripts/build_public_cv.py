"""Genera los PDF y el Word del CV público para el portafolio.

Requiere reportlab, pypdf y python-docx. Ningún archivo incluye teléfono, segundo correo,
nombres de sistemas internos ni enlaces a repositorios privados.
"""

from __future__ import annotations

from dataclasses import dataclass
from html import escape
from pathlib import Path
from shutil import copyfile
from tempfile import TemporaryDirectory
from unicodedata import normalize

from docx import Document
from docx.opc.constants import RELATIONSHIP_TYPE as RT
from pypdf import PdfReader
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader
from reportlab.platypus import Paragraph

from build_cv_word import build_word


ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
PHOTO = PUBLIC / "jose-carlos-cusme.png"
PAGE_W, PAGE_H = A4


CV = {
    "name": "José Carlos Cusme Montenegro",
    "role": "Ingeniero en Sistemas de Información | Desarrollo Full Stack y DevOps",
    "location": "Guayaquil, Ecuador",
    "email": "cusmegoat2003@hotmail.com",
    "portfolio": "cusmegoat.github.io",
    "linkedin": "linkedin.com/in/jose-carlos-cusme-montenegro-a87b432b0",
    "github": "github.com/CusmeGoat",
    "summary": (
        "Desarrollo aplicaciones empresariales con Java, Spring Boot y Angular, e integro sus APIs con "
        "Oracle y MongoDB. Trabajo también en CI/CD, contenedores y despliegues en OpenShift 4. "
        "En proyectos propios aplico puertos y adaptadores, automatizo tareas y desarrollo mi práctica "
        "de documentación de arquitectura con el modelo C4."
    ),
    "experience": [
        {
            "role": "Desarrollador full stack / Ingeniero de proyectos",
            "org": "HITSS Ecuador",
            "period": "Ene 2026 - actualidad",
            "bullets": [
                "Desarrollé flujos de registro, consulta, edición y aprobación para la gestión de distribuidores con Angular y PrimeNG. Integré APIs REST con Java, Spring Boot y Oracle.",
                "Contribuí al desarrollo de validaciones, reglas de evaluación y mensajes de diagnóstico para analistas en un sistema de decisión crediticia con Java, Angular, Oracle y MongoDB.",
                "Implementé la carga masiva de registros desde Excel a Oracle y añadí consultas paginadas, búsqueda, exportación y bitácora para rastrear el procesamiento.",
                "Trabajé en el intercambio de archivos entre una aplicación local y un portal con validación de integridad mediante HMAC-SHA256.",
                "Configuré pipelines de Jenkins y GitLab CI/CD, Dockerfiles y manifiestos para Kubernetes y OpenShift 4. Apoyé migraciones, pruebas y análisis de logs por ambiente.",
                "Colaboré en la integración de solicitudes con Spring Boot y MySQL para consultarlas desde Angular. El entorno de Docker Compose incluye métricas en Grafana.",
            ],
        },
        {
            "role": "Pasante desarrollador",
            "org": "HITSS Ecuador",
            "period": "Jul 2025 - dic 2025",
            "bullets": [
                "Apoyé el desarrollo de interfaces, servicios REST y consultas PL/SQL. Usé Postman para verificar endpoints y documenté los cambios.",
                "Participé en revisiones de compilación y calidad con Jenkins y SonarQube, y en pruebas de aplicaciones desplegadas en OpenShift 4.",
            ],
        },
        {
            "role": "Asistente en desarrollo y soporte técnico",
            "org": "ARCSA | Prácticas preprofesionales",
            "period": "Ene 2025 - mar 2025",
            "bullets": [
                "Atendí incidencias y apoyé el mantenimiento de equipos, la instalación de software, la configuración de correo y los respaldos.",
            ],
        },
    ],
    "projects": [
        {
            "name": "AgroCommunity",
            "meta": "Proyecto de tesis, 2026 | Aplicación móvil y búsqueda documental",
            "url": "https://cusmegoat.github.io/#agrocommunity",
            "bullets": [
                "Desarrollé una aplicación en React Native y TypeScript para que los socios de una asociación agrícola de Daule pudieran consultar documentos a distancia.",
                "Integré una API Node.js/Express con autenticación JWT y un servicio Python/FastAPI que indexa PDF en PostgreSQL con pgvector para recuperar fragmentos y mostrar sus fuentes.",
            ],
        },
        {
            "name": "Documentación Automatizada",
            "meta": "Herramienta local de DevOps | Primera versión",
            "url": "https://cusmegoat.github.io/#documentacion",
            "bullets": [
                "Construí un generador en Python y Flask que combina datos de Git con un formulario para preparar documentación de pases a producción. El lector inicial cubre proyectos Maven y OpenShift 4.",
                "Genera borradores de Word y Excel, un JSON de trazabilidad y un ZIP. Diferencia los datos extraídos del repositorio de los resultados y aprobaciones que debe completar el equipo.",
            ],
        },
        {
            "name": "Bolsillo Claro",
            "meta": "Aplicación personal de finanzas | Primera versión web y prototipo Android",
            "url": "https://cusmegoat.github.io/#bolsillo",
            "bullets": [
                "Desarrollé una interfaz web adaptable en React, TypeScript y Vite para registrar movimientos y consultar saldos. Usé Supabase Auth y políticas de acceso por fila (RLS) en PostgreSQL.",
                "Separé las reglas de dinero en centavos, fechas y resúmenes de la interfaz y del acceso a datos. La versión Android se desarrolló por separado con Flutter, Dart y SQLite.",
            ],
        },
        {
            "name": "Portafolio profesional",
            "meta": "Sitio público | Astro, TypeScript y GitHub Pages",
            "url": "https://cusmegoat.github.io/",
            "bullets": [
                "Automaticé con GitHub Actions la comprobación de tipos, la compilación y la publicación del sitio. Integré una credencial 3D de React Bits y una alternativa estática para movimiento reducido.",
            ],
        },
        {
            "name": "Automatización de solicitudes operativas",
            "meta": "Herramienta interna | Python, Playwright y MCP",
            "bullets": [
                "Desarrollé una herramienta para preparar solicitudes a partir de perfiles declarativos, validar datos y evitar duplicados. Incluye un modo para revisar el plan antes de enviarlo y genera borradores para su aprobación.",
            ],
        },
        {
            "name": "Prototipo Android de voz a tareas",
            "meta": "Proyecto personal | Validación en dispositivo pendiente",
            "bullets": [
                "Desarrollé un prototipo en Kotlin, Jetpack Compose y Room que busca convertir notas de voz en tareas mediante transcripción e inferencia locales.",
            ],
        },
    ],
    "architecture": [
        ("Modelo C4", "Desarrollo mi práctica con diagramas de contexto y contenedores para comunicar límites del sistema, usuarios, aplicaciones, datos e integraciones."),
        ("Puertos y adaptadores", "En el generador de documentación separé el caso de uso de los lectores Git y de los renderizadores Word y Excel. Documenté sus responsabilidades y cómo se conectan."),
        ("Skill solid-documentacion", "Escribí una guía para agentes de código con reglas SOLID y criterios de revisión para ampliar lectores, renderizadores y lógica de negocio."),
        ("Especificación técnica", "Exploré Spec Kit en un repositorio de práctica para desglosar requisitos en una especificación, un plan de implementación y tareas."),
    ],
    "skills": [
        ("Backend e integración", "Java, Spring Boot, APIs REST, JWT, Node.js/Express, Python/FastAPI, Flask, RabbitMQ."),
        ("Frontend y móvil", "Angular, PrimeNG, React, Astro, TypeScript, JavaScript, HTML, CSS, React Native y Flutter. Kotlin y Jetpack Compose en prototipo."),
        ("Bases de datos", "Oracle SQL y PL/SQL, MongoDB, PostgreSQL, pgvector, Supabase, MySQL y SQLite."),
        ("Entrega y operación", "Jenkins, GitLab CI/CD, GitHub Actions, Docker, Docker Compose, Kubernetes, OpenShift 4, Nginx, SonarQube y Grafana."),
        ("Pruebas y herramientas", "Git, GitHub, Postman, Playwright, MCP y Linux. Conocimientos adicionales de C#/.NET y Power BI."),
        ("Nube", "Fundamentos de AWS mediante AWS Skill Builder. Uso de Supabase Auth y Postgres en un proyecto personal."),
    ],
    "education": "Ingeniería en Sistemas de Información | Universidad de Guayaquil | Título obtenido",
    "training": [
        "AWS Cloud Practitioner Essentials | AWS Skill Builder | 2026",
        "Jenkins: Beginner to Pro, CI/CD Pipelines & Automation | Udemy | 2026",
        "OpenShift 4.20 and Docker: From Zero to Production | Udemy | 2026",
        "Oracle PL/SQL avanzado | Udemy | 2026",
        "MCP: Conecta LLMs y Agentes de IA con Apps Externas | Udemy | 2026",
        "Power BI intermedio | HITSS Ecuador | 2026",
    ],
    "languages": "Español nativo | Inglés B1",
}


def register_fonts() -> tuple[str, str]:
    candidates = [
        (Path("C:/Windows/Fonts/segoeui.ttf"), Path("C:/Windows/Fonts/segoeuib.ttf")),
        (Path("C:/Windows/Fonts/arial.ttf"), Path("C:/Windows/Fonts/arialbd.ttf")),
        (
            Path("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"),
            Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"),
        ),
    ]
    for regular, bold in candidates:
        if regular.exists() and bold.exists():
            pdfmetrics.registerFont(TTFont("CVRegular", str(regular)))
            pdfmetrics.registerFont(TTFont("CVBold", str(bold)))
            pdfmetrics.registerFontFamily("CVRegular", normal="CVRegular", bold="CVBold")
            return "CVRegular", "CVBold"
    raise FileNotFoundError("Se necesita Segoe UI, Arial o DejaVu Sans para generar el CV.")


FONT, BOLD = register_fonts()


@dataclass(frozen=True)
class Palette:
    ink: colors.Color
    accent: colors.Color
    muted: colors.Color
    line: colors.Color


ATS = Palette(
    colors.HexColor("#182D43"), colors.HexColor("#165A9D"),
    colors.HexColor("#53677B"), colors.HexColor("#C9D5E2"),
)
MODERN = Palette(
    colors.HexColor("#102A46"), colors.HexColor("#087AB8"),
    colors.HexColor("#50647A"), colors.HexColor("#CBD8E5"),
)
EDITORIAL = Palette(
    colors.HexColor("#1E2F42"), colors.HexColor("#A46A32"),
    colors.HexColor("#5E6D7B"), colors.HexColor("#D7D3CC"),
)


class Flow:
    def __init__(
        self, sheet: canvas.Canvas, x: float, width: float, top: float,
        palette: Palette, body_size: float = 9.0, leading: float = 13.0,
        bottom: float = 52,
    ) -> None:
        self.sheet, self.x, self.width, self.y = sheet, x, width, top
        self.palette, self.body_size, self.leading = palette, body_size, leading
        self.bottom = bottom

    def _paragraph(self, markup: str, x: float, width: float, size: float,
                   leading: float, color: colors.Color, gap: float) -> None:
        style = ParagraphStyle(
            "line", fontName=FONT, fontSize=size, leading=leading,
            textColor=color, spaceBefore=0, spaceAfter=0,
        )
        item = Paragraph(markup, style)
        _, height = item.wrap(width, PAGE_H)
        if self.y - height - gap < self.bottom:
            raise ValueError(f"El contenido del CV excede la página: y={self.y:.1f}, alto={height:.1f}")
        item.drawOn(self.sheet, x, self.y - height)
        self.y -= height + gap

    def paragraph(self, text: str, gap: float = 7, size: float | None = None) -> None:
        self._paragraph(escape(text), self.x, self.width, size or self.body_size,
                        self.leading, self.palette.ink, gap)

    def heading(self, title: str) -> None:
        self.y -= 8
        if self.y - 22 < self.bottom:
            raise ValueError(f"La sección {title} excede la página")
        self.sheet.setFillColor(self.palette.accent)
        self.sheet.setFont(BOLD, 9.8)
        self.sheet.drawString(self.x, self.y, title.upper())
        self.sheet.setStrokeColor(self.palette.line)
        self.sheet.setLineWidth(.75)
        self.sheet.line(self.x, self.y - 6, self.x + self.width, self.y - 6)
        self.y -= 25

    def title(self, label: str, meta: str, href: str | None = None) -> None:
        title = escape(label)
        if href:
            title = f'<link href="{escape(href, quote=True)}">{title}</link>'
        self._paragraph(f"<b>{title}</b>", self.x, self.width, 11.6,
                        15.6, self.palette.ink, 1)
        self._paragraph(escape(meta), self.x, self.width, 9.2,
                        12.8, self.palette.muted, 6)

    def bullet(self, text: str) -> None:
        self.sheet.setFillColor(self.palette.accent)
        self.sheet.circle(self.x + 3, self.y - 6.5, 1.7, fill=1, stroke=0)
        self._paragraph(escape(text), self.x + 13, self.width - 13,
                        self.body_size, self.leading, self.palette.ink, 5)

    def item(self, label: str, value: str) -> None:
        self._paragraph(f"<b>{escape(label)}</b> | {escape(value)}", self.x,
                        self.width, self.body_size, self.leading,
                        self.palette.ink, 5)

    def gap(self, points: float) -> None:
        self.y -= points


def page_one(flow: Flow) -> None:
    flow.heading("Perfil profesional")
    flow.paragraph(CV["summary"], gap=9)
    flow.heading("Experiencia profesional")
    for job in CV["experience"]:
        flow.title(job["role"], f"{job['org']} | {job['period']}")
        for point in job["bullets"]:
            flow.bullet(point)
        flow.gap(8)


def page_two(flow: Flow) -> None:
    flow.heading("Proyectos seleccionados")
    for project in CV["projects"]:
        flow.title(project["name"], project["meta"], project.get("url"))
        for point in project["bullets"]:
            flow.bullet(point)
        flow.gap(11)


def page_three(flow: Flow) -> None:
    flow.heading("Arquitectura y automatización")
    for label, value in CV["architecture"]:
        flow.item(label, value)
    flow.heading("Competencias técnicas")
    for label, value in CV["skills"]:
        flow.item(label, value)
    flow.heading("Formación académica")
    flow.paragraph(CV["education"], gap=4)
    flow.heading("Formación complementaria")
    for item in CV["training"]:
        flow.bullet(item)
    flow.heading("Idiomas")
    flow.paragraph(CV["languages"], gap=0)


PAGES = (
    ("Perfil y experiencia", page_one),
    ("Proyectos", page_two),
    ("Arquitectura y formación", page_three),
)


def setup_sheet(path: Path, title: str) -> canvas.Canvas:
    sheet = canvas.Canvas(str(path), pagesize=A4, pageCompression=1)
    sheet.setTitle(title)
    sheet.setAuthor(CV["name"])
    sheet.setSubject("Currículum público - Full Stack y DevOps")
    return sheet


def footer(sheet: canvas.Canvas, x: float, width: float, page: int,
           palette: Palette) -> None:
    sheet.setStrokeColor(palette.line)
    sheet.setLineWidth(.6)
    sheet.line(x, 39, x + width, 39)
    sheet.setFillColor(palette.muted)
    sheet.setFont(FONT, 7.6)
    sheet.drawString(x, 26, "José Carlos Cusme Montenegro  |  cusmegoat.github.io")
    sheet.drawRightString(x + width, 26, f"{page:02d} / {len(PAGES):02d}")


def contact_line(sheet: canvas.Canvas, x: float, y: float, width: float,
                 palette: Palette, size: float = 8.0) -> float:
    rows = [
        f"{escape(CV['location'])}  |  <link href='mailto:{CV['email']}'>{escape(CV['email'])}</link>",
        f"<link href='https://{CV['portfolio']}/'>{escape(CV['portfolio'])}</link>  |  "
        f"<link href='https://{CV['github']}'>{escape(CV['github'])}</link>",
        f"<link href='https://www.{CV['linkedin']}/'>{escape(CV['linkedin'])}</link>",
    ]
    for row in rows:
        style = ParagraphStyle("contact", fontName=FONT, fontSize=size,
                               leading=size + 3.5, textColor=palette.muted)
        item = Paragraph(row, style)
        _, height = item.wrap(width, PAGE_H)
        item.drawOn(sheet, x, y - height)
        y -= height + 2
    return y


def build_ats(path: Path) -> None:
    sheet = setup_sheet(path, "CV José Carlos Cusme - Sobrio ATS")
    x, width = 47, PAGE_W - 94
    sheet.setFillColor(ATS.accent)
    sheet.rect(x, PAGE_H - 43, 46, 3, fill=1, stroke=0)
    sheet.setFont(BOLD, 21.5)
    sheet.setFillColor(ATS.ink)
    sheet.drawString(x, PAGE_H - 79, CV["name"])
    sheet.setFont(FONT, 10.2)
    sheet.setFillColor(ATS.accent)
    sheet.drawString(x, PAGE_H - 98, CV["role"])
    top = contact_line(sheet, x, PAGE_H - 108, width, ATS)
    page_one(Flow(sheet, x, width, top - 7, ATS, body_size=10.4, leading=15.0))
    footer(sheet, x, width, 1, ATS)
    sheet.showPage()

    for page, (label, render) in enumerate(PAGES[1:], 2):
        sheet.setFillColor(ATS.ink)
        sheet.setFont(BOLD, 12)
        sheet.drawString(x, PAGE_H - 48, CV["name"])
        sheet.setFillColor(ATS.accent)
        sheet.setFont(BOLD, 8.5)
        sheet.drawRightString(x + width, PAGE_H - 47, label.upper())
        render(Flow(sheet, x, width, PAGE_H - 69, ATS, body_size=10.4, leading=15.0))
        footer(sheet, x, width, page, ATS)
        sheet.showPage()
    sheet.save()


def modern_sidebar(sheet: canvas.Canvas) -> None:
    navy = colors.HexColor("#0A2542")
    cyan = colors.HexColor("#83D8FF")
    soft = colors.HexColor("#D5E6F5")
    sheet.setFillColor(navy)
    sheet.rect(0, 0, 178, PAGE_H, fill=1, stroke=0)
    sheet.setFillColor(colors.HexColor("#154B79"))
    sheet.rect(0, PAGE_H - 9, 178, 9, fill=1, stroke=0)
    image = ImageReader(str(PHOTO))
    sheet.drawImage(image, 35, PAGE_H - 220, width=108, height=162,
                    preserveAspectRatio=True, mask="auto")
    top = PAGE_H - 246
    sheet.setFont(BOLD, 8.3)
    sheet.setFillColor(cyan)
    sheet.drawString(28, top, "CONTACTO")
    top -= 21
    sidebar_contacts = [
        (CV["location"], None),
        (CV["email"], f"mailto:{CV['email']}"),
        (CV["portfolio"], f"https://{CV['portfolio']}/"),
        ("LinkedIn / José Carlos Cusme", f"https://www.{CV['linkedin']}/"),
        ("GitHub / CusmeGoat", f"https://{CV['github']}"),
    ]
    for value, href in sidebar_contacts:
        style = ParagraphStyle("side", fontName=FONT, fontSize=7.8,
                               leading=11.2, textColor=soft)
        markup = f'<link href="{href}" color="#D5E6F5">{escape(value)}</link>' if href else escape(value)
        item = Paragraph(markup, style)
        _, height = item.wrap(126, PAGE_H)
        item.drawOn(sheet, 28, top - height)
        top -= height + 10
    top -= 21
    sheet.setFont(BOLD, 8.3)
    sheet.setFillColor(cyan)
    sheet.drawString(28, top, "ENFOQUE")
    top -= 20
    for value in ["Desarrollo Full Stack", "Datos e integración",
                  "CI/CD y OpenShift 4", "Arquitectura de software"]:
        sheet.setFillColor(soft)
        sheet.setFont(FONT, 8.3)
        sheet.drawString(28, top, value)
        top -= 20
    sheet.setStrokeColor(colors.HexColor("#416786"))
    sheet.line(28, top - 6, 150, top - 6)
    top -= 33
    sheet.setFont(BOLD, 8.3)
    sheet.setFillColor(cyan)
    sheet.drawString(28, top, "IDIOMAS")
    sheet.setFillColor(soft)
    sheet.setFont(FONT, 8.2)
    sheet.drawString(28, top - 20, "Español nativo")
    sheet.drawString(28, top - 38, "Inglés B1")


def build_modern(path: Path) -> None:
    sheet = setup_sheet(path, "CV José Carlos Cusme - Moderno")
    x, width = 204, PAGE_W - 239
    modern_sidebar(sheet)
    sheet.setFillColor(MODERN.ink)
    sheet.setFont(BOLD, 21)
    sheet.drawString(x, PAGE_H - 62, "JOSÉ CARLOS")
    sheet.drawString(x, PAGE_H - 88, "CUSME MONTENEGRO")
    sheet.setFillColor(MODERN.accent)
    sheet.setFont(FONT, 9.2)
    sheet.drawString(x, PAGE_H - 110, "FULL STACK  /  DEVOPS")
    sheet.setStrokeColor(MODERN.line)
    sheet.line(x, PAGE_H - 122, x + width, PAGE_H - 122)
    page_one(Flow(sheet, x, width, PAGE_H - 134, MODERN,
                  body_size=10, leading=14.2))
    footer(sheet, x, width, 1, MODERN)
    sheet.showPage()

    x, width = 47, PAGE_W - 94
    for page, (label, render) in enumerate(PAGES[1:], 2):
        sheet.setFillColor(colors.HexColor("#0A2542"))
        sheet.rect(0, PAGE_H - 75, PAGE_W, 75, fill=1, stroke=0)
        sheet.setFillColor(colors.white)
        sheet.setFont(BOLD, 14)
        sheet.drawString(x, PAGE_H - 46, CV["name"])
        sheet.setFillColor(colors.HexColor("#83D8FF"))
        sheet.setFont(BOLD, 8.5)
        sheet.drawRightString(x + width, PAGE_H - 45, label.upper())
        render(Flow(sheet, x, width, PAGE_H - 96, MODERN, body_size=10.4, leading=15.0))
        footer(sheet, x, width, page, MODERN)
        sheet.showPage()
    sheet.save()


def editorial_header(sheet: canvas.Canvas, page: int, label: str) -> float:
    x, width = 49, PAGE_W - 98
    paper = colors.HexColor("#FAF9F6")
    sheet.setFillColor(paper)
    sheet.rect(0, 0, PAGE_W, PAGE_H, fill=1, stroke=0)
    sheet.setFillColor(EDITORIAL.accent)
    sheet.rect(0, 0, 8, PAGE_H, fill=1, stroke=0)
    if page == 1:
        sheet.setFillColor(EDITORIAL.accent)
        sheet.setFont(BOLD, 8)
        sheet.drawString(x, PAGE_H - 45, "CURRÍCULUM VITAE   /   2026")
        sheet.setFillColor(EDITORIAL.ink)
        sheet.setFont(BOLD, 27)
        sheet.drawString(x, PAGE_H - 83, "José Carlos")
        sheet.drawString(x, PAGE_H - 115, "Cusme Montenegro")
        sheet.setFillColor(EDITORIAL.accent)
        sheet.setFont(FONT, 10)
        sheet.drawString(x, PAGE_H - 137, CV["role"])
        sheet.setStrokeColor(EDITORIAL.accent)
        sheet.setLineWidth(1.4)
        sheet.line(x, PAGE_H - 149, x + width, PAGE_H - 149)
        return contact_line(sheet, x, PAGE_H - 158, width, EDITORIAL, 7.7) - 3
    sheet.setFillColor(EDITORIAL.ink)
    sheet.setFont(BOLD, 14)
    sheet.drawString(x, PAGE_H - 52, CV["name"])
    sheet.setFillColor(EDITORIAL.accent)
    sheet.setFont(BOLD, 8)
    sheet.drawRightString(x + width, PAGE_H - 51, label.upper())
    sheet.setStrokeColor(EDITORIAL.accent)
    sheet.line(x, PAGE_H - 64, x + width, PAGE_H - 64)
    return PAGE_H - 77


def build_editorial(path: Path) -> None:
    sheet = setup_sheet(path, "CV José Carlos Cusme - Editorial")
    x, width = 49, PAGE_W - 98
    for page, (label, render) in enumerate(PAGES, 1):
        top = editorial_header(sheet, page, label)
        render(Flow(sheet, x, width, top, EDITORIAL, body_size=10.4, leading=15.0))
        footer(sheet, x, width, page, EDITORIAL)
        sheet.showPage()
    sheet.save()


def validate_public_content(path: Path, text: str, links: set[str]) -> None:
    required_links = {
        f"mailto:{CV['email']}", f"https://{CV['github']}",
        f"https://{CV['portfolio']}/", f"https://www.{CV['linkedin']}/",
    }
    required_links.update(project["url"] for project in CV["projects"] if "url" in project)
    if required_links - links:
        raise ValueError(f"{path.name}: faltan enlaces de contacto o de proyectos")

    forbidden = ["kratoscusmerk3@gmail.com", "+593", "portal das", "motor masivo",
                 "motor corporativo", "listas no contactables"]
    if leaked := [token for token in forbidden if token in text.lower()]:
        raise ValueError(f"{path.name}: contiene información privada: {leaked}")


def validate_pdf(path: Path) -> None:
    reader = PdfReader(str(path))
    if len(reader.pages) != len(PAGES):
        raise ValueError(f"{path.name}: se esperaban {len(PAGES)} páginas")

    expected = (
        ("perfil profesional", "hitss ecuador", "arcsa", "jenkins", "openshift 4"),
        ("agrocommunity", "documentacion automatizada", "bolsillo claro", "github actions"),
        ("modelo c4", "solid-documentacion", "aws cloud practitioner essentials",
         "universidad de guayaquil", "ingles b1"),
    )
    for number, (page, tokens) in enumerate(zip(reader.pages, expected), 1):
        extracted = page.extract_text() or ""
        content = normalize("NFKD", extracted).encode("ascii", "ignore").decode().lower()
        content = " ".join(content.split())
        if missing := [token for token in tokens if token not in content]:
            raise ValueError(f"{path.name}, página {number}: faltan datos: {missing}")
        if f"{number:02d} / {len(PAGES):02d}" not in content:
            raise ValueError(f"{path.name}: numeración incorrecta en la página {number}")

    links = set()
    for page in reader.pages:
        for annotation in page.get("/Annots", []):
            action = annotation.get_object().get("/A", {})
            if action.get("/URI"):
                links.add(str(action["/URI"]))
    validate_public_content(path, " ".join(page.extract_text() or "" for page in reader.pages), links)


def validate_word(path: Path) -> None:
    document = Document(path)
    text = "\n".join(paragraph.text for paragraph in document.paragraphs)
    expected = [CV["name"], CV["summary"]]
    for entry in [*CV["experience"], *CV["projects"]]:
        expected.extend(entry["bullets"])
    for label, value in [*CV["architecture"], *CV["skills"]]:
        expected.extend((label, value))
    if any(item not in text for item in expected):
        raise ValueError(f"{path.name}: faltan elementos del CV")
    links = {relation.target_ref for relation in document.part.rels.values()
             if relation.reltype == RT.HYPERLINK and relation.is_external}
    validate_public_content(path, text, links)


def main() -> None:
    PUBLIC.mkdir(parents=True, exist_ok=True)
    temp_root = ROOT / "tmp"
    temp_root.mkdir(exist_ok=True)
    variants = {
        "cv-jose-carlos-cusme-ats.pdf": build_ats,
        "cv-jose-carlos-cusme-moderno.pdf": build_modern,
        "cv-jose-carlos-cusme-editorial.pdf": build_editorial,
    }
    with TemporaryDirectory(prefix="cv-", dir=temp_root) as temp:
        outputs = []
        for name, builder in variants.items():
            path = Path(temp) / name
            builder(path)
            validate_pdf(path)
            outputs.append((path, PUBLIC / name))
        word = Path(temp) / "cv-jose-carlos-cusme.docx"
        build_word(word, CV)
        validate_word(word)
        outputs.append((word, PUBLIC / word.name))
        for source, destination in outputs:
            copyfile(source, destination)
            print(destination)
    # Conserva los enlaces antiguos apuntando ahora al diseño moderno.
    copyfile(PUBLIC / "cv-jose-carlos-cusme-moderno.pdf",
             PUBLIC / "cv-jose-carlos-cusme-montenegro.pdf")


if __name__ == "__main__":
    main()
