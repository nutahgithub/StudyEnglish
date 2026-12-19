import sys
import pymupdf

sys.stdout.reconfigure(encoding='utf-8')
doc = pymupdf.open(r'D:\Project\StudyEnglish\38. Destination B1.pdf')

for p in range(3, 12):
    imgs = doc[p].get_images()
    print(f"Page {p}: {len(imgs)} images")
    for img in imgs[:5]:
        xref = img[0]
        base_img = doc.extract_image(xref)
        w = base_img["width"]
        h = base_img["height"]
        ext = base_img["ext"]
        print(f"   xref {xref}: {w}x{h} ({ext})")

