#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real page: dark premium background, lunar disc dial with
ticks + gold needle, big numbers, calendar strip. Demo values are the
fixed-date demo (2026-12-18: age 9.05 d, 67.4% lit, First Quarter).
"""
import math
import os

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(__file__), "..")
ASSETS = os.path.join(ROOT, "assets")

BG = (7, 11, 20)
PANEL = (15, 23, 42)
LINE = (51, 65, 85)
MOON = (226, 232, 240)
MUTED = (148, 163, 184)
DIM = (100, 116, 139)
GOLD = (251, 191, 36)
DARK_DISC = (17, 28, 46)


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if os.path.exists(n):
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def moon(img, cx, cy, r, illum, waxing=True):
    """Draw the lit part: outer semicircle + terminator semi-ellipse."""
    from PIL import ImageChops
    d = ImageDraw.Draw(img)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=DARK_DISC, outline=(71, 85, 105), width=2)
    half = Image.new("L", img.size, 0)
    ImageDraw.Draw(half).pieslice(
        [cx - r, cy - r, cx + r, cy + r], -90 if waxing else 90, 90 if waxing else 270, fill=255)
    k = math.cos(math.pi * illum)  # 1 at new, -1 at full
    rx = max(1.0, abs(k) * r)
    ellipse = Image.new("L", img.size, 0)
    ImageDraw.Draw(ellipse).ellipse([cx - rx, cy - r, cx + rx, cy + r], fill=255)
    if illum < 0.5:  # crescent: terminator eats into the lit half
        mask = ImageChops.subtract(half, ImageChops.multiply(ellipse, half))
    else:  # gibbous: terminator adds into the dark half
        dark = ImageChops.invert(half)
        mask = ImageChops.add(half, ImageChops.multiply(ellipse, dark))
    disc = Image.new("L", img.size, 0)
    ImageDraw.Draw(disc).ellipse([cx - r, cy - r, cx + r, cy + r], fill=255)
    mask = ImageChops.multiply(mask, disc)
    img.paste(Image.new("RGB", img.size, MOON), (0, 0), mask)
    craters = Image.new("RGB", img.size, (203, 213, 225))
    cd = ImageDraw.Draw(craters)
    base = Image.new("RGB", img.size, MOON)
    for dx, dy, cr in [(-0.32, -0.26, 0.13), (0.24, 0.38, 0.09), (0.46, -0.44, 0.07)]:
        px, py, pr = cx + dx * r, cy + dy * r, cr * r
        cd.ellipse([px - pr, py - pr, px + pr, py + pr], fill=(203, 213, 225))
    img.paste(Image.composite(craters, base, mask), (0, 0), mask)
    d = ImageDraw.Draw(img)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(71, 85, 105), width=2)


def dial(img, cx, cy, r, illum, cycle_pct, waxing=True):
    d = ImageDraw.Draw(img)
    for i in range(60):
        a = i / 60 * 2 * math.pi
        big = i % 5 == 0
        r1 = r + (20 if big else 28)
        r2 = r + 38
        d.line([cx + r1 * math.sin(a), cy - r1 * math.cos(a),
                cx + r2 * math.sin(a), cy - r2 * math.cos(a)],
               fill=MOON if big else (71, 85, 105), width=3 if big else 2)
    moon(img, cx, cy, r, illum, waxing)
    d = ImageDraw.Draw(img)
    na = cycle_pct / 100 * 2 * math.pi
    d.line([cx + (r + 4) * math.sin(na), cy - (r + 4) * math.cos(na),
            cx + (r + 34) * math.sin(na), cy - (r + 34) * math.cos(na)],
           fill=GOLD, width=5)


def card(d, box):
    d.rounded_rectangle(box, radius=20, fill=PANEL, outline=LINE, width=2)


def make_print():
    W, H = 1240, 780
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    for x, y, r in [(1120, 60, 300), (80, 700, 260)]:
        d.ellipse([x - r, y - r, x + r, y + r], fill=(15, 23, 42))
    d.text((48, 36), "ARA 1401 · Moon Phase Planner", font=font(40, True), fill=MOON)
    d.text((48, 90), "Lunar disc dial · phase, illumination, calendar, viewing windows",
           font=font(20), fill=MUTED)
    for i, lang in enumerate(["EN", "PT", "ES"]):
        x = 1000 + i * 66
        d.rounded_rectangle([x, 40, x + 56, 82], radius=21,
                            fill=MOON if i == 0 else PANEL, outline=LINE, width=2)
        d.text((x + 14, 50), lang, font=font(19, True), fill=(15, 23, 42) if i == 0 else MUTED)
    card(d, [48, 140, 560, 620])
    dial(img, 304, 356, 150, 0.674, 30.7)
    d = ImageDraw.Draw(img)
    d.text((304, 548), "First Quarter", font=font(34, True), fill=MOON, anchor="ma")
    d.text((304, 590), "2026-12-18 · Waxing", font=font(18), fill=MUTED, anchor="ma")
    stats = [("67.4%", "Illumination"), ("9.05", "Moon age (days)"),
             ("2026-12-24", "Next full moon · in 5.7 days"),
             ("2027-01-07", "Next new moon · in 20.5 days")]
    for i, (v, k) in enumerate(stats):
        x = 592 + (i % 2) * 304
        y = 140 + (i // 2) * 148
        card(d, [x, y, x + 288, y + 132])
        d.text((x + 22, y + 20), v, font=font(36, True), fill=MOON)
        d.text((x + 22, y + 78), k, font=font(17), fill=MUTED)
    card(d, [592, 448, 1192, 620])
    d.text((614, 468), "BEST VIEWING WINDOW", font=font(16, True), fill=MUTED)
    d.text((614, 500), "Afternoon into the evening,", font=font(27, True), fill=MOON)
    d.text((614, 538), "sets around midnight", font=font(27, True), fill=MOON)
    d.text((614, 582), "15:00–00:00 · rough local time", font=font(18), fill=MUTED)
    # calendar strip: illumination by day of December 2026
    illum = [56, 45, 35, 25, 17, 10, 4, 1, 0, 1, 5, 10, 18, 26, 36, 47,
             57, 67, 77, 85, 92, 97, 99, 100, 98, 94, 88, 81, 72, 62, 51]
    for i, p in enumerate(illum):
        x = 58 + i * 38
        sel = i == 17
        if sel:
            d.rounded_rectangle([x - 4, 646, x + 34, 748], radius=12, outline=MOON, width=3)
        moon(img, x + 15, 684, 14, p / 100, waxing=8 <= i <= 23)
        d = ImageDraw.Draw(img)
        d.text((x + 15, 706), str(i + 1), font=font(14, True), fill=MOON, anchor="ma")
        d.text((x + 15, 726), f"{p}%", font=font(12), fill=DIM, anchor="ma")
    img.save(os.path.join(ASSETS, "print.png"))


def make_gif():
    frames = []
    phases = ["New Moon", "Waxing Crescent", "First Quarter", "Waxing Gibbous",
              "Full Moon", "Waning Gibbous", "Last Quarter", "Waning Crescent"]
    for i in range(24):
        frac = i / 24
        illum = (1 - math.cos(2 * math.pi * frac)) / 2
        img = Image.new("RGB", (720, 520), BG)
        d = ImageDraw.Draw(img)
        d.text((36, 28), "ARA 1401 · Moon Phase Planner", font=font(28, True), fill=MOON)
        dial(img, 220, 290, 128, illum, frac * 100, waxing=frac < 0.5)
        d = ImageDraw.Draw(img)
        name = phases[int(frac * 8 + 0.5) % 8]
        d.text((420, 180), name, font=font(32, True), fill=MOON)
        d.text((420, 240), f"{illum * 100:.1f}%", font=font(56, True), fill=MOON)
        d.text((420, 312), "illumination", font=font(19), fill=MUTED)
        d.text((420, 356), f"age {frac * 29.53:.1f} days", font=font(19), fill=MUTED)
        d.text((36, 478), "local only · 127.0.0.1:14010 · EN / PT / ES",
               font=font(17), fill=DIM)
        frames.append(img)
    frames[0].save(os.path.join(ASSETS, "demo.gif"), save_all=True,
                   append_images=frames[1:], duration=220, loop=0)


if __name__ == "__main__":
    os.makedirs(ASSETS, exist_ok=True)
    make_print()
    make_gif()
    print("wrote assets/print.png and assets/demo.gif")
