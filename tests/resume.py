from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from reportlab.lib.pagesizes import LETTER
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable, KeepTogether
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import inch
import os

outdir="/mnt/data"
docx_path=os.path.join(outdir,"Samundeeswari_Data_Excel_Specialist_One_Page_Times_New_Roman.docx")
pdf_path=os.path.join(outdir,"Samundeeswari_Data_Excel_Specialist_One_Page_Times_New_Roman.pdf")

# Source-based details from user's uploaded resume; links preserved from source.
name="Samundeeswari Muthukumar (Samu)"
contact="Mississauga, ON  |  samu.analyst@gmail.com  |  437-443-6476"
linkedin_url="https://www.linkedin.com/in/Samu-learn07/"
certs=[
    ("SailPoint – Identity Security Leader", "https://verify.skilljar.com/c/e9zxc97btk3n"),
    ("Great Learning – Data Visualization with Power BI", "https://www.mygreatlearning.com/certificate/JGMFUFSM"),
    ("LinkedIn – IAM Fundamentals with Okta", None), # source lists a certificate ID, not a public URL
    ("Eduinx – Master Data Science with Generative AI", "https://user48861.na.imgto.link/public/20261028/20fe4468146d66d2913c53b7-data-science-with-gen-ai.avif"),
]
cert_id="0612f932054257db02e3ec13f3361a1bad72791a1a21b3034679043b2288c91d"

summary=("Data and Business Analyst experienced in data analysis, SQL querying, data cleaning, validation, and reporting. "
         "Skilled in Excel (XLOOKUP/VLOOKUP, PivotTables, Power Query, data validation and formatting), SQL, Python, Power BI, and Tableau. "
         "Hands-on experience with SharePoint and Power Automate, with additional experience in system testing, user-level access controls, "
         "database security considerations, and data visualization projects.")

skills=[
("Excel & Microsoft 365","Data cleaning/formatting, validation, XLOOKUP/VLOOKUP, PivotTables, Power Query, macros/Office Scripts; SharePoint; Power Automate"),
("Data & Reporting","SQL, Python, data quality, reporting, dashboard development, Power BI, Tableau, Seaborn, NumPy, JASP"),
("Systems & Process","MySQL, system testing, user-level access controls, database security considerations, stakeholder requirements"),
]
jobs=[
("Junior Business Analyst","Redmind Technologies","Apr 2022 – May 2023",[
"Used SQL to retrieve and manage data while supporting data consistency and controlled access.",
"Worked with developers and stakeholders to define system requirements and user roles; participated in system testing and validation."
]),
("Academic Assistant","Bharath University","Mar 2021 – Aug 2022",[
"Assessed student learning outcomes, contributing to a reported 13% improvement in undergraduate course performance; delivered 30+ weekly tutoring sessions.",
"Coordinated appointments and submitted bi-weekly curriculum progress reports to professors."
]),
("Freelance Data Analyst","Chennai Institute of Technology","Jun 2012 – May 2015",[
"Worked on datasets exceeding 20 GB using SQL during three hackathons and completed freelance data collection, cleaning, and analysis using Python and SQL.",
"Created dynamic dashboards that reduced reporting time by a reported 20%; presented data analytics to 180+ students and industry professionals."
]),
("Film Review Data Analyst","Independent Project","Aug 2017 – Aug 2019",[
"Used K-Nearest Neighbors with Tableau to explore content targeting for ages 15–25; refined methodology to reduce selection time per movie and song."
]),
]
education="M.Tech., Computer Science & Engineering — Bharath University, Chennai, India | May 2012"
research='Published research: “Inclusion of Road Network in the Spatial Database for Features Searching Using Dynamic Index” — International Journal of Computer Science and Engineering Survey, UK. Presented at LIIT-2012, R.M.D. Engineering College.'

# DOCX with letter page, Times New Roman, one-page density
doc=Document()
sec=doc.sections[0]
sec.page_width=Inches(8.5); sec.page_height=Inches(11)
sec.top_margin=Inches(0.38); sec.bottom_margin=Inches(0.38)
sec.left_margin=Inches(0.52); sec.right_margin=Inches(0.52)
normal=doc.styles["Normal"]
normal.font.name="Times New Roman"; normal.font.size=Pt(8.4); normal.font.color.rgb=RGBColor(25,35,45)
normal._element.rPr.rFonts.set(qn('w:eastAsia'), 'Times New Roman')
normal.paragraph_format.space_after=Pt(0.5); normal.paragraph_format.line_spacing=0.95

p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER; p.paragraph_format.space_after=Pt(0)
r=p.add_run(name); r.bold=True; r.font.name="Times New Roman"; r.font.size=Pt(15); r.font.color.rgb=RGBColor(20,48,76)
for txt in [contact, linkedin_url]:
    p=doc.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER; p.paragraph_format.space_after=Pt(0)
    rr=p.add_run(txt); rr.font.name="Times New Roman"; rr.font.size=Pt(8)

def heading(txt):
    p=doc.add_paragraph(); p.paragraph_format.space_before=Pt(3); p.paragraph_format.space_after=Pt(1)
    r=p.add_run(txt.upper()); r.bold=True; r.font.name="Times New Roman"; r.font.size=Pt(9); r.font.color.rgb=RGBColor(20,68,105)
    pPr=p._p.get_or_add_pPr()
    borders=OxmlElement("w:pBdr"); bottom=OxmlElement("w:bottom")
    bottom.set(qn("w:val"),"single"); bottom.set(qn("w:sz"),"4"); bottom.set(qn("w:space"),"1"); bottom.set(qn("w:color"),"9CB5C9")
    borders.append(bottom); pPr.append(borders)

def add_hyperlink(paragraph, text, url):
    part=paragraph.part
    r_id=part.relate_to(url, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", is_external=True)
    hyperlink=OxmlElement('w:hyperlink'); hyperlink.set(qn('r:id'), r_id)
    new_run=OxmlElement('w:r'); rPr=OxmlElement('w:rPr')
    color=OxmlElement('w:color'); color.set(qn('w:val'), '0563C1'); rPr.append(color)
    underline=OxmlElement('w:u'); underline.set(qn('w:val'), 'single'); rPr.append(underline)
    fonts=OxmlElement('w:rFonts'); fonts.set(qn('w:ascii'), 'Times New Roman'); fonts.set(qn('w:hAnsi'), 'Times New Roman'); rPr.append(fonts)
    sz=OxmlElement('w:sz'); sz.set(qn('w:val'), '16'); rPr.append(sz)
    new_run.append(rPr); t=OxmlElement('w:t'); t.text=text; new_run.append(t); hyperlink.append(new_run); paragraph._p.append(hyperlink)

heading("Professional Summary")
doc.add_paragraph(summary)
heading("Core Skills")
for k,v in skills:
    p=doc.add_paragraph(); p.paragraph_format.space_after=Pt(0)
    rr=p.add_run(k+": "); rr.bold=True; p.add_run(v)
heading("Professional Experience")
for title,company,dates,bullets in jobs:
    p=doc.add_paragraph(); p.paragraph_format.space_before=Pt(1.2); p.paragraph_format.space_after=Pt(0)
    rr=p.add_run(title+" | "+company+" | "+dates); rr.bold=True
    for b in bullets:
        p=doc.add_paragraph(style="List Bullet")
        p.paragraph_format.left_indent=Inches(0.15); p.paragraph_format.first_line_indent=Inches(-0.10); p.paragraph_format.space_after=Pt(0)
        p.add_run(b)
heading("Education & Research")
doc.add_paragraph(education)
p=doc.add_paragraph(research); p.paragraph_format.space_after=Pt(0)
heading("Certifications & Viewable Links")
for label,url in certs:
    p=doc.add_paragraph(style="List Bullet")
    p.paragraph_format.left_indent=Inches(0.15); p.paragraph_format.first_line_indent=Inches(-0.10); p.paragraph_format.space_after=Pt(0)
    if url:
        add_hyperlink(p,label+" – View certificate",url)
    else:
        p.add_run(label+" – Certificate ID: "+cert_id)
doc.save(docx_path)

# PDF hyperlinks, compact, letter size
styles=getSampleStyleSheet()
styles.add(ParagraphStyle(name="Nm",parent=styles["Normal"],fontName="Times-Bold",fontSize=14.5,leading=15.5,alignment=1,textColor=colors.HexColor("#14304C"),spaceAfter=0))
styles.add(ParagraphStyle(name="Ct",parent=styles["Normal"],fontName="Times-Roman",fontSize=7.7,leading=8.3,alignment=1,spaceAfter=0,textColor=colors.HexColor("#19232D")))
styles.add(ParagraphStyle(name="Hd",parent=styles["Normal"],fontName="Times-Bold",fontSize=8.8,leading=9.5,textColor=colors.HexColor("#144469"),spaceBefore=3,spaceAfter=1))
styles.add(ParagraphStyle(name="Bd",parent=styles["Normal"],fontName="Times-Roman",fontSize=7.55,leading=8.35,spaceAfter=0.6,textColor=colors.HexColor("#19232D")))
styles.add(ParagraphStyle(name="Job",parent=styles["Normal"],fontName="Times-Bold",fontSize=7.8,leading=8.5,spaceBefore=1,spaceAfter=0,textColor=colors.HexColor("#19232D")))
styles.add(ParagraphStyle(name="Bu",parent=styles["Normal"],fontName="Times-Roman",fontSize=7.25,leading=8.0,leftIndent=9,firstLineIndent=-5,spaceAfter=0.3,textColor=colors.HexColor("#19232D")))
story=[Paragraph(name,styles["Nm"]),Paragraph(contact,styles["Ct"]),
       Paragraph(f'<link href="{linkedin_url}" color="#0563C1"><u>{linkedin_url}</u></link>',styles["Ct"]),Spacer(1,2)]
def phead(t):
    story.append(Paragraph(t.upper(),styles["Hd"]))
    story.append(HRFlowable(width="100%",thickness=0.45,color=colors.HexColor("#9CB5C9"),spaceAfter=1))
phead("Professional Summary"); story.append(Paragraph(summary,styles["Bd"]))
phead("Core Skills")
for k,v in skills: story.append(Paragraph(f"<b>{k}:</b> {v}",styles["Bd"]))
phead("Professional Experience")
for title,company,dates,bullets in jobs:
    group=[Paragraph(f"<b>{title} | {company} | {dates}</b>",styles["Job"])]
    for b in bullets: group.append(Paragraph("• "+b,styles["Bu"]))
    story.append(KeepTogether(group))
phead("Education & Research"); story.append(Paragraph(education,styles["Bd"])); story.append(Paragraph(research,styles["Bd"]))
phead("Certifications & Viewable Links")
for label,url in certs:
    if url:
        story.append(Paragraph(f'• <link href="{url}" color="#0563C1"><u>{label} – View certificate</u></link>',styles["Bu"]))
    else:
        story.append(Paragraph(f"• {label} – Certificate ID: {cert_id}",styles["Bu"]))
pdf=SimpleDocTemplate(pdf_path,pagesize=LETTER,rightMargin=.5*inch,leftMargin=.5*inch,topMargin=.32*inch,bottomMargin=.32*inch)
pdf.build(story)

print("Created one-page letter-size resume in Times New Roman with clickable links:")
print(pdf_path, os.path.getsize(pdf_path))
print(docx_path, os.path.getsize(docx_path))
