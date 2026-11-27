import math, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1080, 1920, 30
OUT = sys.argv[1]
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
f_big = ImageFont.truetype(FONT, 78)
f_mid = ImageFont.truetype(FONT, 58)
f_small = ImageFont.truetype(FONT, 40)

# Szenen: (Dauer s, Untertitel, Szene-Typ, Stimmung)
SCENES = [
    (3.5, "Warum rettet dir DIESES Teil das Leben?", "fi_intro", "wow"),
    (4.5, "Das ist ein FI-Schalter.\nEr steckt in deinem Sicherungskasten.", "fi_box", "happy"),
    (5.0, "Er vergleicht ständig:\nStrom, der REIN fließt ...", "flow_ok", "happy"),
    (4.0, "... mit Strom, der wieder RAUS fließt.", "flow_ok", "happy"),
    (5.0, "Fasst du ein kaputtes Kabel an,\nfließt Strom durch DICH ab.", "flow_leak", "scared"),
    (4.5, "Fehlen nur 30 mA -\nschaltet er in 0,03 Sekunden ab!", "trip", "wow"),
    (4.5, "Tipp: Drück 2x im Jahr\nauf die Prüftaste \"T\".", "test", "happy"),
    (4.0, "Folge für mehr Elektro-Wissen!", "outro", "happy"),
]

BG1, BG2 = (20, 30, 70), (60, 20, 90)
YEL, BLK, WHT = (255, 214, 40), (25, 25, 30), (255, 255, 255)


def bg(d, t):
    for y in range(0, H, 8):
        k = y / H
        c = tuple(int(BG1[i] * (1 - k) + BG2[i] * k) for i in range(3))
        d.rectangle([0, y, W, y + 8], fill=c)
    for i in range(14):  # Funken im Hintergrund
        x = (i * 173 + t * 40) % W
        y = (i * 311 + t * 25 * (1 + i % 3)) % H
        d.ellipse([x, y, x + 8, y + 8], fill=(255, 230, 120))


def volti(d, cx, cy, t, mood, s=1.0):
    """Maskottchen 'Volti' - eine Glühbirne mit Gesicht."""
    bob = math.sin(t * 4) * 12
    cy += bob
    r = 150 * s
    glow = 30 + int(15 * math.sin(t * 6))
    d.ellipse([cx - r - glow, cy - r - glow, cx + r + glow, cy + r + glow], fill=(90, 80, 40))
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=YEL, outline=BLK, width=8)
    # Sockel
    d.rectangle([cx - 60 * s, cy + r - 20 * s, cx + 60 * s, cy + r + 70 * s], fill=(160, 160, 170), outline=BLK, width=6)
    for k in range(3):
        yy = cy + r + k * 22 * s
        d.line([cx - 60 * s, yy, cx + 60 * s, yy], fill=BLK, width=5)
    # Arme
    wave = math.sin(t * 8) * 40 if mood in ("happy", "wow") else 0
    d.line([cx - r + 10, cy + 20, cx - r - 70, cy - 40 + wave], fill=BLK, width=12)
    d.line([cx + r - 10, cy + 20, cx + r + 70, cy - 40 - wave], fill=BLK, width=12)
    # Augen (blinzeln)
    blink = (t % 3) < 0.12
    for ex in (-50, 50):
        if blink:
            d.line([cx + ex * s - 20, cy - 30 * s, cx + ex * s + 20, cy - 30 * s], fill=BLK, width=8)
        else:
            er = 30 if mood == "scared" else 24
            d.ellipse([cx + ex * s - er, cy - 30 * s - er, cx + ex * s + er, cy - 30 * s + er], fill=WHT, outline=BLK, width=5)
            d.ellipse([cx + ex * s - 10, cy - 30 * s - 10, cx + ex * s + 10, cy - 30 * s + 10], fill=BLK)
    # Mund
    if mood == "happy":
        d.arc([cx - 60, cy + 10, cx + 60, cy + 80], 10, 170, fill=BLK, width=9)
    elif mood == "wow":
        d.ellipse([cx - 28, cy + 25, cx + 28, cy + 85], fill=(120, 20, 20), outline=BLK, width=6)
    else:
        for k in range(5):
            x0 = cx - 60 + k * 24
            d.line([x0, cy + 60 + (k % 2) * 14, x0 + 24, cy + 60 + ((k + 1) % 2) * 14], fill=BLK, width=7)


def fi_switch(d, x, y, on=True, pressed=False, s=1.0):
    w, h = 260 * s, 380 * s
    d.rounded_rectangle([x, y, x + w, y + h], 24, fill=(235, 235, 240), outline=BLK, width=8)
    d.text((x + w / 2, y + 50 * s), "FI", font=f_big, fill=BLK, anchor="mm")
    d.text((x + w / 2, y + 110 * s), "30 mA", font=f_small, fill=(80, 80, 90), anchor="mm")
    lever_y = y + 170 * s if on else y + 250 * s
    d.rounded_rectangle([x + w / 2 - 50, lever_y, x + w / 2 + 50, lever_y + 70], 12,
                        fill=(40, 160, 70) if on else (200, 40, 40), outline=BLK, width=6)
    tc = (90, 90, 255) if pressed else (40, 60, 200)
    tr = 30 if not pressed else 24
    d.ellipse([x + w - 70 - tr, y + h - 60 - tr, x + w - 70 + tr, y + h - 60 + tr], fill=tc, outline=BLK, width=5)
    d.text((x + w - 70, y + h - 60), "T", font=f_small, fill=WHT, anchor="mm")


def arrows(d, y, t, color, n, direction=1, x0=120, x1=960):
    for i in range(n):
        p = ((t * 0.6 + i / n) % 1)
        x = x0 + (x1 - x0) * (p if direction > 0 else 1 - p)
        d.polygon([(x, y - 22), (x + 44 * direction, y), (x, y + 22)], fill=color)


def subtitle(d, text, lt):
    pop = min(1, lt * 5)
    lines = text.split("\n")
    y = 1430
    for ln in lines:
        bbox = d.textbbox((0, 0), ln, font=f_mid)
        tw = bbox[2] - bbox[0]
        pad = 26
        d.rounded_rectangle([W / 2 - tw / 2 - pad, y - 45, W / 2 + tw / 2 + pad, y + 45], 18, fill=(0, 0, 0))
        col = YEL if pop >= 1 else WHT
        d.text((W / 2, y), ln, font=f_mid, fill=col, anchor="mm", stroke_width=3, stroke_fill=BLK)
        y += 105


def frame(t):
    acc = 0
    for dur, txt, kind, mood in SCENES:
        if t < acc + dur:
            lt = t - acc
            break
        acc += dur
    img = Image.new("RGB", (W, H))
    d = ImageDraw.Draw(img)
    bg(d, t)
    d.text((W / 2, 140), "⚡ ELEKTRO IN 30 SEK ⚡", font=f_mid, fill=YEL, anchor="mm")

    if kind == "fi_intro":
        sc = 0.6 + min(1, lt * 2) * 0.6
        fi_switch(d, W / 2 - 130 * sc, 330, True, False, sc)
        volti(d, 230, 1150, t, mood, 0.7)
    elif kind == "fi_box":
        d.rounded_rectangle([140, 300, 940, 900], 30, fill=(210, 210, 215), outline=BLK, width=10)
        for i in range(4):
            d.rounded_rectangle([190 + i * 95, 420, 265 + i * 95, 640], 10, fill=WHT, outline=BLK, width=5)
        fi_switch(d, 600, 360, True, False, 0.8)
        d.ellipse([560 - 10, 330, 860 + 10, 700], outline=(255, 60, 60), width=10)
        volti(d, W / 2, 1150, t, mood, 0.7)
    elif kind in ("flow_ok", "flow_leak"):
        d.rectangle([100, 400, 980, 430], fill=(200, 90, 40))
        d.rectangle([100, 700, 980, 730], fill=(60, 120, 220))
        d.text((110, 350), "REIN", font=f_small, fill=WHT)
        d.text((110, 760), "RAUS", font=f_small, fill=WHT)
        arrows(d, 415, t, YEL, 5, 1)
        if kind == "flow_ok":
            arrows(d, 715, t, YEL, 5, -1)
            d.text((W / 2, 580), "100 % = 100 %  ✔", font=f_mid, fill=(80, 255, 120), anchor="mm")
            volti(d, W / 2, 1100, t, mood, 0.6)
        else:
            arrows(d, 715, t, YEL, 3, -1)
            for k in range(6):  # Leckstrom nach unten durch Volti
                yy = 450 + ((lt * 300 + k * 90) % 600)
                d.text((700, yy), "⚡", font=f_mid, fill=(255, 80, 80), anchor="mm")
            d.text((330, 580), "100 % ≠ 97 %  ✖", font=f_mid, fill=(255, 90, 90), anchor="mm")
            sh = math.sin(t * 50) * 10
            volti(d, 700 + sh, 1100, t, "scared", 0.6)
    elif kind == "trip":
        flip = lt > 1.0
        fi_switch(d, W / 2 - 160, 330, not flip, False, 1.25)
        if flip:
            d.text((W / 2, 900), "KLACK!", font=ImageFont.truetype(FONT, 140), fill=(255, 70, 70), anchor="mm",
                   stroke_width=6, stroke_fill=BLK)
        volti(d, 220, 1150, t, "wow" if flip else "scared", 0.6)
    elif kind == "test":
        pressed = (lt % 1.2) < 0.4
        fi_switch(d, W / 2 - 160, 330, not (lt > 2.4), pressed, 1.25)
        d.text((W / 2, 900), "2x pro Jahr", font=f_big, fill=YEL, anchor="mm", stroke_width=4, stroke_fill=BLK)
        volti(d, 860, 1150, t, mood, 0.6)
    elif kind == "outro":
        volti(d, W / 2, 700, t, mood, 1.2)
        d.text((W / 2, 1100), "@DeinKanal", font=f_big, fill=WHT, anchor="mm", stroke_width=4, stroke_fill=BLK)

    subtitle(d, txt, lt)
    return img


total = sum(s[0] for s in SCENES)
n = int(total * FPS)
p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
                      "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-pix_fmt", "yuv420p",
                      "-crf", "21", "-preset", "fast", OUT], stdin=subprocess.PIPE)
for i in range(n):
    p.stdin.write(frame(i / FPS).tobytes())
p.stdin.close(); p.wait()
print("ok", total, "s")
