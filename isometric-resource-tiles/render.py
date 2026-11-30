#!/usr/bin/env python3
"""Render a small JSON collection of resource tiles to one isometric SVG."""
import argparse
import json
import math
from html import escape
from pathlib import Path

PALETTES = {
    "moss": ("#b8d7af", "#7ca184", "#527460"),
    "apricot": ("#f5ca9b", "#de9b69", "#ad6e57"),
    "iris": ("#d3c6f5", "#a196d8", "#7465aa"),
}
INK = "#24332b"


def point(x, y, z):
    return (x-y)*math.sqrt(3)/2, (x+y)/2-z


def path(points, fill="none", stroke=INK):
    positions = " ".join(f"{x:.1f},{y:.1f}" for x, y in (point(*p) for p in points))
    return f'<polygon points="{positions}" fill="{fill}" stroke="{stroke}" stroke-width="2" stroke-linejoin="round"/>'


def line(points, color=INK, width=2):
    positions = " ".join(f"{x:.1f},{y:.1f}" for x, y in (point(*p) for p in points))
    return f'<polyline points="{positions}" fill="none" stroke="{color}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round"/>'


def block(x, y, z, width, depth, height, palette):
    top, left, right = palette
    a, b = x+width, y+depth
    ceiling = z+height
    return (
        path([(x,b,z),(a,b,z),(a,b,ceiling),(x,b,ceiling)],left)
        + path([(a,y,z),(a,b,z),(a,b,ceiling),(a,y,ceiling)],right)
        + path([(x,y,ceiling),(a,y,ceiling),(a,b,ceiling),(x,b,ceiling)],top)
    )


def draw_kind(kind, palette):
    base = block(-59,-53,0,118,106,12,("#f5ebd7","#d6c5a9","#bbaa90"))
    if kind == "notebook":
        pages = block(-43,-34,12,85,72,15,("#fff6e6","#e9dac2","#bdad95"))
        cover = block(-47,-36,27,94,76,6,palette)
        marks = "".join(line([(-24,y,33),(14,y,33)],"#f8f4e1",2) for y in [-17,-8,1])
        binding = line([(-36,-33,33),(-36,36,33)])
        return base + pages + cover + marks + binding
    if kind == "tray":
        tray = block(-48,-39,12,96,78,14,palette)
        cards = "".join(
            block(x,y,26,26,36,5,("#fff6e6","#ecddc2","#b8a891"))
            for x,y in [(-27,-29),(-8,-12),(10,5)]
        )
        return base + tray + cards
    if kind == "kit":
        case = block(-42,-32,12,84,64,35,palette)
        marks = (
            block(-12,-12,47,24,24,4,("#fff6e6","#ecddc2","#b8a891"))
            +line([(-6,0,51),(6,0,51)],INK,2)
            +line([(0,-6,51),(0,6,51)],INK,2)
        )
        return base + case + marks
    raise ValueError(f"Unknown kind {kind!r}; use notebook, tray, or kit.")


def render(tiles, theme):
    if not isinstance(tiles, list) or not 1 <= len(tiles) <= 4:
        raise ValueError("Supply a list of one to four tiles.")
    bg, fg, panel, border = ("#17251e","#edf4da","#26382d","#4f664f") if theme=="dark" else (
        "#e9efde","#24332b","#f9f5e9","#aebca7"
    )
    margin, gap = 72, 24
    width = (1600 - 2*margin - gap*(len(tiles)-1)) / len(tiles)
    parts = [f'<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900" role="img" aria-labelledby="title">',
        '<title id="title">Isometric resource tiles</title>',
        f'<rect width="1600" height="900" fill="{bg}"/>',
        f'<g fill="{fg}" font-family="system-ui,sans-serif">',
        '<text x="72" y="135" font-size="60" font-weight="700">Isometric resource tiles</text>',
    ]
    for i, tile in enumerate(tiles):
        x = margin + i*(width+gap)
        title = tile["title"]
        detail = tile["detail"]
        if not all(isinstance(s,str) and s.strip() and len(s)<=limit for s,limit in ((title,26),(detail,36))):
            raise ValueError("Tile titles must fit in 26 characters and details in 36.")
        palette = PALETTES.get(tile["palette"])
        if palette is None:
            raise ValueError("Palette must be moss, apricot, or iris.")
        shape = draw_kind(tile["kind"],palette)
        parts += [
            f'<rect x="{x}" y="206" width="{width}" height="545" rx="24" fill="{panel}" stroke="{border}"/>',
            f'<g transform="translate({x+width/2:.1f} 466) scale(1.9)">{shape}</g>',
            f'<text x="{x+24:.1f}" y="653" font-size="28" font-weight="700">{escape(title)}</text>',
            f'<text x="{x+24:.1f}" y="691" font-size="20">{escape(detail)}</text>',
        ]
    parts += ['<text x="72" y="835" font-size="22" font-weight="600">CREATORS TOOLBOX  /  SAMPLE COLLECTION</text>', '</g></svg>']
    return "\n".join(parts)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("tiles", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--theme", choices=["light","dark"], default="light")
    args=parser.parse_args()
    args.output.write_text(render(json.loads(args.tiles.read_text(encoding="utf-8")),args.theme),encoding="utf-8")


if __name__=="__main__":
    main()
