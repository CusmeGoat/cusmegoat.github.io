"""Genera el CV público y comprueba ambas descargas antes de actualizar el sitio."""

from __future__ import annotations

import argparse
import os
import re
from pathlib import Path
from shutil import copyfile
from subprocess import run
from tempfile import TemporaryDirectory
from xml.etree import ElementTree
from zipfile import ZipFile

from build_cv_word import build_word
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
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
DOCX = "cv-jose-carlos-cusme.docx"
PDF = "cv-jose-carlos-cusme-montenegro.pdf"
ALIASES = [f"cv-jose-carlos-cusme-{name}.pdf" for name in ("ats", "moderno", "editorial")]

# La lista de destinos públicos excluye los certificados alojados en unidades personales.
LINKS = {
    f"mailto:{EMAIL}",
    GITHUB,
    LINKEDIN,
    PORTFOLIO,
    PORTFOLIO + "#proyectos",
    *(PORTFOLIO + anchor for _, _, anchor, _ in PROJECTS if anchor),
}


def expected_pages() -> list[list[str]]:
    first = [
        NAME,
        EMAIL,
        ROLE,
        SUMMARY,
        "Perfil profesional",
        "Experiencia profesional",
        "Formación académica",
    ]
    second = ["Proyectos", "Conocimientos técnicos"]
    third = ["Idiomas", LANGUAGES, "Cursos y certificados de formación"]
    for title, org, date, bullets in JOBS:
        first.extend([title, org, date, *bullets])
    for title, detail in EDUCATION:
        first.extend([title, detail])
    for title, detail, _, bullets in PROJECTS:
        second.extend([title, detail, *bullets])
    for title, detail in SKILLS:
        second.extend([title, detail])
    for title, detail in TRAINING:
        third.extend([title, detail])
    return [first, second, third]


def normalized(value: str) -> str:
    return "".join(value.casefold().split())


def check_content(text: str, expected: list[str]) -> None:
    content = normalized(text)
    for phrase in expected:
        if normalized(phrase) not in content:
            raise ValueError(f"Falta contenido del CV: {phrase[:40]}")


def check_privacy(content: str, links: set[str]) -> None:
    if links != LINKS:
        raise ValueError("Los enlaces no coinciden con la lista de destinos públicos.")
    emails = set(re.findall(r"[\w.+-]+@[\w.-]+\.[a-z]{2,}", content.lower()))
    if emails != {EMAIL}:
        raise ValueError("Se esperaba únicamente el correo público.")
    # Prefijo internacional o número móvil nacional, incluso con espacios o guiones.
    if re.search(
        r"\+\s*593|(?<!\d)0[\s.-]*9(?:[\s.-]*\d){8}(?!\d)|tel:|wa\.me/|1drv\.ms", content, re.IGNORECASE
    ):
        raise ValueError("Se encontró un teléfono o un enlace personal.")
    if any(
        term in content.casefold()
        for term in (
            "portal das",
            "motor masivo",
            "motor corporativo",
            "listas no contactables",
        )
    ):
        raise ValueError("Se encontró un nombre interno.")


def validate_word(path: Path) -> None:
    # Incluye tablas, propiedades, encabezados y relaciones, además de los párrafos.
    with ZipFile(path) as archive:
        parts = [
            ElementTree.fromstring(archive.read(name))
            for name in archive.namelist()
            if name.endswith((".xml", ".rels"))
        ]
    nodes = [node for part in parts for node in part.iter()]
    text = " ".join(node.text or "" for node in nodes)
    attrs = " ".join(value for node in nodes for value in node.attrib.values())
    links = {node.attrib["Target"] for node in nodes if node.get("TargetMode") == "External"}
    check_privacy(text + " " + attrs, links)
    check_content(text, [item for page in expected_pages() for item in page])


def validate_pdf(path: Path) -> None:
    reader = PdfReader(path)
    pages = expected_pages()
    if len(reader.pages) != len(pages):
        raise ValueError(f"Revisa los saltos de página. Se esperaban {len(pages)} páginas.")
    links = set()
    texts = []
    for page, expected in zip(reader.pages, pages):
        text = page.extract_text() or ""
        check_content(text, expected)
        texts.append(text)
        for annotation in page.get("/Annots", []):
            action = annotation.get_object().get("/A", {})
            if action.get("/URI"):
                links.add(str(action["/URI"]))
    check_privacy(" ".join([*texts, *links, str(reader.metadata)]), links)


def export_pdf(word: Path, pdf: Path) -> None:
    # Word conserva las fuentes, los vínculos y la paginación del documento editable.
    command = """
    $ErrorActionPreference = 'Stop'
    $word = New-Object -ComObject Word.Application
    try {
        $word.Visible = $false
        $word.DisplayAlerts = 0
        $document = $word.Documents.Open($env:CV_WORD, $false, $true, $false)
        try {
            $document.Repaginate()
            $document.ExportAsFixedFormat($env:CV_PDF, 17)
        } finally { $document.Close(0) }
    } finally { $word.Quit(0) }
    """
    run(
        ["pwsh.exe", "-NoProfile", "-NonInteractive", "-Command", command],
        env={**os.environ, "CV_WORD": str(word), "CV_PDF": str(pdf)},
        check=True,
    )


def validate_release() -> None:
    validate_word(PUBLIC / DOCX)
    validate_pdf(PUBLIC / PDF)
    canonical = (PUBLIC / PDF).read_bytes()
    if any((PUBLIC / alias).read_bytes() != canonical for alias in ALIASES):
        raise ValueError("Hay un enlace anterior con una versión desactualizada.")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--check", action="store_true", help="Validar los archivos existentes sin usar Word"
    )
    if not parser.parse_args().check:
        temp_root = ROOT / "tmp"
        temp_root.mkdir(exist_ok=True)
        with TemporaryDirectory(dir=temp_root, prefix="cv-publico-") as directory:
            word, pdf = Path(directory) / DOCX, Path(directory) / PDF
            build_word(word)
            validate_word(word)
            export_pdf(word, pdf)
            validate_pdf(pdf)
            copyfile(word, PUBLIC / DOCX)
            for name in [PDF, *ALIASES]:
                copyfile(pdf, PUBLIC / name)
    validate_release()
    print(f"CV público validado en PDF y Word. {len(PROJECTS)} proyectos y {len(TRAINING)} cursos.")


if __name__ == "__main__":
    main()
