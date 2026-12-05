# Local redesign verification

The redesign was built as a static export on codex/response-design. The original checkout retains its untracked Search Console document. No production release, external contact submission or payment was made.

| Check | Measured result |
| --- | --- |
| Production build and lint | Passed |
| Browser suite | 112 passed, four device-specific skips |
| Agent negotiation suite | 27 passed |
| Export verifier | 31 routes passed checks for links, anchors, metadata, structured data, FAQ parity, Markdown, sitemap and llms.txt |
| Local worker and origin | 98 public representation checks passed for HTML, Markdown, direct Markdown URLs and missing routes |
| Baseline comparison | Identical sets of 35 HTML files, including framework and error outputs |
| Responsive capture | 81 route/width combinations, each with a heading and zero horizontal overflow |
| Homepage runtime | Zero canvas or model-viewer elements and zero model or legacy product-study requests at all five widths |

Desktop and mobile coverage included navigation and focus restoration, technology anchors, workflow and Nexus selections, FAQ, profile contact downloads and scheduling, research citations, reduced motion and no-JavaScript behavior. The contact failure/retry test intercepted Formspree. An additional empty submission reported three invalid fields and sent zero requests. Stripe script failure and payment link fallback were exercised locally.

## Lighthouse mobile lab measurements

| Page | Performance | Accessibility | Largest contentful paint | Layout shift |
| --- | ---: | ---: | ---: | ---: |
| Baseline homepage | 89 | 100 | 3.4 s | 0.003 |
| Redesigned homepage | 92 | 100 | 3.4 s | 0 |
| Redesigned drone-AED research article | 95 | 100 | 2.9 s | 0.025 |

These are local lab runs. The homepage illustration remains the largest painted element and its measured LCP remains above 2.5 seconds. Field data, production CDN behavior and live payment settlement require a deployed release and real traffic. Axe checks for serious or critical issues passed on the representative routes in the browser suite. Automated checks do not establish full accessibility conformance.

## Review evidence

The adjacent before/after images show the homepage at desktop and mobile sizes. The route contact sheets cover the rendered desktop and mobile entry views, and viewport-checks.json records each checked route and width. The private marde-reference-study directory contains the individual route captures, reference captures and Lighthouse JSON reports.

The homepage uses only the approved neighborhood artwork. Interior technology stages are presented as accessible concept sequences. No additional generated product imagery was integrated. No application dependencies were added. The production hosting and deployment configuration is unchanged.
