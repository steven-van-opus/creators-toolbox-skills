---
name: visual-taste-extractor
description: Turn a permitted visual reference into testable design rules and validate them on fresh content, different widths, and relevant interaction states. Use for adapting visual design language with a runnable HTML comparison.
---

# Visual Taste Extractor

Choose the destination brief first. Identify what must stay recognizable across the reference and the new work: a contrast relationship, a layout rhythm, a hierarchy, or a particular response to interaction. Use reference material the user owns or can work from. Build the destination from fresh content and assets.

## Make a rule you can disprove

For each important observation, keep a short record with four fields:

- **Evidence** names the region or moment and the observed relationship. Compare the same units. A 2× screenshot has twice as many image pixels as CSS pixels.
- **Confidence** distinguishes measured values, visual estimates, and choices introduced for the destination. A single still can show alignment and hierarchy. It cannot establish hover, timing, or behavior at a second width.
- **Rule** describes what should survive a change of subject, viewport, or state. Use roles, proportions and triggers when those carry the design. “Metadata is subordinate to the opening sentence” travels better than an exact coordinate.
- **Test** specifies one input change and what would count as a failure. Use a longer title, a narrow canvas, or an urgent state. Change one variable at a time so the result can be traced back to a rule.

Use [Reference Style Card](../reference-style-card/) if the aim is a static style card and preview. Bring its observations into this workflow when you need to see which traits survive real variation.

## Test the transfer in a browser

Build one original destination with real HTML and CSS. Give each rule a visible control, alternate specimen, or viewport switch where the distinction matters. Use one clearly different comparator when two interpretations are plausible. Preserve reading order, focus, contrast, and keyboard access independently of the inspiration.

For motion, record the trigger, the visible change, and the settle point when there is time-based evidence. Label an invented transition as a destination choice. Check the resting and reduced-motion states as well as the transition. Avoid borrowing source layouts, words, logos, imagery, fonts, or animation files.

Inspect the actual specimen at the intended widths. Mark rules confirmed, revised, or untested, with the tested conditions. Deliver the evidence record and a runnable comparison using only destination assets. The [Quay to Canopy example](examples/quay-to-canopy.html) tests editorial hierarchy against a new subject, longer copy, and narrow format.
