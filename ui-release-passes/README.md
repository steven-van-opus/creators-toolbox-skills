# UI Release Passes

Open [Field Reports](examples/field-reports.html) in a browser. The sample has three records, a name search and a status filter. Try applying Scheduled, pressing Escape to dismiss a fresh filter dialog, and shrinking the viewport until the longest title wraps.

With Node.js, turn the sample case file into a release checklist:

```sh
node checklist.mjs examples/release-cases.json
```

The script validates the case file and prints Markdown. You mark the outcomes after running the checks. Add a case for a neighboring behavior any time you alter a shared control.

Original Creators Toolbox implementation inspired by [Emil Kowalski's UI workflows](https://aiforui.dev/build-something-new).
