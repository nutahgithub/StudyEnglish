import fitz
import sys
sys.stdout.reconfigure(encoding='utf-8')

pdf_path = "Destination B2. Grammar _ Vocabulary with Answer Key ( PDFDrive ).pdf"
doc = fitz.open(pdf_path)
print(f"Total pages in B2 PDF: {len(doc)}")

# Look at pages 2 to 8 for Table of Contents
for pno in range(1, min(10, len(doc))):
    text = doc[pno].get_text()
    if "Unit 1" in text or "Contents" in text:
        print(f"\n--- Page {pno + 1} (0-indexed: {pno}) ---")
        lines = [line.strip() for line in text.split("\n") if line.strip()]
        for line in lines[:30]:
            print(line)

# Search for Answer Key in the last 40 pages
print("\n--- Searching for Answer Key ---")
for pno in range(len(doc) - 40, len(doc)):
    text = doc[pno].get_text()
    if "Key" in text and "Unit 1" in text:
        print(f"Answer Key found on page {pno + 1} (0-indexed: {pno})")
        lines = [line.strip() for line in text.split("\n") if line.strip()]
        for line in lines[:25]:
            print("  ", line)
        break

