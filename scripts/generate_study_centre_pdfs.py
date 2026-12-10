"""Create printable Study Centre guides from exported app content."""
import html
import importlib.util
import json
import os
import sys
import unicodedata

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import PageBreak, Paragraph, SimpleDocTemplate, Spacer, KeepTogether


ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_PATH = os.path.join(ROOT, "tmp", "pdfs", "study-centre-guide-data.json")
OUTPUT_DIR = os.path.join(ROOT, "public", "study-guides")
DOMAIN_TITLES = {
    "criminal-law": "Criminal Law", "constitutional-law": "Constitutional Law",
    "civil-law": "Civil Law", "administrative-law": "Administrative Law",
    "jurisprudence": "Jurisprudence", "law-structures": "Legal Systems and ADR",
    "family-law": "Family Law", "property-real-estate": "Property and Real Estate Law",
    "labour-employment": "Labour and Employment Law", "ip-law": "Intellectual Property Law",
    "tax-law": "Tax Law", "banking-finance-ibc": "Banking, Finance and Insolvency Law",
    "cyber-data-privacy": "Cyber, Data and Privacy Law", "media-entertainment": "Media and Entertainment Law",
    "health-medical": "Health and Medical Law", "international-law": "International Law",
}


def plain(value):
    text = unicodedata.normalize("NFKD", str(value or "")).encode("ascii", "ignore").decode("ascii")
    return html.escape(text.replace("\u00a0", " "))


def load_cases():
    source = os.path.join(ROOT, "legal_sources", "study_enrichments.py")
    spec = importlib.util.spec_from_file_location("study_enrichments", source)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module.DOMAIN_ADDITIONAL_JUDGMENTS


def build_styles():
    styles = getSampleStyleSheet()
    styles.add(ParagraphStyle(name="Cover", parent=styles["Title"], fontName="Helvetica-Bold", fontSize=24, leading=30, alignment=TA_CENTER, textColor=colors.HexColor("#243653"), spaceAfter=12))
    styles.add(ParagraphStyle(name="Subtitle", parent=styles["Normal"], fontSize=10, leading=15, alignment=TA_CENTER, textColor=colors.HexColor("#536273"), spaceAfter=16))
    styles.add(ParagraphStyle(name="Section", parent=styles["Heading1"], fontSize=16, leading=20, textColor=colors.HexColor("#263c5a"), spaceBefore=16, spaceAfter=8, keepWithNext=True))
    styles.add(ParagraphStyle(name="Subsection", parent=styles["Heading2"], fontSize=12, leading=16, textColor=colors.HexColor("#7b541b"), spaceBefore=12, spaceAfter=5, keepWithNext=True))
    styles.add(ParagraphStyle(name="BodyReadable", parent=styles["BodyText"], fontName="Helvetica", fontSize=9.5, leading=15, spaceAfter=7, textColor=colors.HexColor("#1f2937")))
    styles.add(ParagraphStyle(name="Quote", parent=styles["BodyText"], fontSize=9, leading=14, leftIndent=10, borderColor=colors.HexColor("#9a6a19"), borderWidth=2, borderPadding=7, backColor=colors.HexColor("#f6f2e9"), spaceBefore=4, spaceAfter=8))
    styles.add(ParagraphStyle(name="Small", parent=styles["BodyText"], fontSize=8, leading=12, textColor=colors.HexColor("#536273"), spaceAfter=5))
    return styles


def add_page_frame(canvas, document):
    canvas.saveState()
    width, height = A4
    canvas.setStrokeColor(colors.HexColor("#d6dbe2"))
    canvas.line(18 * mm, 15 * mm, width - 18 * mm, 15 * mm)
    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(colors.HexColor("#657080"))
    canvas.drawString(18 * mm, 10 * mm, "TRANA Study Centre - Educational reference")
    canvas.drawRightString(width - 18 * mm, 10 * mm, f"Page {document.page}")
    canvas.restoreState()


def para(text, style):
    return Paragraph(text, style)


def create_pdf(domain_id, title, course, advanced, deep, volumes, cases, styles):
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    destination = os.path.join(OUTPUT_DIR, f"{domain_id}.pdf")
    doc = SimpleDocTemplate(destination, pagesize=A4, rightMargin=18 * mm, leftMargin=18 * mm, topMargin=17 * mm, bottomMargin=21 * mm, title=f"{title} - Study Centre Guide", author="TRANA Study Centre")
    flow = [Spacer(1, 25 * mm), para(plain(title) + "<br/>Study Centre Guide", styles["Cover"]), para("Topic-organized lessons, statute and library maps, guided case briefs, and source links", styles["Subtitle"]), para("Course overview", styles["Section"]), para(plain(course["introduction"]), styles["BodyReadable"]), para("How to study each rule", styles["Section"]), para("For each topic, identify the governing text and its commencement, break the rule into elements or conditions, connect each element to evidence, consider the strongest counterargument, and explain the legal consequence or remedy. Verify the complete current source before relying on a quotation.", styles["BodyReadable"]), PageBreak()]
    all_lessons = list(course.get("lessons", [])) + list(advanced or []) + list(deep or [])
    flow.append(para("Classroom lessons", styles["Section"]))
    for index, lesson in enumerate(all_lessons, 1):
        block = [para(f"{index}. {plain(lesson['topic'])}", styles["Subsection"]), para("<b>Explanation</b><br/>" + plain(lesson["explanation"]), styles["BodyReadable"]), para("<b>Apply to facts</b><br/>" + plain(lesson["application"]), styles["BodyReadable"])]
        if lesson.get("workedExample"):
            block.append(para("<b>Worked hypothetical</b><br/>" + plain(lesson["workedExample"]), styles["BodyReadable"]))
        if lesson.get("keyDistinction"):
            block.append(para("<b>Key distinction</b><br/>" + plain(lesson["keyDistinction"]), styles["BodyReadable"]))
        exam_focus = para("<b>Exam focus</b><br/>" + plain(lesson["examFocus"]), styles["BodyReadable"])
        if lesson.get("selfCheck"):
            self_check = para("<b>Check your understanding</b><br/>" + plain(lesson["selfCheck"]), styles["BodyReadable"])
            block.append(KeepTogether([exam_focus, self_check]))
        else:
            block.append(exam_focus)
        flow.append(KeepTogether(block))

    flow.append(PageBreak())
    flow.append(para("Legal Library books and topics", styles["Section"]))
    for volume in volumes:
        flow.append(para(plain(volume["short_name"]) + " - " + plain(volume.get("status", "")), styles["Subsection"]))
        flow.append(para(plain(volume.get("summary", "")), styles["BodyReadable"]))
        if volume.get("official_url"):
            flow.append(para("Primary source: <link href=\"" + plain(volume["official_url"]) + "\" color=\"#174e87\">" + plain(volume.get("full_name", "Open official source")) + "</link>", styles["Small"]))
        for topic in volume.get("key_provisions", []):
            flow.append(para(plain(topic.get("ref", "Topic")) + ": " + plain(topic.get("title", "")), styles["BodyReadable"]))
            if domain_id == "criminal-law":
                flow.append(para("<b>Chapter and section map:</b> " + plain(topic.get("text", "")), styles["BodyReadable"]))
            else:
                flow.append(para(plain(topic.get("text", "")), styles["Quote"]))
            flow.append(para("<b>Faculty walkthrough:</b> Name the person or institution governed, the rule's conditions, its effect, safeguards, and exceptions. Restate it in plain language; then apply each condition to facts and identify the strongest counterargument. Use the source link for complete wording and amendments.", styles["BodyReadable"]))

    flow.append(PageBreak())
    flow.append(para("Case law: guided judgment briefs", styles["Section"]))
    for index, case in enumerate(cases or [], 1):
        flow.append(para(f"{index}. {plain(case.get('case_name', 'Case'))}", styles["Subsection"]))
        citation = " | ".join(filter(None, [case.get("citation", ""), case.get("bench", ""), case.get("date", "")]))
        flow.append(para(plain(citation), styles["Small"]))
        flow.append(para("<b>Facts and procedural context</b><br/>" + plain(case.get("summary", "")), styles["BodyReadable"]))
        flow.append(para("<b>Principle and ratio as summarized in the course catalog</b><br/>" + plain(case.get("legal_significance", "")), styles["BodyReadable"]))
        if case.get("exam_application"):
            flow.append(para("<b>Application</b><br/>" + plain(case["exam_application"]), styles["BodyReadable"]))
        flow.append(para("<b>Argument exercise:</b> Open the complete judgment and identify each side's actual submissions, the issue for decision, the evidence or precedent relied on, and which reasoning was necessary to the result. Distinguish the holding from wider observations and test the rule against a new fact pattern.", styles["BodyReadable"]))
        if case.get("source_url"):
            flow.append(para("Complete judgment: <link href=\"" + plain(case["source_url"]) + "\" color=\"#174e87\">" + plain(case.get("source_label", case.get("case_name", "Open judgment"))) + "</link>", styles["Small"]))
    flow.append(Spacer(1, 10))
    flow.append(para("Educational reference only. Verify current statutory text, amendments, commencement notifications, procedural rules, and controlling precedent for the relevant date and jurisdiction. This guide is not legal advice. Judgment briefs are summaries; use the linked full-text judgment for the court's complete reasoning and submissions.", styles["Small"]))
    doc.build(flow, onFirstPage=add_page_frame, onLaterPages=add_page_frame)


def main():
    with open(DATA_PATH, encoding="utf-8") as stream:
        data = json.load(stream)
    spec = importlib.util.spec_from_file_location("study_enrichments", os.path.join(ROOT, "legal_sources", "study_enrichments.py"))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    folders = {folder["domain_id"]: folder for folder in data["folders"]}
    acts = data["acts"]
    styles = build_styles()
    for domain_id, title in DOMAIN_TITLES.items():
        course = data["courses"][domain_id]
        if domain_id == "criminal-law":
            volumes = []
            for act in acts:
                chapters = [{"ref": f"Chapter {chapter['number']} - sections {chapter['range']}", "title": chapter["title"], "text": f"Chapter map for sections {chapter['range']}. Open the linked Act for the complete section text, illustrations, explanations, provisos, and amendments."} for chapter in act.get("chapters", [])]
                volumes.append({"short_name": act["short_name"], "full_name": act["full_name"], "status": act["status"], "summary": act["description"], "official_url": act.get("official_url", "https://www.indiacode.nic.in/"), "key_provisions": chapters})
        else:
            volumes = folders.get(domain_id, {}).get("volumes", [])
        create_pdf(domain_id, title, course, data["advanced"].get(domain_id, []), data["deep"].get(domain_id, []), volumes, module.DOMAIN_ADDITIONAL_JUDGMENTS.get(domain_id, []), styles)
    print(f"Created {len(DOMAIN_TITLES)} subject PDFs under {OUTPUT_DIR}")


if __name__ == "__main__":
    main()
