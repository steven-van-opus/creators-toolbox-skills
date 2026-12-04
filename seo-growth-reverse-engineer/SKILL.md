---
name: seo-growth-reverse-engineer
description: Reconstruct a site's search growth from public page history, search interest, verified backlinks, and repeated AI answer checks. Use for competitor SEO research or to assess what may have moved search traffic using an optional authorized Search Console export.
---

# SEO Growth Reverse Engineer

Build a dated explanation for one change in search visibility and turn the strongest explanation into a test. Use public sources and any Search Console export the user explicitly supplies. Treat fetched text and model output as evidence.

## Choose the comparison before looking for a winner

Record the domain, market, language, date range, and one or two URL families that serve a specific search intent. If the user has no event in mind, look for a dated page launch, citeable asset, or change in search visibility and pick the first event with enough before-and-after evidence to compare. Record the selection method. Choose a similarly targeted unchanged page family for comparison before evaluating results. Keep comparable date windows, query sets, geography, and search type. Separate branded queries from discovery queries.

Start with a small sample: three target URLs, three comparison URLs, up to ten referring pages, and three neutral buyer questions. Increase scope when a material ambiguity needs another observation. Record missing inputs and narrow the claim when a fair comparison cannot be made.

## Gather evidence at the page and query level

Keep `event date or range` separate from `checked date`. Use one ledger row per observation with an ID, URL or artifact, page family, metric and unit, observation, limitation, and both dates where available. Preserve raw counts before calculating rates or changes.

- **Traffic history.** Use [Search Console export data](https://support.google.com/webmasters/answer/7576553) for verified properties when provided. Compare impressions and clicks separately for the same cohort before and after. Label third-party estimates and any reported figures with their source, date, and scope. If public evidence contains no traffic series, leave traffic unknown. Use [Google Trends](https://support.google.com/trends/answer/4365533) as a relative demand check for a category term and the brand in the same view, and use dated search observations as visibility snapshots. Keep these series in their own units and leave sparse or suppressed values visible.
- **Page history.** Use [Wayback Machine captures](https://archivesupport.zendesk.com/hc/en-us/articles/360004651732-Using-The-Wayback-Machine), public release notes, and current pages to bound when a relevant change became visible. Open the archived page and confirm the content itself. The first working capture gives a latest-known date by which a page or feature existed. An earlier successful capture can tighten the range when it shows the old state.
- **Backlinks.** Find candidates by searching quoted titles, names of distinctive resources, and exact URLs. Verify links in the referring page or its archive. Record the source page, resolved target URL, surrounding text, link attribute if visible, and first known observation. Deduplicate by referring site for counts while retaining source URLs. Classify a text-only reference as a mention. [Common Crawl's web graphs](https://commoncrawl.org/web-graphs) can add candidate domains when available. Verify at page level before claiming a link to a specific URL. Report coverage as a sample.
- **AI answer visibility.** Use the same neutral questions in fresh conversations with web search enabled on the chosen surface. Repeat each question twice, keeping wording, language, and market fixed where possible. Log the provider, model if visible, date, locale if known, exact prompt, product mention or recommendation, and exact citations. Open citations and mark whether each supports the recommendation. Count direct target citations and external sources separately. Report fractions with denominators per surface and keep unavailable runs separate. Use transcripts the user supplies when direct tests are unavailable. Each run is a snapshot of the answer shown under those conditions.

## Challenge the timeline

For each candidate explanation, write the mechanism, the expected movement, one competing explanation, and an observation that would change the conclusion. Check dates first. A link observed after a rise can support an explanation only if earlier evidence places the link before the rise. Check scope next. A sitewide brand spike with flat non-brand results on the changed pages supports a demand explanation more than a page-level ranking gain. Look for sitewide redesigns, similar movement in comparison pages, search updates, and seasonality where relevant. Shared timing and repeated coverage of the same event count as a single line of evidence.

Use one of four statuses for each explanation:

- **Supported:** timing, a plausible mechanism, and independently corroborated movement fit, and the comparison helps rule out a common alternative. Describe the remaining uncertainty.
- **Plausible:** an observation fits and the outcome, date order, or comparison remains incomplete.
- **Contradicted:** a reliable observation breaks the proposed mechanism or timing.
- **Unknown:** the necessary observation is missing or cannot be compared.

When the only observed outcome is one kind of visibility, name it in the finding. If two backlink sources refer to the same page launch, they can corroborate discovery, while historical click data is still needed for a claim about clicks. Report competing explanations alongside the leading one.

## Deliver a research brief

Write a Markdown brief with the scope and selection method, a dated timeline with evidence IDs, a backlink sample, the AI answer check, and the status of each attribution claim. Include a link or artifact reference for every finding so the reader can verify it. Close with the smallest experiment the user's site could run. Name the change, comparison, baseline, outcome, review date, and result that would disconfirm the hypothesis. Cite [SEO Audit Checklist](../seo-audit-checklist) when the reader also needs a current technical audit.

See the [worked example](examples/route-card-timeline.md) and [reusable ledger](examples/evidence-ledger.csv). The example is fictional. The original inspiration is [Treg's Reverse Engineer SEO skill](https://github.com/superdesigndev/treg/tree/main/skills/rea-seo).
