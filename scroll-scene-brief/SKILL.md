---
name: scroll-scene-brief
description: Convert a rough motion reference into an original scroll interaction brief with a staging boundary and reduced-motion layout. Use for scroll-led landing pages, pinned scenes, and agent design prompts.
---

1. Establish the page's purpose, its one primary action, and the story the visitor should know before seeing motion.
2. Extract an interaction idea from a reference, such as a card advancing as the reader moves through sections. Draft a different scene, subject, copy, and artwork. Use the input in `examples/field-station.json` as the schema.
3. Give each beat one reading goal and one property that changes. Specify how the scene ends, so the next section enters the normal document flow. Keep focus order consistent and avoid scroll interception.
4. Generate a brief with `node scripts/brief.mjs examples/field-station.json`. Use `examples/field-station.html` to see an original native-scroll implementation.
5. Compare normal and reduced-motion layouts at narrow and wide widths. Confirm that text is always available and each link can be reached by keyboard. When motion is disabled, allow the artwork to sit in place and keep the rest of the document usable.
