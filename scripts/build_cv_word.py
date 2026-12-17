"""Recrea la estructura de la referencia en Word, con tablas y enlaces nativos."""

from pathlib import Path

from cv_content import (
    EDUCATION,
    EMAIL,
    GITHUB,
    JOBS,
    LANGUAGES,
    LINKEDIN,
    NAME,
    PORTFOLIO,
    PROJECTS,
    ROLE,
    SKILLS,
    SUMMARY,
    TRAINING,
)
from docx import Document
from docx.enum.style import WD_STYLE_TYPE
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT as Vertical
from docx.enum.table import WD_ROW_HEIGHT_RULE
from docx.enum.table import WD_TABLE_ALIGNMENT as TableAlign
from docx.enum.text import WD_ALIGN_PARAGRAPH as Align
from docx.opc.constants import RELATIONSHIP_TYPE as RT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, RGBColor

ROOT = Path(__file__).resolve().parents[1]

INK, BLUE, MUTED = "111111", "243B53", "52606D"
BODY, HEAD = "Aptos", "Calibri"


def el(name, **attrs):
    node = OxmlElement("w:" + name)
    for k, v in attrs.items():
        node.set(qn("w:" + k), str(v))
    return node


def styles(doc):
    for key, family, size, bold, color, line, before, after in [
        ("Normal", BODY, 10, False, INK, 13.2, 0, 0),
        ("Title", HEAD, 22, True, INK, 27, 0, 1),
        ("Rol", BODY, 11, True, INK, 15, 0, 7),
        ("Contacto", BODY, 9, False, MUTED, 14, 0, 0),
        ("Heading 1", HEAD, 10.5, True, INK, 14, 13, 6),
        ("Heading 2", BODY, 10.5, True, INK, 13.5, 6, 1),
        ("Fechas", BODY, 9, False, MUTED, 12, 0, 3),
        ("List Bullet", BODY, 9.5, False, INK, 12.6, 0, 3.3),
        ("Formación", BODY, 9, False, INK, 12, 0, 4),
        ("Área", BODY, 8.5, True, BLUE, 11, 0, 0),
        ("Conocimientos", BODY, 8.5, False, INK, 11, 0, 0),
        ("Curso", BODY, 10, False, BLUE, 13, 0, 2.5),
        ("Entidad", BODY, 8.5, False, MUTED, 11, 0, 0),
        ("Encabezado CV", BODY, 8, True, INK, 10, 0, 0),
    ]:
        style = (
            doc.styles[key] if key in doc.styles else doc.styles.add_style(key, WD_STYLE_TYPE.PARAGRAPH)
        )
        if key != "Normal":
            style.base_style = doc.styles["Normal"]
        props = style.element.get_or_add_rPr()
        for n in list(props):
            props.remove(n)
        style.font.name = family
        style.font.size = Pt(size)
        style.font.bold = bold
        style.font.color.rgb = RGBColor.from_string(color)
        props.append(el("lang", val="es-EC"))
        pf = style.paragraph_format
        pf.line_spacing = Pt(line)
        pf.space_before = Pt(before)
        pf.space_after = Pt(after)
        pf.keep_together = True
        pf.keep_with_next = key in ("Heading 1", "Heading 2", "Fechas", "Curso")
        for node in style.element.xpath("./w:pPr/w:pBdr|./w:pPr/w:contextualSpacing"):
            node.getparent().remove(node)
    # Posiciones del punto y del texto tomadas de la plantilla original.
    numbering = doc.part.numbering_part.element
    abstract = el("abstractNum", abstractNumId="90")
    abstract.append(el("multiLevelType", val="singleLevel"))
    level = el("lvl", ilvl=0)
    level.extend(
        [
            el("start", val=1),
            el("numFmt", val="bullet"),
            el("lvlText", val="•"),
            el("lvlJc", val="left"),
        ]
    )
    props = el("pPr")
    tabs = el("tabs")
    tabs.append(el("tab", val="num", pos=260))
    props.extend([tabs, el("ind", left=260, hanging=190)])
    fmt = el("rPr")
    fmt.append(el("rFonts", ascii=BODY, hAnsi=BODY, eastAsia=BODY, cs=BODY, hint="default"))
    level.extend([props, fmt])
    abstract.append(level)
    numbering.insert(0, abstract)
    num = el("num", numId=90)
    num.append(el("abstractNumId", val=90))
    numbering.append(num)
    bullet = doc.styles["List Bullet"].element.get_or_add_pPr().get_or_add_numPr()
    bullet.get_or_add_numId().val = 90
    bullet.get_or_add_ilvl().val = 0


def part(p, text, *, bold=None, size=None, color=None, url=None):
    r = p.add_run(text)
    if bold is not None:
        r.bold = bold
    if size:
        r.font.size = Pt(size)
    if color or url:
        r.font.color.rgb = RGBColor.from_string(color or BLUE)
    if url:
        r.underline = True
        link = el("hyperlink")
        link.set(qn("r:id"), p.part.relate_to(url, RT.HYPERLINK, is_external=True))
        link.append(r._r)
        p._p.append(link)
    return r


def table(doc, widths, count, padx=4, pady=4, lined=True):
    t = doc.add_table(rows=count, cols=len(widths))
    t.autofit = False
    t.alignment = TableAlign.CENTER
    pr = t._tbl.tblPr
    if lined:
        borders = el("tblBorders")
        for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
            borders.append(el(edge, val="single", sz=4, color="D9D9D9"))
        pr.append(borders)
    margins = el("tblCellMar")
    for edge, value in zip(("top", "left", "bottom", "right"), (pady, padx, pady, padx)):
        margins.append(el(edge, w=round(20 * value), type="dxa"))
    pr.append(margins)
    for col, w in zip(t.columns, widths):
        col.width = Pt(w)
    for i, row in enumerate(t.rows):
        row._tr.get_or_add_trPr().append(el("cantSplit"))
        for c, w in zip(row.cells, widths):
            c.width = Pt(w)
            c.vertical_alignment = Vertical.CENTER
            if lined and i % 2:
                c._tc.get_or_add_tcPr().append(el("shd", val="clear", fill="F7F9FB"))
    return t


def textcell(cell, style, text=""):
    p = cell.paragraphs[0]
    p.style = style
    if text:
        p.add_run(text)
    return p


def hero(doc):
    t = table(doc, [403, 96.5], 1, 0, 0, False)
    info, pic = t.rows[0].cells
    textcell(info, "Title", "JOSÉ CARLOS\nCUSME MONTENEGRO")
    info.add_paragraph(ROLE, "Rol")
    info.add_paragraph("Guayaquil, Ecuador", "Contacto")
    mail = info.add_paragraph(style="Contacto")
    part(mail, EMAIL, color=MUTED, url="mailto:" + EMAIL).underline = False
    links = info.add_paragraph("LinkedIn  ", "Contacto")
    part(links, "jose-carlos-cusme-montenegro", url=LINKEDIN)
    links.add_run("  ·  GitHub  ")
    part(links, "CusmeGoat", url=GITHUB)
    promo = info.add_paragraph(style="Contacto")
    part(promo, "Portafolio  ", bold=True, color=BLUE)
    part(promo, "cusmegoat.github.io", bold=True, url=PORTFOLIO)
    p = pic.paragraphs[0]
    p.paragraph_format.line_spacing = 1.0
    p.alignment = Align.RIGHT
    p.paragraph_format.space_before = p.paragraph_format.space_after = Pt(0)
    part(p, "", size=1).add_picture(str(ROOT / "public/jose-carlos-cusme.png"), width=Pt(96.3))
    p._p.xpath(".//wp:docPr")[0].set("descr", NAME)


def heading(doc, text, *, new=False, before=None, after=None):
    p = doc.add_heading(text.upper(), level=1)
    f = p.paragraph_format
    if new:
        f.page_break_before = True
        f.space_before = Pt(0)
    if before is not None:
        f.space_before = Pt(before)
    if after is not None:
        f.space_after = Pt(after)


def bullets(doc, items, space=None):
    for item in items:
        p = doc.add_paragraph(item, "List Bullet")
        if space is not None:
            p.paragraph_format.space_after = Pt(space)


def page1(doc):
    hero(doc)
    heading(doc, "Perfil profesional", before=16, after=6)
    doc.add_paragraph(SUMMARY)
    heading(doc, "Experiencia profesional", before=14, after=6)
    for i, (title, org, dates, items) in enumerate(JOBS):
        p = doc.add_heading(title, level=2)
        if i == 0:
            p.paragraph_format.space_before = Pt(0)
        part(p, "  |  " + org, bold=False, color=BLUE, size=10)
        doc.add_paragraph(dates, "Fechas")
        bullets(doc, items)
    heading(doc, "Formación académica", before=13, after=5)
    for subject, school in EDUCATION:
        p = doc.add_paragraph(style="Formación")
        part(p, subject, bold=True)
        p.add_run("  |  " + school)


def page2(doc):
    heading(doc, "Proyectos", new=True, after=5)
    p = doc.add_paragraph(style="Contacto")
    part(p, "Ver casos de uso y ejemplos interactivos en el portafolio", url=PORTFOLIO + "#proyectos")
    for title, meta, anchor, items in PROJECTS:
        p = doc.add_heading(level=2)
        p.paragraph_format.space_before = Pt(6)
        p.paragraph_format.space_after = Pt(2)
        part(p, title, bold=True, url=PORTFOLIO + anchor if anchor is not None else None)
        part(p, "  |  " + meta, color=MUTED, size=9.5, bold=False)
        bullets(doc, items, 3.1)
    heading(doc, "Conocimientos técnicos", before=13, after=6)
    t = table(doc, [105, 394.5], len(SKILLS), 4.5, 3.5)
    for row, (attribute, desc) in zip(t.rows, SKILLS):
        textcell(row.cells[0], "Área", attribute)
        textcell(row.cells[1], "Conocimientos", desc)


def page3(doc):
    heading(doc, "Idiomas", new=True)
    doc.add_paragraph(LANGUAGES)
    heading(doc, "Cursos y certificados de formación", before=18, after=8)
    entries = TRAINING
    t = table(doc, [249.75, 249.75], (len(entries) + 1) // 2, 6, 6.5)
    for i, row in enumerate(t.rows):
        row.height = Pt(47)
        row.height_rule = WD_ROW_HEIGHT_RULE.AT_LEAST
        if i * 2 + 1 == len(entries):
            row.cells[0].merge(row.cells[1])
        for j, cell in enumerate(row.cells):
            k = i * 2 + j
            if k >= len(entries):
                break
            title, meta = entries[k]
            p = textcell(cell, "Curso")
            part(p, title, bold=True)
            cell.add_paragraph(meta, "Entidad")


def build_word(path: Path) -> None:
    doc = Document()
    styles(doc)
    sec = doc.sections[0]
    sec.page_width, sec.page_height = Pt(612), Pt(792)
    sec.left_margin = sec.right_margin = Pt(56.25)
    sec.top_margin, sec.bottom_margin = Pt(51.5), Pt(44)
    sec.different_first_page_header_footer = True
    sec.header_distance = Pt(20.5)
    hdr = sec.header.paragraphs[0]
    hdr.style = "Encabezado CV"
    hdr.alignment = Align.RIGHT
    hdr.add_run(NAME.upper())
    meta = doc.core_properties
    meta.title = f"{NAME} | Desarrollo Full Stack y DevOps"
    meta.author = NAME
    meta.subject = "Java, Spring Boot, Angular y OpenShift"
    meta.language = "es-EC"
    meta.comments = ""
    meta.keywords = "Java, Spring Boot, Angular, OpenShift, CI/CD, DevOps, Oracle, PL/SQL, C4"
    page1(doc)
    page2(doc)
    page3(doc)
    doc.save(path)
