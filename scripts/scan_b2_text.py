import fitz
import sys
sys.stdout.reconfigure(encoding='utf-8')

pdf_path = "Destination B2. Grammar _ Vocabulary with Answer Key ( PDFDrive ).pdf"
doc = fitz.open(pdf_path)

for pno in range(len(doc)):
    text = doc[pno].get_text()
    if len(text.strip()) > 50:
        # Search for contents or unit
        if "content" in text.lower() or "unit 1" in text.lower():
            print(f"Page {pno + 1} has match (len: {len(text)}):")
            print(text[:300].replace('\n', ' -- '))
            if pno > 10 and "key" in text.lower():
                print("Possible Answer Key match!")

