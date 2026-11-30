# Financial Document Intelligence

**Status: [published browser demonstration](https://nishant-mittal-finance-tech.pages.dev/#documents).** Current verification is recorded in [validation](../../docs/VALIDATION.md).

## Finance problem

Financial filings contain figures, reporting contexts and narrative evidence that must be structured without losing their source or silently resolving ambiguity.

## Implemented demonstration

Follow Source → Mapped facts → Checks → Output, starting with Alphabet Inc.'s public filing. Filter its 14 retained debt series, inspect principal/rate/maturity field mappings and follow original SEC links. The package contains 42 source-linked fields from the retained 10 November 2026 review of the 6 November 2025 Form 8-K.

The retained benchmark matched 14 series and two per-currency offering totals. Overall status remains partial because four physical PDF pages retain alternative certificate amounts. This is a bounded filing benchmark, not an exhaustive accuracy claim.

The Meta comparison links annual filing and earnings-release observations of FY2025 revenue. Switching to Q4 demonstrates why different reporting periods are kept separate. This reference was manually compiled on 29 November 2026; it is not a recorded Meta AI extraction run.

## Skills and contribution

Financial schema mapping, source traceability, reporting-context validation and exception analysis. Contribution covers finance requirements, source-field definitions, model configuration and validation design, with AI-assisted implementation.

## Evidence and limits

See the [evidence inventory](../../docs/EVIDENCE_INVENTORY.md). Source values, normalized descriptions and newly selected literal excerpts are distinguished. This browser example displays saved results; it performs no fresh extraction. A separate source-selection option opens the manually prepared Meta comparison without presenting it as the Alphabet extraction journey. The common interface supports system, light and dark appearance.
