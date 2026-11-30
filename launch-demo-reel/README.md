# Launch Demo Reel

Field Route is a fictional walking planner. The example shows two places selected, the route drawn, and the resulting distance and duration. Open [the reel](examples/field-route.html) in a browser and play or scrub it.

From this skill folder, run the timeline check with Node.js. Add a fresh WAV path to generate a cue track:

```sh
node audit.cjs
node audit.cjs field-route-cues.wav
```

The preview is silent. To export the composition with the [Procedural Motion Clips exporter](../procedural-motion-clips), set it up as described there, then run these commands from this skill folder. FFmpeg combines the silent picture with the generated cues:

```sh
node ../procedural-motion-clips/export.mjs examples/field-route.html field-route-picture.mp4 10
ffmpeg -i field-route-picture.mp4 -i field-route-cues.wav -c:v copy -c:a aac field-route.mp4
```

Original Creators Toolbox implementation inspired by [Cinetic](https://github.com/Leonxlnx/cinetic).
