# Isometric Resource Tiles

Make a matching set of illustrations for resources that have titles and descriptions. The example combines a field notebook, a print swatch tray and a repair kit. Each object has one identifying detail and uses the same isometric projection.

With Python 3, run this from the skill folder:

```sh
python3 render.py examples/workshop.json workshop-light.svg
python3 render.py examples/workshop.json workshop-dark.svg --theme dark
```

Open both SVGs in a browser. Change the labels and palettes in the JSON, or define a geometric object in `render.py` when you need a different silhouette.

Original Creators Toolbox implementation inspired by [Batuhan Karasakal's Line Illustrations](https://itsbatu.com/skills/line-illustrations).
