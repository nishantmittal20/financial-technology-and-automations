# Financial Technology and Automations

Nishant Mittal's independent portfolio for finance systems, transformation and AI automation roles. Three browser tools connect public financial disclosures to inspectable outputs and working controls.

**[Open the live portfolio](https://nishant-mittal-finance-tech.pages.dev)** · [Source code](https://github.com/nishantmittal20/financial-technology-and-automations)

Published on Cloudflare Pages on 1 December 2026. No installation or sign-in is required.

[![Portfolio checks](https://github.com/nishantmittal20/financial-technology-and-automations/actions/workflows/check.yml/badge.svg)](https://github.com/nishantmittal20/financial-technology-and-automations/actions/workflows/check.yml)

## Explore the work

| Tool | Input to output journey | What to inspect |
| --- | --- | --- |
| [Financial Document Intelligence](https://nishant-mittal-finance-tech.pages.dev/#documents) | Public debt filing → mapped financial fields → source checks → evidence download | 14 debt series, 42 cited fields and explicit unresolved exceptions |
| [Agents for Financial Research and Reporting](https://nishant-mittal-finance-tech.pages.dev/#research) | Defined finance question → reviewed disclosures → calculations → cited financial brief | Meta annual/quarterly context, source consistency, formulas and HTML/CSV outputs |
| [Financial Workflow Automation and Controls](https://nishant-mittal-finance-tech.pages.dev/#controls) | Source register → working revision → reconciliation → review → current output | Exact-cent changes, invalidated approvals, immutable snapshots and source-linked revision history |

The homepage places Dashboard & Tools beside Agent Chat workspace, with matching pane heights on desktop. BoardUI skeletons reserve the chat and tool layouts while their code loads on demand. Six authored conversations guide visitors through the examples, with citations and real local downloads. These are guided interface examples, not verbatim model transcripts. Chats open at their latest response. The Ask Agent composer keeps its empty hint separate from editable text. A compact Guided demo label identifies the execution mode; sending a draft explains the available sources and downloads. Dark appearance is the default; Light and System choices are available.

Desktop screens above 1000 CSS pixels use a compact 67% interface scale at the browser's normal 100% zoom, across all tools and the chat workspace. Native CSS anchors keep dropdowns attached to their triggers through scaling, scrolling and viewport-edge flips. Narrow screens retain their original readable scale. Older browsers without anchor positioning also retain the full readable scale with React Aria positioning. Browser zoom remains available.

## Evidence and execution

Alphabet Inc. and Meta Platforms, Inc. are the final demonstration issuers for this release. The [evidence inventory](docs/EVIDENCE_INVENTORY.md) and [Meta review](docs/META_EVIDENCE_REVIEW.md) retain the source scope, dates and qualifications.

- **Saved extraction:** the Alphabet Inc. 6 November 2025 Form 8-K pilot, reviewed on 10 November 2026. The partial outcome and unresolved certificate alternatives remain visible.
- **Recorded API workflow:** five sanitized genuine OpenAI request summaries, separate from newly authored reporting. Request completion is not financial acceptance; usage is not a current price estimate.
- **Reviewed research:** nine selected Meta observations prepared on 1 December 2026, with browser calculations and authored analysis. The earlier 29 November source comparison keeps its original date. No historical Meta model run is claimed.
- **Browser controls:** real reconciliation, review gates, revision tracking and downloads. Browser reviews are demonstration decisions, not authenticated corporate approvals.

Fresh inference, multi-model routing and visitor uploads are disabled. The illustrative OpenAI/Claude/Gemini handoff is clearly labelled. Hugging Face lifecycle evidence is historical; a reviewed GPU inference result is not included. No provider key, account or database is needed to use the tools. Working copies and chat drafts reset on refresh; downloads can be retained locally. Only appearance preferences persist in browser storage.

## Run locally

Use Node.js 24 and npm:

~~~sh
npm ci
npm run dev
~~~

Open the address printed by Vite. Local views use these URL fragments:

- `#home` — Dashboard & Tools and Agent Chat workspace
- `#documents` — document-to-evidence journey
- `#research` — cited Meta financial brief and source/context checks
- `#research/recorded` — retained Alphabet API workflow
- `#controls` — working register, reconciliation, review, output and revision history
- `#evidence` — Validations & Workflows

The earlier `#engineering` fragment remains an alias. No installation or sign-in will be needed for visitors to the deployed site.

## Check and deploy

~~~sh
npm test
npm run build
npm run test:browser
npm run deploy:check
~~~

Browser tests build the production assets and start an isolated static preview on port 4173. Local checks use Microsoft Edge; CI uses Playwright Chromium on Ubuntu. See the [validation record](docs/VALIDATION.md) for observed results and verification limits; a workflow file alone is not evidence of a completed hosted CI run.

Cloudflare Pages serves the built `dist/` directory without an application server. The pinned Wrangler CLI is a development dependency. After account sign-in, `npm run deploy` builds and publishes the static site. `npm run deploy:check` validates the build, Pages configuration, headers and evidence assets without publishing. [Release instructions](docs/RELEASE.md) record the verification sequence. The repository contains no deployment credentials or automatic production-deploy workflow.

[`main`](https://github.com/nishantmittal20/financial-technology-and-automations/tree/main) carries the reviewed release. [`codex/initial-public-release`](https://github.com/nishantmittal20/financial-technology-and-automations/tree/codex/initial-public-release) preserves the initial publication snapshot; future development branches use `codex/` names. Keep `.local/`, credentials, generated builds and test artifacts out of Git. Earlier private repositories and their history remain separate. Detailed case-study write-ups are available under [case-studies](case-studies/).

## Contribution and scope

This is independent portfolio work, separate from employment or client delivery. Nishant defined finance requirements, source-field mappings, workflow controls and expected validation outcomes. Evidence preparation and implementation are substantially AI-assisted.

React, TypeScript, Vite, Tailwind CSS and selected BoardUI Free components form the interface. Third-party notices for BoardUI, Inter and Remix icons are retained under [licenses](licenses/) and in the public assets. Remix icons are functional UI elements; the NM identity mark is separate.

The examples establish bounded functionality, not general financial accuracy or whole-product acceptance. The standalone Three-Statement Financial Model is excluded.
