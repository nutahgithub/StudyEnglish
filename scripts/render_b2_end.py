import fitz
import os

pdf_path = "Destination B2. Grammar _ Vocabulary with Answer Key ( PDFDrive ).pdf"
doc = fitz.open(pdf_path)

os.makedirs("scripts/end_images", exist_ok=True)
# check pages around 235 to 258
for pno in [220, 225, 230, 235, 240, 245, 250, 255]:
    if pno < len(doc):
        pix = doc[pno].get_pixmap(dpi=100)
        out = f"scripts/end_images/p_{pno+1}.png"
        pix.save(out)
        print(f"Saved {out}")

