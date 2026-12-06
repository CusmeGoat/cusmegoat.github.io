"""Construye la versión editable del CV a partir de los mismos datos que los PDF."""

from pathlib import Path

from docx import Document
from docx.document import Document as WordDocument
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.opc.constants import RELATIONSHIP_TYPE as RT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Mm, Pt, RGBColor
from docx.text.paragraph import Paragraph


INK = "182D43"
ACCENT = "165A9D"
MUTED = "53677B"


def format_styles(document: WordDocument) -> None:
    styles = document.styles
    for name, size, color in (
        ("Normal", 11, INK),
        ("Title", 23, INK),
        ("Subtitle", 11, ACCENT),
        ("Heading 1", 14, ACCENT),
        ("Heading 2", 11.5, INK),
        ("List Bullet", 11, INK),
        ("Footer", 9, MUTED),
    ):
        style = styles[name]
        style.font.name = "Segoe UI"
        style.font.size = Pt(size)
        style.font.color.rgb = RGBColor.from_string(color)
        properties = style.element.get_or_add_rPr()
        for attribute in ("asciiTheme", "hAnsiTheme", "eastAsiaTheme", "cstheme"):
            properties.rFonts.attrib.pop(qn(f"w:{attribute}"), None)
        paragraph = style.paragraph_format
        paragraph.line_spacing = 1.12
        paragraph.space_after = Pt(5)

    language = OxmlElement("w:lang")
    language.set(qn("w:val"), "es-EC")
    styles["Normal"].element.get_or_add_rPr().append(language)

    title = styles["Title"]
    title.font.bold = True
    title.paragraph_format.space_after = Pt(3)
    for border in title.element.xpath("./w:pPr/w:pBdr/w:bottom"):
        border.set(qn("w:val"), "nil")
    for level in (1, 2):
        heading = styles[f"Heading {level}"]
        heading.font.bold = True
        heading.paragraph_format.space_before = Pt(11 if level == 1 else 7)
        heading.paragraph_format.space_after = Pt(4 if level == 1 else 1)
        heading.paragraph_format.keep_with_next = True


def add_link(paragraph: Paragraph, text: str, url: str) -> None:
    link = OxmlElement("w:hyperlink")
    link.set(qn("r:id"), paragraph.part.relate_to(url, RT.HYPERLINK, is_external=True))
    run = paragraph.add_run(text)
    run.font.color.rgb = RGBColor.from_string(ACCENT)
    run.underline = True
    link.append(run._r)
    paragraph._p.append(link)


def add_metadata(document: WordDocument, text: str, *, with_next: bool = False) -> Paragraph:
    paragraph = document.add_paragraph()
    paragraph.paragraph_format.keep_with_next = with_next
    paragraph.paragraph_format.space_after = Pt(3)
    run = paragraph.add_run(text.replace(" | ", " — "))
    run.font.size = Pt(10)
    run.font.color.rgb = RGBColor.from_string(MUTED)
    return paragraph


def add_bullets(document: WordDocument, items: list[str]) -> None:
    for item in items:
        paragraph = document.add_paragraph(item, style="List Bullet")
        paragraph.paragraph_format.keep_together = True


def add_page_number(paragraph: Paragraph) -> None:
    paragraph.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    paragraph.add_run("Página ")
    field = OxmlElement("w:fldSimple")
    field.set(qn("w:instr"), "PAGE")
    paragraph._p.append(field)


def build_word(path: Path, cv: dict) -> None:
    document = Document()
    section = document.sections[0]
    section.page_width, section.page_height = Mm(210), Mm(297)
    section.left_margin = section.right_margin = Mm(17)
    section.top_margin = section.bottom_margin = Mm(16)
    section.footer_distance = Mm(8)
    format_styles(document)
    add_page_number(section.footer.paragraphs[0])

    properties = document.core_properties
    properties.title = f"CV de {cv['name']}"
    properties.author = cv["name"]
    properties.subject = "Desarrollo Full Stack y DevOps"
    properties.comments = ""
    properties.language = "es-EC"

    document.add_paragraph(cv["name"], "Title")
    document.add_paragraph(cv["role"].replace(" | ", " — "), "Subtitle")
    contact = add_metadata(document, f"{cv['location']}  /  ")
    add_link(contact, cv["email"], f"mailto:{cv['email']}")
    links = add_metadata(document, "")
    for index, (label, url) in enumerate((
        (cv["portfolio"], f"https://{cv['portfolio']}/"),
        (cv["github"], f"https://{cv['github']}"),
        ("LinkedIn", f"https://www.{cv['linkedin']}/"),
    )):
        if index:
            links.add_run("  /  ")
        add_link(links, label, url)

    document.add_heading("Perfil profesional", level=1)
    document.add_paragraph(cv["summary"])
    document.add_heading("Experiencia profesional", level=1)
    for job in cv["experience"]:
        document.add_heading(job["role"], level=2)
        add_metadata(document, f"{job['org']}, {job['period']}", with_next=True)
        add_bullets(document, job["bullets"])

    heading = document.add_heading("Proyectos seleccionados", level=1)
    heading.paragraph_format.page_break_before = True
    for project in cv["projects"]:
        title = document.add_heading(level=2)
        if "url" in project:
            add_link(title, project["name"], project["url"])
        else:
            title.add_run(project["name"])
        add_metadata(document, project["meta"], with_next=True)
        add_bullets(document, project["bullets"])

    heading = document.add_heading("Arquitectura y automatización", level=1)
    heading.paragraph_format.page_break_before = True
    for index, items in enumerate((cv["architecture"], cv["skills"])):
        if index:
            document.add_heading("Competencias técnicas", level=1)
        for label, value in items:
            paragraph = document.add_paragraph()
            paragraph.add_run(f"{label}. ").bold = True
            paragraph.add_run(value)
    document.add_heading("Formación académica", level=1)
    document.add_paragraph(cv["education"].replace(" | ", " — "))
    document.add_heading("Formación complementaria", level=1)
    add_bullets(document, [item.replace(" | ", " — ") for item in cv["training"]])
    document.add_heading("Idiomas", level=1)
    document.add_paragraph(cv["languages"].replace(" | ", ", "))

    document.save(path)
