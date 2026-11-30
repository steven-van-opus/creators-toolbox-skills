const assert = require("node:assert/strict");
const { writeFileSync } = require("node:fs");
const reel = require("./reel.js");

let previousEnd = 0;
const ids = new Set();
for (const scene of reel.scenes) {
  assert(!ids.has(scene.id), "Scene IDs must be unique");
  ids.add(scene.id);
  assert.equal(scene.start, previousEnd, "Keep the timeline contiguous");
  assert(scene.end > scene.start && scene.end <= reel.duration, "Keep scene durations within the reel");
  assert(scene.title.trim() && scene.proof.trim(), "Give each scene a visible action and its proof");
  assert(scene.cue >= scene.start && scene.cue < scene.end, "Place each sound cue inside its scene");
  previousEnd = scene.end;
  console.log(scene.id + ": inspect frames " + Math.round(scene.start*reel.fps) + " to " +
    (Math.round(scene.end*reel.fps)-1) + ", cue at " + Math.round(scene.cue*reel.fps));
}
assert.equal(previousEnd, reel.duration, "Match the declared reel duration");

const [, , output] = process.argv;
if (output) {
  const rate = 48000;
  const dataSize = reel.duration * rate * 2;
  const wave = Buffer.alloc(44 + dataSize);
  wave.write("RIFF", 0);
  wave.writeUInt32LE(wave.length-8,4);
  wave.write("WAVEfmt ",8);
  wave.writeUInt32LE(16,16);
  wave.writeUInt16LE(1,20);
  wave.writeUInt16LE(1,22);
  wave.writeUInt32LE(rate,24);
  wave.writeUInt32LE(rate*2,28);
  wave.writeUInt16LE(2,32);
  wave.writeUInt16LE(16,34);
  wave.write("data",36);
  wave.writeUInt32LE(dataSize,40);
  reel.scenes.forEach((scene,i)=>{
    const start = Math.round(scene.cue*rate);
    const length = Math.min(Math.round(0.14*rate), reel.duration*rate-start);
    for (let sample=0; sample<length; sample++) {
      const falloff = Math.sin(Math.PI*sample/length)**2;
      const tone = Math.sin(2*Math.PI*(480+i*120)*sample/rate);
      wave.writeInt16LE(Math.round(tone*falloff*4900),44+2*(start+sample));
    }
  });
  writeFileSync(output,wave,{flag:"wx"});
  console.log("Wrote cue track: " + output);
}
