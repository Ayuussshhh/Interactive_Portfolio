"""Build the Word résumé template from src/content/resume-template.json.

    pip install python-docx
    python scripts/build_resume_docx.py
"""
import json
from pathlib import Path

from docx import Document
from docx.enum.text import WD_TAB_ALIGNMENT
from docx.opc.constants import RELATIONSHIP_TYPE
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Mm, Pt, RGBColor

ROOT = Path(__file__).resolve().parent.parent
GREEN, INK, GREY = RGBColor(0x00, 0x66, 0x55), RGBColor(0x15, 0x25, 0x39), RGBColor(0x43, 0x56, 0x69)
FONT = "Calibri"
WIDTH = Mm(210 - 2 * 14)


def style(doc, name, size, color=INK, bold=False, before=0, after=0):
    item = doc.styles[name]
    item.font.name, item.font.size, item.font.bold, item.font.italic = FONT, Pt(size), bold, False
    item.font.color.rgb = color
    fonts = item.element.get_or_add_rPr().get_or_add_rFonts()
    for key in list(fonts.attrib):
        if "Theme" in key:
            del fonts.attrib[key]
    for key in ("w:ascii", "w:hAnsi", "w:cs", "w:eastAsia"):
        fonts.set(qn(key), FONT)
    layout = item.paragraph_format
    layout.space_before, layout.space_after, layout.line_spacing = Pt(before), Pt(after), 1.08
    return item


def run(paragraph, text, size=None, color=None, bold=None):
    part = paragraph.add_run(text)
    if size:
        part.font.size = Pt(size)
    if color is not None:
        part.font.color.rgb = color
    part.bold = bold
    return part


def link(paragraph, text, href, size):
    rel = paragraph.part.relate_to(href, RELATIONSHIP_TYPE.HYPERLINK, is_external=True)
    holder = OxmlElement("w:hyperlink")
    holder.set(qn("r:id"), rel)
    holder.append(run(paragraph, text, size, GREEN, True)._r)
    paragraph._p.append(holder)


def underline(paragraph):
    border = OxmlElement("w:pBdr")
    line = OxmlElement("w:bottom")
    for key, value in (("val", "single"), ("sz", "4"), ("space", "2"), ("color", "BCD2CB")):
        line.set(qn(f"w:{key}"), value)
    border.append(line)
    # Word expects pBdr before spacing in the paragraph properties.
    paragraph._p.get_or_add_pPr().insert_element_before(border, "w:shd", "w:tabs", "w:spacing", "w:ind", "w:jc")


def build(data, target):
    doc = Document()
    page = doc.sections[0]
    page.page_width, page.page_height = Mm(210), Mm(297)
    page.left_margin = page.right_margin = Mm(14)
    page.top_margin = page.bottom_margin = Mm(12)
    doc.core_properties.title = "Software engineer résumé template"
    doc.core_properties.author = data["name"]

    style(doc, "Normal", 10.5)
    style(doc, "Title", 25, bold=True)
    border = doc.styles["Title"].element.pPr.find(qn("w:pBdr"))
    if border is not None:
        doc.styles["Title"].element.pPr.remove(border)
    style(doc, "Heading 1", 11.5, GREEN, True, before=12, after=5)
    style(doc, "Heading 2", 11.5, INK, True, before=5, after=1)
    bullet = style(doc, "List Bullet", 10.5, after=2)
    bullet.paragraph_format.left_indent, bullet.paragraph_format.first_line_indent = Mm(4.5), Mm(-4.5)

    doc.add_paragraph(data["name"], "Title")
    run(doc.add_paragraph(), data["headline"], 12.5, GREEN, True)
    contact = doc.add_paragraph()
    run(contact, data["location"], 10, GREY)
    for item in data["contacts"]:
        run(contact, "  ·  ", 10, GREY)
        link(contact, item["label"], item["href"], 10)

    for section in data["sections"]:
        underline(doc.add_paragraph(section["title"].upper(), "Heading 1"))
        if section.get("text"):
            doc.add_paragraph(section["text"])
        for item in section.get("items", []):
            head = doc.add_paragraph(style="Heading 2")
            head.paragraph_format.tab_stops.add_tab_stop(WIDTH, WD_TAB_ALIGNMENT.RIGHT)
            run(head, item["title"])
            if item.get("sub"):
                run(head, "  " + item["sub"], 10.5, GREY, False)
            run(head, "\t")
            if item.get("rightHref"):
                link(head, item["right"], item["rightHref"], 10)
            else:
                run(head, item["right"], 10, GREY, False)
            if item.get("text"):
                doc.add_paragraph(item["text"])
            for point in item.get("points", []):
                doc.add_paragraph(point, "List Bullet")
        for name, text in section.get("rows", []):
            row = doc.add_paragraph()
            run(row, name + ": ", bold=True)
            run(row, text)
    doc.save(target)


if __name__ == "__main__":
    data = json.loads((ROOT / "src/content/resume-template.json").read_text(encoding="utf-8"))
    out = ROOT / "public/resume/software-engineer-resume-template.docx"
    out.parent.mkdir(parents=True, exist_ok=True)
    build(data, out)
    print(out)
