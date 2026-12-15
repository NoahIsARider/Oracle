"""Crop the Ancient Echoes sheets into single minor arcana cards.

The Ancient Echoes DLC ships as two sheets, each holding twelve cards in six
columns and two rows. Unlike the character casts, the sheets already carry
their own lettering: the numeral or glyph and the name are painted into the
artwork, so this script never draws a name plate. It only finds the card
edges, keeps the whole painted border, sets the card size to 512 by 1152 and
writes the same two places the rest of the deck lives in.

Gutters are read from the sheet itself. Each boundary between two cards is a
narrow dark line, so the profile of mean brightness along an axis dips there.
The expected boundary for a six by two grid is used as a search window, which
keeps a dark patch of artwork from being mistaken for a gutter.
"""

from __future__ import annotations

import json
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SHEETS = ROOT / "assets" / "cards" / "sheets"
OUTPUTS = [ROOT / "public" / "echoes", ROOT / "assets" / "cards" / "echoes"]
PREVIEW = ROOT / "assets" / "cards" / "previews"
SPEC = ROOT / "assets" / "cards" / "ancient-echoes.json"
COLUMNS = 6
ROWS = 2
CARD_SIZE = (512, 1152)

# The sheets are 1536x1024, which the spec records as the reference.
REFERENCE_SIZE = (1536, 1024)


def _profile(image: Image.Image, axis: str) -> list[float]:
    """Mean brightness along one axis, averaged down to a single line."""
    grey = ImageOps.grayscale(image)
    width, height = grey.size
    line = grey.resize((width, 1), Image.Resampling.BOX) if axis == "x" else grey.resize((1, height), Image.Resampling.BOX)
    return [float(value) for value in line.tobytes()]


def _runs(mask: list[bool]) -> list[tuple[int, int]]:
    runs: list[tuple[int, int]] = []
    start: int | None = None
    for index, flag in enumerate(mask):
        if flag and start is None:
            start = index
        elif not flag and start is not None:
            runs.append((start, index))
            start = None
    if start is not None:
        runs.append((start, len(mask)))
    return runs


def _spans(profile: list[float], cells: int) -> list[tuple[int, int]]:
    """Return the pixel span of each card along one axis, gutters excluded."""
    length = len(profile)
    ordered = sorted(profile)
    threshold = ordered[length // 2] * 0.66
    dark = [value < threshold for value in profile]
    runs = _runs(dark)
    window = max(6, length // cells // 8)

    gutters: list[tuple[int, int]] = []
    for cell in range(1, cells):
        expected = round(length * cell / cells)
        near = [run for run in runs if run[1] - run[0] < window * 2
                and run[0] - window <= expected <= run[1] + window]
        if not near:
            raise SystemExit(f"no gutter found near {expected} of {length} (threshold {threshold:.1f})")
        gutters.append(min(near, key=lambda run: abs((run[0] + run[1]) / 2 - expected)))

    leading = [run for run in runs if run[0] <= 2]
    trailing = [run for run in runs if run[1] >= length - 2]
    left_edge = leading[0][1] if leading else 0
    right_edge = trailing[0][0] if trailing else length

    spans: list[tuple[int, int]] = []
    for cell in range(cells):
        start = left_edge if cell == 0 else gutters[cell - 1][1]
        end = right_edge if cell == cells - 1 else gutters[cell][0]
        if end - start < length / cells * 0.7:
            raise SystemExit(f"card span {start}..{end} is too narrow for {cells} cells")
        spans.append((start, end))
    return spans


def detect_grid(sheet: Image.Image) -> tuple[list[tuple[int, int]], list[tuple[int, int]]]:
    if sheet.size != REFERENCE_SIZE:
        print(f"  note: sheet is {sheet.size[0]}x{sheet.size[1]}, reference is {REFERENCE_SIZE[0]}x{REFERENCE_SIZE[1]}")
    return _spans(_profile(sheet, "x"), COLUMNS), _spans(_profile(sheet, "y"), ROWS)


def main() -> None:
    spec = json.loads(SPEC.read_text(encoding="utf-8"))
    houses = {house["id"]: house for house in spec["houses"]}
    by_sheet: dict[str, list[dict]] = {}
    for card in spec["cards"]:
        sheet_name = houses[card["house"]]["sheet"]
        by_sheet.setdefault(sheet_name, []).append(card)

    for output in OUTPUTS:
        output.mkdir(parents=True, exist_ok=True)
    PREVIEW.mkdir(parents=True, exist_ok=True)

    made: list[Path] = []
    for sheet_name, entries in sorted(by_sheet.items()):
        path = SHEETS / sheet_name
        if not path.exists():
            raise SystemExit(f"MISSING SHEET {sheet_name}")
        sheet = Image.open(path).convert("RGB")
        cols, rows = detect_grid(sheet)
        print(f"{sheet_name}: {sheet.size} cols={cols} rows={rows}")
        for card in entries:
            row, col = card["slot"]
            x0, x1 = cols[col]
            y0, y1 = rows[row]
            crop = sheet.crop((x0, y0, x1, y1)).resize(CARD_SIZE, Image.Resampling.LANCZOS)
            for output in OUTPUTS:
                target = output / f"{card['id']}.png"
                crop.save(target, optimize=True)
                made.append(target)
            print(f"  {card['id']:<14} <- {x0},{y0},{x1},{y1}  ({x1 - x0}x{y1 - y0})")

    expected = len(spec["cards"]) * len(OUTPUTS)
    if len(made) != expected:
        raise SystemExit(f"wrote {len(made)} files, expected {expected}")

    columns = 8
    thumb = (112, 252)
    gutter = 8
    rows = (len(spec["cards"]) + columns - 1) // columns
    sheet_preview = Image.new(
        "RGB",
        (columns * thumb[0] + (columns + 1) * gutter, rows * thumb[1] + (rows + 1) * gutter),
        (39, 44, 38),
    )
    public_echoes = OUTPUTS[0]
    order = [card["id"] for card in spec["cards"]]
    for index, card_id in enumerate(order):
        image = Image.open(public_echoes / f"{card_id}.png").convert("RGB").resize(thumb, Image.Resampling.LANCZOS)
        x = gutter + (index % columns) * (thumb[0] + gutter)
        y = gutter + (index // columns) * (thumb[1] + gutter)
        sheet_preview.paste(image, (x, y))
    out = PREVIEW / "ancient-echoes.png"
    sheet_preview.save(out, optimize=True)
    print(f"preview {out}")
    print(f"wrote {len(made)} files")


if __name__ == "__main__":
    main()
