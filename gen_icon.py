"""Erzeugt ein 512x512 App-Icon: Buch (Start) mit Fäden zu drei Kacheln."""
import os
from PIL import Image, ImageDraw

S = 512
img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
d = ImageDraw.Draw(img)

# Hintergrund: abgerundetes dunkles Quadrat mit goldenem Rand
d.rounded_rectangle([6, 6, S - 6, S - 6], radius=96, fill=(20, 23, 33, 255),
                    outline=(199, 154, 53, 255), width=6)
# dezentes Punktraster wie auf der Canvas
for gy in range(48, S - 20, 48):
    for gx in range(48, S - 20, 48):
        d.ellipse([gx - 3, gy - 3, gx + 3, gy + 3], fill=(120, 135, 165, 90))

def rr(box, rad, fill, outline=None, width=1):
    d.rounded_rectangle(box, radius=rad, fill=fill, outline=outline, width=width)

# Fäden vom Buch zu den Kacheln (Bezier-artig über Liniensegmente)
def thread(x1, y1, x2, y2, color):
    mx = (x1 + x2) / 2
    pts = []
    for i in range(21):
        t = i / 20
        # kubische Bezierkurve mit horizontaler Führung
        p0x, p0y = x1, y1
        p1x, p1y = mx, y1
        p2x, p2y = mx, y2
        p3x, p3y = x2, y2
        bx = (1 - t) ** 3 * p0x + 3 * (1 - t) ** 2 * t * p1x + 3 * (1 - t) * t ** 2 * p2x + t ** 3 * p3x
        by = (1 - t) ** 3 * p0y + 3 * (1 - t) ** 2 * t * p1y + 3 * (1 - t) * t ** 2 * p2y + t ** 3 * p3y
        pts.append((bx, by))
    d.line(pts, fill=color, width=7, joint="curve")

# Buch-Kachel (Start, gold)
book = (52, 204, 196, 308)
rr(book, 20, (43, 34, 16, 255), outline=(245, 197, 66, 255), width=6)
# Buchsymbol: zwei Seiten + Rücken
d.polygon([(124, 232), (124, 284), (92, 274), (92, 224)], fill=(245, 197, 66, 255))
d.polygon([(124, 232), (124, 284), (156, 274), (156, 224)], fill=(209, 164, 63, 255))
d.rectangle([120, 228, 128, 286], fill=(120, 92, 26, 255))

tiles = [
    ((300, 84, 462, 184), (70, 92, 148, 255), (122, 162, 255, 255)),
    ((300, 206, 462, 306), (148, 102, 52, 255), (255, 184, 77, 255)),
    ((300, 328, 462, 428), (92, 66, 148, 255), (183, 140, 255, 255)),
]
for box, fill, edge in tiles:
    thread(book[2], (book[1] + book[3]) // 2, box[0], (box[1] + box[3]) // 2, (140, 165, 205, 220))
for box, fill, edge in tiles:
    rr(box, 18, fill, outline=edge, width=5)
    # Textzeilen-Andеutung
    for i, ly in enumerate((box[1] + 26, box[1] + 48, box[1] + 70)):
        w = 118 - i * 26
        d.rounded_rectangle([box[0] + 18, ly, box[0] + 18 + w, ly + 11], radius=5,
                            fill=(255, 255, 255, 165))

out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "build", "icon.png")
os.makedirs(os.path.dirname(out), exist_ok=True)
img.save(out)
print("OK", out)
