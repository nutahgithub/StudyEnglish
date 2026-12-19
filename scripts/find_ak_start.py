import fitz

pdf_path = "Destination B2. Grammar _ Vocabulary with Answer Key ( PDFDrive ).pdf"
doc = fitz.open(pdf_path)

for pno in range(227, 235):
    pix = doc[pno].get_pixmap(dpi=100)
    out = f"scripts/end_images/p_{pno+1}.png"
    pix.save(out)
    print(f"Saved {out} (PDF page {pno+1})")

