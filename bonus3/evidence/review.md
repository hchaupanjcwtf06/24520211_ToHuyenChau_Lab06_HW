<!-- bonus03-review -->
## Read-only preview review

PR #1 · source `20d90790917c13767b804fc01b7dd3bea4262886`

| Severity | Finding | Evidence | Route / file | Baseline | Remediation |
|---|---|---|---|---|---|
| high | Ensure buttons have discernible text | button \| &lt;button type="button" data-review-control=""&gt;&lt;span aria-hidden="true"&gt;+&lt;/span&gt;&lt;/button&gt; | bonus3/preview/index.html | New relative to this measured baseline | Give the control a visible accessible name or an accurate aria-label. |

Measured LCP: candidate 76 ms; baseline 84 ms.
Measured INP: candidate unavailable; baseline unavailable.
Single samples are diagnostic. An unavailable metric is not zero and supports no performance-regression conclusion. Baseline is the fixed /baseline reference fixture, not a measured previous Git commit.

**Human maintainer sign-off is required before merging.**
- [ ] A maintainer reviewed the actual evidence and approved the changes.

This bot has no merge or source-write tool. It does not approve its own review.
