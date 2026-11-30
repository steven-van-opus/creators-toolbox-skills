const reel = {
  fps: 24,
  duration: 10,
  scenes: [
    { id:"choose", start:0, end:3, title:"Pick the stops", proof:"Two stops selected", cue:1.8 },
    { id:"run", start:3, end:6, title:"Make a route", proof:"Route updated", cue:4.4 },
    { id:"result", start:6, end:10, title:"Read the itinerary", proof:"3.2 km · 44 min", cue:6.5 },
  ],
};
if (typeof module !== "undefined") module.exports = reel;
