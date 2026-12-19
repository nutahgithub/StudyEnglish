import fitz
import sys
sys.stdout.reconfigure(encoding='utf-8')

pdf_path = "Destination B2. Grammar _ Vocabulary with Answer Key ( PDFDrive ).pdf"
doc = fitz.open(pdf_path)

unit_pages = [
    (1, "Grammar", 6),
    (2, "Vocabulary", 12),
    (3, "Grammar", 18),
    (4, "Vocabulary", 24),
    (5, "Grammar", 30),
    (6, "Vocabulary", 36),
    (7, "Grammar", 42),
    (8, "Vocabulary", 48),
    (9, "Grammar", 54),
    (10, "Vocabulary", 60),
    (11, "Grammar", 66),
    (12, "Vocabulary", 72),
    (13, "Grammar", 78),
    (14, "Vocabulary", 84),
    (15, "Grammar", 94),
    (16, "Vocabulary", 100),
    (17, "Grammar", 106),
    (18, "Vocabulary", 112),
    (19, "Grammar", 118),
    (20, "Vocabulary", 124),
    (21, "Grammar", 130),
    (22, "Vocabulary", 136),
    (23, "Grammar", 142),
    (24, "Vocabulary", 148),
    (25, "Grammar", 154),
    (26, "Vocabulary", 160),
    (27, "Grammar", 166),
    (28, "Vocabulary", 172),
]

print(f"Total units: {len(unit_pages)}")
for u, utype, p in unit_pages:
    pdf_pno = p + 2 # 1-indexed
    print(f"Unit {u:2d} ({utype:10s}): Book page {p:3d} ➔ PDF page {pdf_pno:3d}")
