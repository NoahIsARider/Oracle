"""Crop the classic arcana sheets into single tarot cards.

The classic deck ships as four sheets: the major arcana in two sheets (I to XII
as a six by two grid, XIII to XXII in one row), and the minor arcana in two
sheets (twelve in one row, twelve as a six by two grid). The numerals and the
names are painted into the artwork, so this script never draws a name plate.

Cards are found from the sheet's alpha channel. A six by two sheet has a
transparent gutter between cards, so the bands are read straight off the alpha
profile. A single row of touching cards has no gutter to read, so the opaque
bounding box is divided evenly instead.
"""

from __future__ import annotations

import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SHEETS = ROOT / "assets" / "cards" / "sheets"
MAJOR_OUTPUTS = [ROOT / "public" / "arcana", ROOT / "assets" / "cards" / "arcana"]
MINOR_OUTPUTS = [ROOT / "public" / "minor"]
PREVIEW = ROOT / "assets" / "cards" / "previews"
SPEC = ROOT / "assets" / "cards" / "classic-arcana.json"
CARD_SIZE = (512, 1152)


def _bands(profile: list[float], threshold: float = 0.05) -> list[tuple[int, int]]:
    bands: list[tuple[int, int]] = []
    start: int | None = None
    for index, value in enumerate(profile):
        if value > threshold and start is None:
            start = index
        elif value <= threshold and start is not None:
            bands.append((start, index))
            start = None
    if start is not None:
        bands.append((start, len(profile)))
    return [(a, b) for a, b in bands if b - a > 20]


def detect_grid(sheet: Image.Image, columns: int, rows: int) -> tuple[list[tuple[int, int]], list[tuple[int, int]]]:
    alpha = sheet.split()[-1]
    width, height = sheet.size
    pixels = alpha.load()
    col_profile = [sum(1 for y in range(0, height, 2) if pixels[x, y] > 128) / (height / 2) for x in range(width)]
    row_profile = [sum(1 for x in range(0, width, 2) if pixels[x, y] > 128) / (width / 2) for y in range(height)]
    cols = _bands(col_profile)
    row_bands = _bands(row_profile)
    if len(cols) == columns and len(row_bands) == rows:
        return cols, row_bands

    # Touch-together cards: take the opaque bounding box and divide it evenly.
    xs = [x for x, v in enumerate(col_profile) if v > 0.05]
    ys = [y for y, v in enumerate(row_profile) if v > 0.05]
    x0, x1 = min(xs), max(xs) + 1
    y0, y1 = min(ys), max(ys) + 1
    span = (x1 - x0) / columns
    cols = [(round(x0 + i * span), round(x0 + (i + 1) * span)) for i in range(columns)]
    rows_span = (y1 - y0) / rows
    row_bands = [(round(y0 + i * rows_span), round(y0 + (i + 1) * rows_span)) for i in range(rows)]
    return cols, row_bands


def main() -> None:
    spec = json.loads(SPEC.read_text(encoding="utf-8"))
    sheets = {sheet["id"]: sheet for sheet in spec["sheets"]}
    by_sheet: dict[str, list[dict]] = {}
    for card in spec["cards"]:
        by_sheet.setdefault(card["sheet"], []).append(card)

    for output in MAJOR_OUTPUTS + MINOR_OUTPUTS:
        output.mkdir(parents=True, exist_ok=True)
    PREVIEW.mkdir(parents=True, exist_ok=True)

    made: list[Path] = []
    for sheet_id, entries in sorted(by_sheet.items()):
        meta = sheets[sheet_id]
        path = SHEETS / meta["file"]
        if not path.exists():
            raise SystemExit(f"MISSING SHEET {meta['file']}")
        sheet = Image.open(path)
        cols, rows = detect_grid(sheet, meta["columns"], meta["rows"])
        print(f"{meta['file']}: {sheet.size} cols={len(cols)} rows={len(rows)}")
        outputs = MAJOR_OUTPUTS if meta["kind"] == "major" else MINOR_OUTPUTS
        rgb = sheet.convert("RGB")
        for card in entries:
            row, col = card["slot"]
            x0, x1 = cols[col]
            y0, y1 = rows[row]
            crop = rgb.crop((x0, y0, x1, y1)).resize(CARD_SIZE, Image.Resampling.LANCZOS)
            for output in outputs:
                target = output / f"{card['id']}.png"
                crop.save(target, optimize=True)
                if output in MAJOR_OUTPUTS:
                    made.append(target)
            print(f"  {card['id']:<18} <- {x0},{y0},{x1},{y1}  ({x1 - x0}x{y1 - y0})")

    # contact sheet of everything the script wrote into public/arcana
    ordered = [card for card in spec["cards"] if card["kind"] == "major"]
    columns = 6
    thumb = (112, 252)
    gutter = 8
    rows_count = (len(ordered) + columns - 1) // columns
    sheet_preview = Image.new(
        "RGB",
        (columns * thumb[0] + (columns + 1) * gutter, rows_count * thumb[1] + (rows_count + 1) * gutter),
        (39, 44, 38),
    )
    for index, card in enumerate(ordered):
        image = Image.open(ROOT / "public" / "arcana" / f"{card['id']}.png").convert("RGB").resize(thumb, Image.Resampling.LANCZOS)
        x = gutter + (index % columns) * (thumb[0] + gutter)
        y = gutter + (index // columns) * (thumb[1] + gutter)
        sheet_preview.paste(image, (x, y))
    out = PREVIEW / "classic-arcana.png"
    sheet_preview.save(out, optimize=True)
    print(f"preview {out}")
    print(f"wrote {len(made)} major files")


if __name__ == "__main__":
    main()
