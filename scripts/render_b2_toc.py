import fitz
import os

pdf_path = "Destination B2. Grammar _ Vocabulary with Answer Key ( PDFDrive ).pdf"
doc = fitz.open(pdf_path)

os.makedirs("scripts/toc_images", exist_ok=True)
for i in range(1, 8):
    page = doc[i]
    pix = page.get_pixmap(dpi=150)
    out_file = f"scripts/toc_images/page_{i+1}.png"
    pix.save(out_file)
    print(f"Saved {out_file} ({pix.width}x{pix.height})")

