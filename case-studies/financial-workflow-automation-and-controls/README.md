# Financial Workflow Automation and Controls

**Status: [published source-to-output control demonstration](https://nishant-mittal-finance-tech.pages.dev/#controls).** Current verification is recorded in [validation](../../docs/VALIDATION.md).

## Finance problem

Financial outputs need review decisions, traceable inputs and explicit handling when source data or assumptions change.

## Implemented demonstration

Edit a draft issuance principal, then apply it to the working revision and recompute separate EUR/USD totals using integer-cent arithmetic. Currency reconciliation and explicit review gate snapshot creation. Changes invalidate previous approvals and prevent downloading an out-of-date snapshot.

Restore source inputs, re-review both currencies and create a new snapshot to make a current JSON download available. These are genuine browser calculations and controls, with no server write. Unapplied or invalid drafts block review and output actions until applied or discarded. Discarding a draft leaves the applied revision and its reviews intact; changing the applied amount revokes those reviews.

Inspect the selected source citation or the full working register to compare original and applied amounts. Applied revision history records source loading, amount changes, review/revocation, restoration and snapshot capture. It excludes draft keystrokes. A snapshot retains copies of all 14 applied inputs and the review decisions at capture.

The current export includes original and applied values, per-input citations, separate currency totals, review decisions and session revision history. These browser review actions are demonstration decisions, not authenticated corporate approvals. The original filing's certificate ambiguity remains unresolved.

## Skills and contribution

Reconciliation, review workflow design, revision tracking, output freshness and control testing. Contribution covers finance control requirements and expected outcomes. This portfolio example was newly implemented with AI coding assistance; it is separate from the retained historical extraction.

## Limits

Working-copy changes reset on refresh unless a snapshot is explicitly downloaded. The controls cover issuance-principal totals; they do not resolve the filing's certificate alternatives or establish whole-product acceptance. The [evidence inventory](../../docs/EVIDENCE_INVENTORY.md) records the public inputs.

The standalone Three-Statement Financial Model is excluded.
