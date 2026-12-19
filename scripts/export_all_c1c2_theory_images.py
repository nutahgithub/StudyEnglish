import os, sys, fitz
sys.stdout.reconfigure(encoding='utf-8')

os.makedirs('frontend/public/unit_assets_c1c2', exist_ok=True)
pdf_path = r'D:\Project\StudyEnglish\38. Destination C1-C2.pdf'
doc = fitz.open(pdf_path)

unit_pages = [
    (1, 7), (2, 13), (3, 23), (4, 29), (5, 39), (6, 45), (7, 55), (8, 61),
    (9, 71), (10, 77), (11, 87), (12, 93), (13, 107), (14, 113), (15, 123),
    (16, 129), (17, 139), (18, 145), (19, 155), (20, 161), (21, 171), (22, 177),
    (23, 187), (24, 193), (25, 203), (26, 209)
]

mat = fitz.Matrix(140 / 72, 140 / 72)
for uid, page_num in unit_pages:
    page = doc[page_num - 1]
    pix = page.get_pixmap(matrix=mat)
    out_path = f'frontend/public/unit_assets_c1c2/unit_{uid}_theory.png'
    pix.save(out_path)
    print(f'Exported Unit {uid} theory from PDF page {page_num} -> {out_path} ({pix.width}x{pix.height})')
print('All 26 theory images exported successfully!')

