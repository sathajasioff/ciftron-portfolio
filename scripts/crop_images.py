"""Crop website images out of the Canva PNG export.

Usage:  python3 scripts/crop_images.py <folder-with-0001.png...0028.png> images/

Page numbers and boxes come from the "Ciftron — Design & Development
Partnership Portfolio" Canva design (28 pages). Boxes are in Canva page
coordinates (x, y, w, h); they are scaled to the exported PNG size.
"""
import sys
from pathlib import Path
from PIL import Image

# (output name, page number, page width, (x, y, w, h))
CROPS = [
    # Hero / PlexAi
    ("plexai-hero", 1, 1280, (740, 140, 540, 567)),
    ("plexai-overview", 5, 1280, (476, 210, 738, 389)),
    ("plexai-search-bar", 6, 1280, (65, 194, 1150, 162)),
    ("plexai-search-results", 6, 1280, (65, 372, 668, 291)),
    ("plexai-metrics", 7, 1280, (65, 202, 1150, 96)),
    ("plexai-cashflow", 7, 1280, (851, 355, 220, 289)),
    ("plexai-ai-verdict", 8, 1280, (65, 200, 768, 354)),
    # Serujan.com
    ("serujan-site", 10, 1280, (575, 201, 640, 440)),
    # Logos
    ("logo-elev8", 3, 1920, (108, 299, 510, 207)),
    ("logo-forward-media", 3, 1920, (750, 326, 509, 154)),
    ("logo-xperto", 3, 1920, (1346, 275, 499, 300)),
    ("logo-lion", 3, 1920, (56, 549, 283, 283)),
    ("logo-defi", 3, 1920, (384, 613, 627, 156)),
    ("logo-architectes", 3, 1920, (1004, 602, 603, 145)),
    ("logo-batisseur", 3, 1920, (1629, 571, 143, 229)),
    # Forward Media Marketing funnel
    ("fmm-funnel-1", 4, 1920, (101, 390, 289, 459)),
    ("fmm-funnel-2", 4, 1920, (440, 397, 349, 453)),
    # Landing pages
    ("lp-01", 12, 1920, (275, 215, 659, 757)),
    ("lp-02", 12, 1920, (1037, 215, 659, 757)),
    ("lp-03", 13, 1920, (73, 230, 566, 813)),
    ("lp-04", 13, 1920, (712, 230, 573, 813)),
    ("lp-05", 13, 1920, (1357, 233, 451, 822)),
    ("lp-06", 14, 1920, (147, 218, 375, 773)),
    ("lp-07", 14, 1920, (629, 218, 437, 773)),
    ("lp-08", 14, 1920, (1148, 218, 517, 773)),
    ("lp-09", 15, 1920, (108, 213, 510, 787)),
    ("lp-10", 15, 1920, (688, 213, 509, 787)),
    ("lp-11", 15, 1920, (1243, 213, 509, 787)),
]
# Ad creatives (pages 19, 20) and AI creative (pages 21, 22)
_ad19 = [(175, 217, 391, 391), (636, 217, 391, 391), (1072, 217, 313, 391), (1437, 217, 307, 384),
         (224, 655, 294, 368), (636, 655, 379, 379), (1072, 655, 303, 379), (1441, 655, 303, 379)]
_ad20 = [(x, y, 318, 398) for y in (198, 627) for x in (147, 572, 997, 1422)]
_ai21 = [(98, 262, 272, 359), (413, 262, 287, 359), (743, 262, 272, 359), (1058, 262, 287, 359),
         (1381, 262, 272, 359), (96, 647, 275, 343), (413, 647, 275, 343), (743, 647, 275, 343),
         (1060, 647, 285, 356), (1381, 647, 275, 343)]
_ai22 = [(x, y, 348, 348) for y in (238, 624) for x in (190, 587, 984, 1382)]
for n, box in enumerate(_ad19 + _ad20, 1):
    CROPS.append((f"ad-{n:02d}", 19 if n <= 8 else 20, 1920, box))
for n, box in enumerate(_ai21 + _ai22, 1):
    CROPS.append((f"ai-{n:02d}", 21 if n <= 10 else 22, 1920, box))


def main(src: str, dst: str) -> None:
    src_dir, out_dir = Path(src), Path(dst)
    out_dir.mkdir(parents=True, exist_ok=True)
    pages = {}
    for name, page, page_w, (x, y, w, h) in CROPS:
        if page not in pages:
            pages[page] = Image.open(src_dir / f"{page:04d}.png").convert("RGB")
        img = pages[page]
        s = img.width / page_w
        box = (max(0, round(x * s)), max(0, round(y * s)),
               min(img.width, round((x + w) * s)), min(img.height, round((y + h) * s)))
        crop = img.crop(box)
        if crop.width > 1600:
            crop = crop.resize((1600, round(crop.height * 1600 / crop.width)), Image.LANCZOS)
        crop.save(out_dir / f"{name}.webp", "WEBP", quality=86, method=6)
        print("saved", name, crop.size)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
