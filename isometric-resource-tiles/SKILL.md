---
name: isometric-resource-tiles
description: Turn the titles and descriptions of a resource collection into matching isometric illustrations, with a local SVG renderer and sample collection.
---

# Isometric Resource Tiles

1. Read each title and the job it describes. Choose a common object someone can recognize from its silhouette. Reserve one part, mark or color for the detail that identifies that resource.
2. Put the tile choices into a JSON array based on [the workshop collection](examples/workshop.json). Select a notebook, tray, or kit. Extend the renderer with a new geometric object if the old ones would make two resources mean the same thing.
3. Export both themes using the commands in [the README](README.md). Reuse one projection and one line weight so the set agrees. Stack solid faces from back to front and look for impossible overlaps.
4. Look at the drawings at card size and at 48 pixels. Prefer a readable outline and one meaningful detail over ornament. Keep the text labels in the resource UI.
5. Give the user both SVGs and the editable JSON. Record which title each object represents.

Use your own shapes and labels when drawing for a new collection.
