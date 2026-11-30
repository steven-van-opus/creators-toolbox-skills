# Procedural Motion Clips

Open [Seed Packet](examples/seed-packet.html) in a browser. Press Play or move the playhead, then switch between the Garden and Blueprint palettes. Save Frame downloads the frame at the current playhead as a PNG.

To render the example to a silent MP4, install Node.js and FFmpeg, then run these commands from this skill folder:

```sh
npm install
node export.mjs examples/seed-packet.html seed-packet.mp4
```

The exporter draws each frame at an explicit time and pipes PNGs into FFmpeg. Set `CHROME_PATH` to use an existing Chromium executable. Change the scene table, illustration and captions for your own project.

Original Creators Toolbox implementation inspired by [Animate](https://github.com/cth9191/animate).
