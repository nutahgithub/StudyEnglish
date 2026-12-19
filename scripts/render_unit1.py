import fitz

pdf_path = "Destination B2. Grammar _ Vocabulary with Answer Key ( PDFDrive ).pdf"
doc = fitz.open(pdf_path)

pix = doc[7].get_pixmap(dpi=150) # PDF page 8 (0-indexed 7)
pix.save("scripts/toc_images/unit1_page8.png")
print("Saved unit1_page8.png")

