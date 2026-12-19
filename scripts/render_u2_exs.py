import fitz

pdf_path = "Destination B2. Grammar _ Vocabulary with Answer Key ( PDFDrive ).pdf"
doc = fitz.open(pdf_path)

for pno in [13, 14, 15]: # PDF pages 14, 15, 16 (Book pages 12, 13, 14)
    pix = doc[pno].get_pixmap(dpi=120)
    pix.save(f"scripts/toc_images/u2_ex_p{pno+1}.png")
    print(f"Saved u2_ex_p{pno+1}.png")

