import fitz
for name in ["38. Destination B1.pdf", "Destination B2. Grammar _ Vocabulary with Answer Key ( PDFDrive ).pdf", "38. Destination C1-C2.pdf"]:
    doc = fitz.open(name)
    print(name, "pages:", len(doc), "p1 text len:", len(doc[0].get_text()), "p4 text len:", len(doc[3].get_text()))

