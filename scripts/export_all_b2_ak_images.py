import fitz
import os

pdf_path = "Destination B2. Grammar _ Vocabulary with Answer Key ( PDFDrive ).pdf"
doc = fitz.open(pdf_path)

os.makedirs("scripts/ak_images", exist_ok=True)
# Answer key is pages 231 to 256 (0-indexed 230 to 255)
for pno in range(230, min(257, len(doc))):
    pix = doc[pno].get_pixmap(dpi=120)
    out_file = f"scripts/ak_images/ak_page_{pno+1}.png"
    pix.save(out_file)
    print(f"Saved {out_file} (PDF page {pno+1})")

