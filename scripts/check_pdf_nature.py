import fitz
import sys
sys.stdout.reconfigure(encoding='utf-8')

pdf_path = "Destination B2. Grammar _ Vocabulary with Answer Key ( PDFDrive ).pdf"
doc = fitz.open(pdf_path)

print(f"Total pages: {len(doc)}")
for i in range(min(5, len(doc))):
    page = doc[i]
    text = page.get_text()
    images = page.get_images()
    print(f"Page {i+1}: text length = {len(text)}, images count = {len(images)}")
    if len(text) > 0:
        print(f"Text snippet: {repr(text[:100])}")

