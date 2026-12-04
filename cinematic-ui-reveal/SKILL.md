---
name: cinematic-ui-reveal
description: Direct a single-shot software UI reveal with an anchored camera move, a lighting cue, and space to read the final state. Use when a screen or panel needs a short cinematic browser preview, stills, or a video export.
---

# Cinematic UI Reveal

Pick one panel and one detail the viewer should be able to name after the shot. Use authorized UI assets. Use a fictional, clearly labeled panel when presenting a concept. Capture or rebuild only the intended screen state, keeping the text and information hierarchy accurate.

## Set the anchor before the move

Make the end frame first. Place the detail that carries the point near a fixed frame anchor and check the smallest intended crop. Set the camera's transform origin on that detail. Keep the same panel through the shot so the viewer can track its position as the rest of the scene comes into view.

Rehearse three frames from a cue sheet:

| Moment | Check |
| --- | --- |
| First readable frame | The eye has somewhere to land. Keep essential text clear or use an intentionally unlit opening with the screen already registered in place. |
| Lighting cue | Give the landmark one visible change. Move the background or a light across the scene while keeping the anchored detail within reach. |
| Reading hold | Settle the camera before the final held state. Leave time to read the longest important label at delivery size. |

Separate background depth, camera transforms, and the panel's own states in the implementation. Paint the strongest light away from small text and use tighter contact shadows than background shadows. If perspective hides the landmark, reduce the angle first. Use a color or opacity shift as a quieter cue when the panel already contains motion.

## Inspect and deliver

Drive generated frames with an explicit time function. A browser preview can play that same function from `requestAnimationFrame` and expose a seek control. For stills or export, set time directly and wait for local assets before capture. If the user requests a video, capture at the intended aspect ratio and frame rate with the existing renderer, encode the sequence, then inspect the encoded clip. The [Harbour Relay demo](examples/harbour-relay.html) uses one exact timeline for play, seek and fixed-time captures, with a settled initial frame for reduced motion.

Test seeking in both directions and inspect the first frame, cue, and hold at the intended crop. Clarify which state is simulated. Use [Layered Reveal Motion](../layered-reveal-motion/) for physical assemblies, [Launch Demo Reel](../launch-demo-reel/) for a series of app actions or cuts, and [Software Product Shots](../software-product-shots/) for still-device mockups.
