# Research and Reporting workflow plan

Prepared 1 December 2026. The bounded workflow below is now implemented locally at #research; the genuine Alphabet requests are separately available at #research/recorded. See the [Meta evidence review](META_EVIDENCE_REVIEW.md) and [validation record](VALIDATION.md) for the selected inputs and checks. The accepted homepage remains the foundation, with sections named **Dashboard & Tools**, **Validations & Workflows** and **Agent Chat workspace**.

Owner direction, 1 December 2026: Alphabet Inc. and Meta are the final demonstration issuers. After the Meta checkpoint, complete implementation and prepare the clean public GitHub repository, Cloudflare site and résumé links. Do not expand sourcing to more issuers. Publication readiness and the remaining Workflow Controls depth are separate from this research implementation.

## Finance question and deliverable

Build the second tool around a bounded question: **How did Meta Platforms, Inc.'s revenue and operating profitability change from FY2024 to FY2025, and how does Q4 2025 fit the annual revenue context?**

The recruiter should inspect the inputs, follow the analysis, check a conclusion against its source and download a concise financial brief. This makes Research and Reporting a distinct experience alongside Document Intelligence and Workflow Automation and Controls.

The first deliverable is a one-page brief with three cited findings, an annual comparison table, one restrained chart, calculation details and material qualifications. It is historical financial analysis of specified periods, not a current-company update or investment recommendation.

## Evidence available and evidence to prepare

| Material | Current position | Planned use |
| --- | --- | --- |
| Meta FY2025 Form 10-K | Reviewed manual reference includes FY2025 revenue of USD 200,966 million | Annual financial statement anchor |
| Meta Q4 and FY2025 earnings release, 28 January 2026 | Reviewed annual revenue of USD 200,966 million and Q4 revenue of USD 59,893 million | Same-period consistency check and separate quarterly context |
| FY2024 revenue; FY2024 and FY2025 operating income | Additional cells checked in both primary disclosures on 1 December 2026 | Reviewed inputs for revenue growth, annual margins and margin change |
| Five retained Alphabet OpenAI request summaries | Genuine historical extraction workflow, already inspectable | Preserve as separate API/orchestration evidence; do not attribute the proposed Meta report to those runs |

Primary sources: [Meta 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1326801/000162828026003942/meta-20251231.htm) and [Meta Q4 and Full Year 2025 results](https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Fourth-Quarter-and-Full-Year-2025-Results/). Current selection and review dates are recorded in the [evidence inventory](EVIDENCE_INVENTORY.md).

Two publications by the same issuer establish disclosure consistency, not independent confirmation. Review the additional observations in both documents where available; a missing value remains missing. Capture source-supported explanations only if their exact passage supports the finding. Do not infer causes from changes alone.

## Recruiter journey

| Step | Visible interaction | Result and skill demonstrated |
| --- | --- | --- |
| Question | Open the Research and Reporting tool; see the fixed research question and period scope | Finance problem framing |
| Sources | Select either public disclosure and a financial observation | Issuer, period, units, original passage and table locator appear together |
| Analysis | Select a finding or comparison row | Underlying observations, formula and cited support become inspectable |
| Checks | Inspect context agreement and any exception | Source reconciliation, period discipline and bounded acceptance |
| Report | Preview and download the brief or its supporting table | A reusable reporting deliverable with traceable evidence |

The main tool should open on the concise report and comparison, with direct access to inputs and checks. Do not require a recruiter to read a long chat to reach the work. The homepage Agent Chat workspace offers an authored guided example and links into this tool; it does not replace it.

## Analysis and controls

- Identify every observation by issuer, metric, period, currency, unit, consolidation scope and accounting basis. Retain the literal source value separately from normalized display values.
- Compare annual revenue across documents only when those identities agree. Keep Q4 separate; never add it to annual revenue or count the repeated annual disclosure twice.
- Calculate annual revenue growth as `(FY2025 / FY2024 − 1) × 100`; calculate each annual operating margin as `operating income / revenue × 100`; show margin change in percentage points. Require reviewed inputs and a valid nonzero denominator.
- Q4 revenue share may be shown as `Q4 / FY2025 × 100`, explicitly a share of that year, not annual growth or a forecast. Explain the nested periods beside the chart.
- Preserve full calculation precision internally and disclose presentation rounding. Do not reconstruct income statement rows or explain discrepancies with balancing plugs.
- Classify each finding as supported, qualified or unresolved using stated checks. A source discrepancy must remain visible; no aggregate accuracy score or automatic financial acceptance.
- Drive the screen and downloads from the same reviewed dataset. Each exported finding carries source references, input identities and any qualification; unsupported inputs block the affected calculation and require a visibly incomplete report.

## Task orchestration and execution labels

Show a compact task list: define scope → collect reviewed observations → reconcile context → compute → review findings → assemble report. Each task exposes its inputs, output and checks on demand. These are inspectable prepared stages, without fake progress, simulated typing or a replay that suggests fresh processing.

The Meta observations remain manually reviewed reference data. Calculations run genuinely in the browser; narrative is authored and reviewed. Preserve the recorded Alphabet model requests in their own evidence view. Do not invent a Meta model transcript, assign this report to OpenAI/Claude/Gemini, or claim multi-model orchestration. A future recorded AI contribution would need a separately reviewed input, model, dated run, output and validation record before being presented as execution evidence.

## Interface and implementation boundaries

Retain the approved neutral dark default, Light/System choices, compact navigation and latest-message chat position. Reuse existing BoardUI buttons, selectors and disclosures. Keep labels and guidance only where they explain an action, calculation or material qualification. Citations stay textual and accessible; icons supplement actions rather than hiding meaning.

Use one main content flow with a contextual source area on wide screens and an accessible source disclosure on narrow screens. Avoid multiple nested scroll areas, a new history sidebar or repeated status badges. Charts supplement an accessible comparison table. No new runtime package is required by this plan.

Offer a browser-generated HTML brief and CSV observation table, with source links and preparation date in both. HTML can use the browser's print facility; a PDF generation service is unnecessary. No uploads, visitor prompts, server storage, fresh model calls or provider spend are needed.

## Development sequence and acceptance

1. **Evidence checkpoint:** review the additional annual table cells; retain precise locators, short supporting excerpts and review dates. Finalize the finding set only after the inputs support it.
2. **Analysis checkpoint:** prepare the comparison and authored brief; verify growth, margins, period distinctions and citations against the reviewed values. Separate facts, calculations and interpretations.
3. **Tool checkpoint:** implement the source-to-report interactions and real downloads; connect the existing homepage sample without changing the accepted homepage structure.
4. **Verification checkpoint:** check meaningful calculations and missing/mismatched inputs; verify citation selection and exported contents; review desktop/mobile, both themes, keyboard access, contrast and overflow. Confirm no provider requests occur. Run one Ponytail simplicity review after the substantial implementation, separately from correctness and accessibility review.

Completion requires a recruiter to reach a finding, inspect its original evidence, understand a calculation or qualification, and download the same reviewed report without sign-in. The existing five request-summary cards alone do not satisfy this checkpoint. Update the validation record only after the relevant checks pass.

The evidence and local implementation sequence above has been completed for the bounded Meta example. Publication follows completion and review of the remaining agreed tool scope; no live inference, database work or private-source copying was needed for this checkpoint.
