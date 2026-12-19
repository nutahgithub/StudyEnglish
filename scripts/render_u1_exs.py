import fitz

pdf_path = "Destination B2. Grammar _ Vocabulary with Answer Key ( PDFDrive ).pdf"
doc = fitz.open(pdf_path)

for pno in [8, 9, 10, 11]: # PDF pages 9, 10, 11, 12 (book pages 7, 8, 9, 10)
    pix = doc[pno].get_pixmap(dpi=120)
    pix.save(f"scripts/toc_images/u1_ex_p{pno+1}.png")
    print(f"Saved u1_ex_p{pno+1}.png")

