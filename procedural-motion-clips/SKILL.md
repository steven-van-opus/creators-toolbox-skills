---
name: procedural-motion-clips
description: Make a short illustrated explainer from a timed beat list, with a seekable HTML canvas preview and an optional deterministic MP4 export.
---

# Procedural Motion Clips

1. Turn the brief into a small table with a start and end time, single visible idea, shortest useful line, and one shape that carries the viewer into the next beat. Flag claims that need a source.
2. Draw a key frame for the most legible beat. Pick a palette and two type sizes, then check the caption at the smallest intended viewing size. Expand to the other beats after the key frame works.
3. Write a canvas renderer driven by seconds. Expose `window.renderClipFrame(seconds)` and use it for play, pause, seek, and frame export. Derive every animated value from the passed time. Keep network and audio dependencies outside the default render.
4. Verify the first frame, each side of a cut, the most crowded frame, and the end. Reflow for a new aspect ratio rather than assuming a crop preserves the labels.
5. Deliver a standalone preview plus a frame or exported MP4 when requested. Describe the runtime and any deliberate holds. Keep the user's source files intact.

See [Seed Packet](examples/seed-packet.html) for an original sample that makes three beats from a single changing illustration.
