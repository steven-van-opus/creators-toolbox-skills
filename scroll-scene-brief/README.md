# Scroll Scene Brief

Write an implementation prompt from a scene outline. The brief includes the visitor's action, one motion change per beat, an exit condition and a static treatment.

```sh
node scripts/brief.mjs examples/field-station.json
open examples/field-station.html
```

The example uses CSS scroll-driven animation when supported. On small screens that cannot fit the artwork and readable text together, the artwork sits in normal flow. Reduced-motion users see the same story with a static illustration.

Inspired by [the design prompt roundup](https://x.com/viktoroddy/status/2127185310090219567), which pointed to [MotionSites](https://motionsites.ai/) and [Recent Design](https://recent.design/). The supplied scene, artwork and prompt are original.
