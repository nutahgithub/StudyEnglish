import fitz
import os
import sys

sys.stdout.reconfigure(encoding='utf-8')

pdf_path = "Destination B2. Grammar _ Vocabulary with Answer Key ( PDFDrive ).pdf"
doc = fitz.open(pdf_path)

out_dir = "frontend/public/unit_assets_b2"
os.makedirs(out_dir, exist_ok=True)

unit_pages = [
    (1, 6), (2, 12), (3, 18), (4, 24), (5, 30), (6, 36), (7, 42),
    (8, 48), (9, 54), (10, 60), (11, 66), (12, 72), (13, 78), (14, 84),
    (15, 94), (16, 100), (17, 106), (18, 112), (19, 118), (20, 124), (21, 130),
    (22, 136), (23, 142), (24, 148), (25, 154), (26, 160), (27, 166), (28, 172)
]

for uid, book_pno in unit_pages:
    pdf_pno = book_pno + 2 - 1 # 0-indexed in PyMuPDF
    page = doc[pdf_pno]
    pix = page.get_pixmap(dpi=140)
    out_file = os.path.join(out_dir, f"unit_{uid}_theory.png")
    pix.save(out_file)
    print(f"Rendered Unit {uid:2d} (Book page {book_pno:3d}) ➔ {out_file} ({pix.width}x{pix.height})")

print(f"\nAll 28 Destination B2 theory diagram images successfully rendered into {out_dir}/!")

