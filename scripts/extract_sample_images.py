import sys
import os
import pymupdf

sys.stdout.reconfigure(encoding='utf-8')
doc = pymupdf.open(r'D:\Project\StudyEnglish\38. Destination B1.pdf')

os.makedirs('frontend/public/unit_assets', exist_ok=True)

# Let's extract images from page 3 and save them
for p in [3, 4, 6, 7]:
    imgs = doc[p].get_images()
    for idx, img in enumerate(imgs):
        xref = img[0]
        base_img = doc.extract_image(xref)
        w, h, ext = base_img["width"], base_img["height"], base_img["ext"]
        # ignore full page background or tiny icons
        if 200 < w < 1000 and 100 < h < 1000:
            out_file = f"frontend/public/unit_assets/p{p}_img{idx}_{xref}.{ext}"
            with open(out_file, "wb") as f:
                f.write(base_img["image"])
            print(f"Saved: {out_file} ({w}x{h})")

