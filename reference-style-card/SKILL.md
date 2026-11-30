---
name: reference-style-card
description: Turn a permitted reference image into reusable design traits and preview those traits on an original layout. Use for image-to-style JSON, moodboard handoffs, and translating a visual reference into design tokens.
---

1. Ask what the next design needs to communicate and confirm which reference the user wants you to study. Use material the user owns or has permission to reuse.
2. Record what can be seen under color roles, hierarchy, surface, spacing, and composition. Distinguish sampled hex values from approximations. Describe type traits like condensed caps or open counters where a font name cannot be verified.
3. Return a card based on `examples/orchard.json`. Give each color a role and one sentence of rationale. Record a new subject and new language for the target. Keep source logos, characters, traceable assets, and source copy out of the target.
4. Run `node scripts/preview.mjs examples/orchard.json > preview.html` and open the result. Check foreground contrast, legibility at a narrow width, and whether the new subject still makes sense without the reference photograph. Update one trait at a time.

A useful prompt to start: “Read this reference as a set of visual decisions. Separate observations from guesses. For each observation, give it a design role and explain how to apply it to a different subject. Use the destination brief for all names, layout content, and imagery.”
