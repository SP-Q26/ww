#!/usr/bin/env python3
"""WW Journal hub OG card (1200×630) — site tokens, 2px btn-primary geometry, embedded brand fonts."""
from __future__ import annotations

import json
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
IMAGES = PUBLIC / "images"
FONT_DIR = Path(__file__).resolve().parent / "fonts" / "og"
MANIFEST = ROOT / "config" / "og-share-creative.json"

OG_HUB_VERSION = 1
HUB_CTA_LABEL = "Tour the grounds"

# docs/brand/WHISPERING_WOODS_CROSS_FACE_GUIDE.md · WWJ tokens
HUB_TOKENS = {
    "linen": "#F9F6F0",
    "linen_line": "#E5DFD5",
    "pine": "#1E2D24",
    "pine_deep": "#141F19",
    "pine_soft": "#2A3D32",
    "bark": "#2C2623",
    "gold": "#C49A5A",
    "gold_eyebrow": "#86612A",
    "sage": "#7B8E7A",
    "muted": "#5A665C",
    "cta_text_on_gold": "#1E2D24",
    "cta_text_on_pine": "#F9F6F0",
    "gold_hairline": "#C49A5A",
    "btn_radius": 2,
    "btn_h": 44,
    "btn_pad_x": 22,
    "gutter": 56,
    "radius_mark": 16,
}


def hex_to_rgb(h: str) -> tuple[int, int, int]:
    h = h.lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    n = int(h, 16)
    return (n >> 16) & 255, (n >> 8) & 255, n & 255


def _blend(fg: str, bg: str, t: float) -> str:
    f, b = hex_to_rgb(fg), hex_to_rgb(bg)
    t = max(0, min(1, t))
    return "#{:02x}{:02x}{:02x}".format(
        int(f[0] + (b[0] - f[0]) * t),
        int(f[1] + (b[1] - f[1]) * t),
        int(f[2] + (b[2] - f[2]) * t),
    )


def _brand_font(role: str, size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    files = {
        "display": "CormorantGaramond-SemiBold.ttf",
        "ui": "Montserrat-SemiBold.ttf",
    }
    path = FONT_DIR / files.get(role, files["ui"])
    if path.exists():
        return ImageFont.truetype(str(path), size)
    return ImageFont.load_default()


def _wrap_text(text: str, font, max_w: int) -> list[str]:
    words = text.split()
    lines: list[str] = []
    cur: list[str] = []
    for word in words:
        trial = " ".join(cur + [word])
        bbox = font.getbbox(trial) if hasattr(font, "getbbox") else (0, 0, len(trial) * 18, 36)
        if bbox[2] - bbox[0] > max_w and cur:
            lines.append(" ".join(cur))
            cur = [word]
        else:
            cur.append(word)
    if cur:
        lines.append(" ".join(cur))
    return lines[:3]


def _og_gradient(w: int, h: int, top: str, bottom: str) -> Image.Image:
    img = Image.new("RGB", (w, h), top)
    draw = ImageDraw.Draw(img)
    t = hex_to_rgb(top)
    b = hex_to_rgb(bottom)
    for y in range(h):
        f = y / max(h - 1, 1)
        col = tuple(int(t[i] + (b[i] - t[i]) * f) for i in range(3))
        draw.line((0, y, w, y), fill=col)
    return img


def _cover_crop(im: Image.Image, tw: int, th: int) -> Image.Image:
    sw, sh = im.size
    scale = max(tw / sw, th / sh)
    nw, nh = int(sw * scale), int(sh * scale)
    im = im.resize((nw, nh), Image.Resampling.LANCZOS)
    left = (nw - tw) // 2
    top = (nh - th) // 2
    return im.crop((left, top, left + tw, top + th))


def _estate_right_panel(w: int, h: int, tok: dict) -> Image.Image:
    panel = _og_gradient(w, h, tok["pine_soft"], tok["pine_deep"])
    draw = ImageDraw.Draw(panel)
    for y in range(0, h, 48):
        draw.line((0, y, w, y + 1), fill=_blend(tok["sage"], tok["pine_deep"], 0.15))
    mark = IMAGES / "512-wwj-favicon.png"
    if mark.exists():
        logo = Image.open(mark).convert("RGBA")
        side = int(min(w, h) * 0.42)
        logo = logo.resize((side, side), Image.Resampling.LANCZOS)
        px = (w - side) // 2
        py = (h - side) // 2 - 20
        panel.paste(logo, (px, py), logo)
    draw.rectangle((0, h - 6, w, h), fill=tok["gold"])
    return panel


def _draw_btn_primary(canvas: Image.Image, x: int, y: int, label: str, font, tok: dict) -> tuple[int, int, int, int]:
    pad_x = tok["btn_pad_x"]
    h = tok["btn_h"]
    radius = tok["btn_radius"]
    bbox = font.getbbox(label)
    tw = bbox[2] - bbox[0]
    w = tw + pad_x * 2
    layer = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    ld.rounded_rectangle((x, y, x + w, y + h), radius=radius, fill=tok["gold"], outline=tok["gold_hairline"], width=1)
    th = bbox[3] - bbox[1]
    ld.text((x + pad_x, y + (h - th) // 2 - 2), label, fill=tok["cta_text_on_gold"], font=font)
    canvas.alpha_composite(layer)
    return (x, y, x + w, y + h)


def og_hub_journal() -> Image.Image:
    tok = HUB_TOKENS
    w, h = 1200, 630
    panel_w = 588
    gx = tok["gutter"]
    canvas = Image.new("RGB", (w, h), tok["linen"])
    draw = ImageDraw.Draw(canvas)
    for y in range(0, h, 28):
        draw.line((0, y, panel_w, y + 1), fill=tok["linen_line"])

    right_w = w - panel_w + 36
    photo = _estate_right_panel(right_w, h, tok)
    canvas.paste(photo, (panel_w - 36, 0))

    fade = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    fdraw = ImageDraw.Draw(fade)
    for x in range(panel_w - 80, panel_w + 28):
        t = (x - (panel_w - 80)) / 108
        fdraw.line((x, 0, x, h), fill=(*hex_to_rgb(tok["linen"]), int(255 * min(1, t**0.8))))
    canvas = Image.alpha_composite(canvas.convert("RGBA"), fade).convert("RGB")

    draw = ImageDraw.Draw(canvas)
    mk = 72
    draw.rounded_rectangle((gx, 52, gx + mk, 52 + mk), radius=tok["radius_mark"], fill=tok["pine_deep"], outline=tok["gold"], width=2)
    if (IMAGES / "48-wwj-favicon.png").exists():
        sm = Image.open(IMAGES / "48-wwj-favicon.png").convert("RGBA")
        sm = sm.resize((40, 40), Image.Resampling.LANCZOS)
        canvas.paste(sm, (gx + 16, 68), sm)

    brand_f = _brand_font("ui", 20)
    eye_f = _brand_font("ui", 18)
    hook_f = _brand_font("display", 48)
    deck_f = _brand_font("ui", 22)
    cta_f = _brand_font("ui", 17)
    dom_f = _brand_font("ui", 19)

    y = 148
    draw.text((gx, y), "Whispering Woods Journal", fill=tok["muted"], font=brand_f)
    y += 36
    draw.text((gx, y), "HARVARD, IL · 40 PRIVATE ACRES", fill=tok["gold_eyebrow"], font=eye_f)
    y += 40
    hook = "Field notes for private estate weekends."
    for line in _wrap_text(hook, hook_f, panel_w - gx * 2):
        draw.text((gx, y), line, fill=tok["pine"], font=hook_f)
        y += 54
    y += 8
    draw.text((gx, y), "Guides · engagement light · buyout timelines", fill=tok["bark"], font=deck_f)
    y += 38

    canvas_rgba = canvas.convert("RGBA")
    _draw_btn_primary(canvas_rgba, gx, y, HUB_CTA_LABEL, cta_f, tok)
    canvas = canvas_rgba.convert("RGB")
    draw = ImageDraw.Draw(canvas)

    draw.rectangle((0, h - 8, panel_w, h), fill=tok["gold"])
    draw.text((gx, h - 42), "whisperingwoodsweddings.com", fill=tok["pine"], font=dom_f)
    cap_f = _brand_font("ui", 16)
    draw.text((panel_w - 12, h - 42), "Estate editorial", fill=tok["linen_line"], font=cap_f, anchor="ra")
    return canvas


def _write_manifest() -> None:
    manifest = {
        "version": OG_HUB_VERSION,
        "cta": HUB_CTA_LABEL,
        "tokens": HUB_TOKENS,
        "fonts": [
            "Montserrat-SemiBold.ttf",
            "CormorantGaramond-SemiBold.ttf",
        ],
        "layout": {
            "size": [1200, 630],
            "panel_width": 588,
            "button": {"h": HUB_TOKENS["btn_h"], "radius": HUB_TOKENS["btn_radius"]},
            "spacing": {"gutter": HUB_TOKENS["gutter"], "hook_size": 48, "deck_size": 22},
        },
        "assets": {
            "home_jpeg": "/images/og-share-home.jpg",
            "mark_png": "/images/512-wwj-favicon.png",
        },
        "copy": {
            "eyebrow": "HARVARD, IL · 40 PRIVATE ACRES",
            "hook": "Field notes for private estate weekends.",
            "subline": "Guides · engagement light · buyout timelines",
        },
    }
    MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n")


def main() -> None:
    IMAGES.mkdir(parents=True, exist_ok=True)
    for name in ("Montserrat-SemiBold.ttf", "CormorantGaramond-SemiBold.ttf"):
        if not (FONT_DIR / name).exists():
            raise SystemExit(f"Missing {FONT_DIR / name} — run npm run og-fonts:sync")

    img = og_hub_journal()
    out = IMAGES / "og-share-home.jpg"
    img.save(out, quality=90, optimize=True, subsampling=0)
    _write_manifest()
    print(f"[wwj-brand] wrote {out.relative_to(ROOT)} · {out.stat().st_size // 1024}KB")


if __name__ == "__main__":
    main()