# Motion and BoardUI Refinement Plan

## Loading-state follow-up — 4 December 2026

The chat's lazy-code boundary now uses the actual BoardUI Free `Skeleton` and `SkeletonText` components plus their matching sheen CSS from the same pinned revision, `c87984b6bb7cb691a1cd560e9ae2a75a7ffb6c89`. Existing MIT notices cover these source files. No package or provider integration was added. The fallback reserves the finished pane's geometry, hides decorative placeholders from assistive technology and marks the named region busy. Reduced motion removes the sheen sweep. The other tools render local data synchronously, so they do not introduce artificial loading states. Financial pending-review and invalid-input messages remain meaningful feedback.

Recorded 30 November 2026. **Approved and implemented locally.** The owner approved this plan with “Approved, Implement.” V1 remains the retained comparison checkpoint. Current verification is recorded in [VALIDATION.md](VALIDATION.md).

## Intended result

Make the three prototype pages feel consistent and responsive while keeping financial evidence easy to read. Every interaction should show what was selected, what changed, what needs attention and what output is available.

Retain the concise V1 layout, citations, light/dark/system appearance and the rule: **supporting text appears only when needed to operate or interpret a feature.** Use motion to explain an interface change; keep financial values and source content stable.

This refinement concerns the shared interface and the existing demonstrations. Broader research/reporting, fuller finance workflows and GPU evidence remain separate development checkpoints.

## Current coverage and remaining components

The inventory below compares the local source with BoardUI Free at revision c87984b6bb7cb691a1cd560e9ae2a75a7ffb6c89. “Missing” describes integration into this portfolio, not a missing BoardUI feature. Proposed additions require dependency and licence review when implemented.

| Surface | Current implementation | Planned treatment | Priority |
| --- | --- | --- | --- |
| Buttons and download actions | BoardUI Button and ButtonLink, including press motion | Keep; align hover, press, focus, disabled and icon spacing across every action. Shorten the existing 220 ms press / 420 ms return where appropriate. | P0 |
| Source, currency, series and appearance selectors | BoardUI Select through Choice | Keep; check long selected labels, popover width, keyboard selection, dismissal and trigger feedback. Preserve system appearance. | P0 |
| Financial field tabs | BoardUI Tabs | Keep the existing indicator and contrast correction; align active, hover and keyboard states with journey navigation. | P0 |
| Principal input | Native input with custom label/help/error treatment | Adopt BoardUI TextField, InputBase and the required hint/error primitives. Keep string input, decimal keyboard and the existing exact-money parser. | P1 |
| Debt-series search | Native search input in a custom shell | Use BoardUI SearchField if its dependencies are justified. Otherwise compose actual InputBase with a search icon and clear action. Local filtering has no loading state. | P1 |
| Currency review checkboxes | Native checkboxes with custom layout | Adopt BoardUI Checkbox. Preserve controlled boolean state, disabled-on-mismatch behaviour and explicit review wording. | P1 |
| Partial, mismatch, review and freshness labels | Custom badge CSS | Adopt BoardUI Chip selectively for meaningful states. Keep source mode as one concise icon/text disclosure. Remove redundant chips instead of multiplying them. | P1 |
| Contribution, topic dispositions and remaining scope | Native details/summary | Adopt BoardUI Accordion for consistent triggers and expansion. Use compact styling; critical warnings remain visible outside disclosures. | P1 |
| Debt records table | Semantic native table with selectable buttons | Evaluate BoardUI’s lightweight Table primitives against existing selection, headers and narrow-screen behaviour. Keep the native table if migration adds grid complexity without improving inspection; align its tokens either way. | P1 evaluation |
| Journey and recorded-stage navigation | Custom buttons with current/pressed states | Apply consistent BoardUI button/state tokens while retaining navigation semantics. A selected stage means “viewing”, not newly executed or financially accepted. | P1 |
| Inline messages and exceptions | Custom status area, error/warning text and scope panels | Consolidate semantic spacing, icon and text treatment. Retain persistent inline feedback for invalid inputs, stale output and required reviews. | P1 |
| No search results | Plain message and count | Add a clear-search/reset-filters recovery action using existing controls; preserve the count and useful empty-state text. | P1 |
| Source and action hints | Visible links and accessible labels | Add BoardUI Tooltip only for genuinely abbreviated controls or metadata needing optional explanation. Essential instructions and warnings remain visible. | P2 conditional |
| Header, cards and page hierarchy | Semantic links, articles and portfolio CSS | Align spacing, borders, radii, typography and focus states with the shared tokens. Keep the simple return link; add breadcrumbs only if navigation gains another meaningful level. | P0 |
| Toasts, drawers and modals | Not used | Add only for a concrete interaction that needs them. Inline feedback and the current source inspector cover the present workflows. | Deferred |

BoardUI’s Badge export is a compatibility name for Counter; **Chip is the relevant status-label primitive**. Do not substitute numeric counters for financial decision states.

Keep the current three-choice appearance control. The catalogued Theme Toggle describes manual light/dark switching and a reveal effect, which would not preserve the existing system preference without adaptation.

## Interactive state requirements

The following state requirements form the implementation acceptance checklist. The scoped verification record distinguishes tested behaviour from remaining owner/device review.

| Moment | Required visible state and action |
| --- | --- |
| Hover, press and keyboard focus | Distinct affordances on actionable controls. Selected rows/stages stay distinguishable while hovered. Focus is visible immediately; touch does not depend on hover. |
| Search or currency changes | Update results and the count immediately. Show a matching selected record or the existing empty inspector state; do not leave evidence from a hidden record appearing current. |
| Editing a principal | Distinguish a draft from the applied working revision. A pending edit shows “Unapplied change” near Apply; provide a way to discard it. Recommend blocking snapshot creation/download while the visible draft is unapplied, including invalid drafts. Applying a changed valid value advances the revision; typing alone does not. |
| Invalid principal | Associate specific error text with the field. Preserve the entered value. Do not communicate an error through colour alone or show a generic success-style status message. |
| Reconciliation mismatch | Keep the currency, exact difference and correction action visible. Disable its review immediately. No transient animation may briefly expose an enabled export. |
| Review and snapshot creation | Show the explicit review decision, current revision and output availability. Revoke reviews and stale output synchronously when applied inputs change. |
| Restoring source inputs | Confirm the restored working revision inline and keep the requirement to review again. Avoid adding a confirmation modal to this reversible demonstration. |
| Download | Provide immediate press feedback. For browser-triggered file downloads, say “Download requested”; do not claim a file was saved or a server operation completed. |
| Changing a recorded stage | Show the selected stage and its retained evidence. Keep “recorded” mode and request success separate from financial acceptance. No simulated processing timeline. |
| Appearance change | Apply the selected theme immediately, including focus, menus, fields and status colours. Preserve the initial-load preference handling. |
| Opening details | Expand optional material near its trigger, with an expanded state and valid heading structure. Keep unresolved certificate choices and benchmark scope easy to reach. |

## Motion recipes

Use the existing BoardUI duration foundation: 150 ms button/input feedback, 150 ms menu surface and 200 ms tab indicator. Extend it with a small shared set of motion tokens rather than parallel per-page values. Proposed additional curves are strong ease-out cubic-bezier(0.23, 1, 0.32, 1) for entrances and ease-in-out cubic-bezier(0.77, 0, 0.175, 1) for a moving indicator.

The following six recipes are the full initial motion scope. Exact timing remains subject to feel-checks at normal speed.

| Location and frequency | Purpose | Planned recipe |
| --- | --- | --- |
| Buttons and clear/reset actions; frequent | Feedback | Retain restrained BoardUI colour feedback at 150 ms ease. For pointer presses, use scale 0.98, 120 ms press and 150 ms return with the strong ease-out curve. Keep hit areas fixed and disabled controls still. |
| Select popovers; occasional | Spatial consistency | Keep the existing anchored 150 ms surface entrance/exit and chevron state. Review the current blur/scale before adding anything; prefer opacity 0→1 with scale 0.98→1 from the trigger edge. Do not layer a second entrance over BoardUI’s own animation. |
| Journey/field selection; frequent | State indication | Retain one indicator transition, at most the existing 200 ms with the shared ease-in-out curve. Change the selected state and evidence immediately; no sliding page, text crossfade or delayed focus. |
| Contribution and scope accordions; occasional | State indication | BoardUI Disclosure expansion with measured height and chevron rotation over 200 ms using strong ease-out. Override its default 300 ms blur treatment for this text-heavy portfolio; citations remain sharp. |
| Newly changed inline feedback; occasional | Feedback | A single 150 ms opacity introduction for a noncritical confirmation, with no positional movement. Keep it available inline. Invalid, mismatch and stale states appear immediately and persist until resolved. |
| Cards and custom navigation affordances; occasional/frequent | Feedback | Border/background feedback at 150 ms ease, with hover restricted to devices supporting hover. No card tilt, lift, cursor tracking or repeated entrance animation. Preserve link and button focus as the interaction target. |

For keyboard activation, reduced motion and rapid repeated selection, prioritise immediate state, focus and legibility. Keyboard-triggered transforms and panel travel are omitted. Keep the existing reduced-motion policy of disabling nonessential animation and smooth scrolling; do not weaken it merely to match an upstream decorative recipe.

Theme changes, table filtering, source text and numerical values remain instantaneous. Financial totals do not count up, roll, shimmer or tween through intermediate values. Saved results receive no artificial processing delay, spinner, streaming text or progress bar. The later owner-requested BoardUI skeletons cover genuine chat and tool code-loading boundaries only; cached routes and calculations remain immediate. Source previews and partial outcomes receive no celebration effects.

## Design language checklist

- Use one semantic palette for canvas, surfaces, borders, selected items, focus, information, warnings, errors and scoped success. Check every newly adopted BoardUI component in both themes.
- Keep regular labels and task-critical states readable, generally at least 14 px, with body content at least 16 px. Reserve smaller text for secondary metadata.
- Align field heights, label gaps, icon sizes, radii and horizontal padding across native compositions and BoardUI controls. Allow long debt-series names to remain understandable on narrow screens.
- Keep Remix icons as the functional icon family. Pair meaningful financial states with short visible text and an icon; colour alone is insufficient.
- Maintain button hierarchy: one clear primary action per work area, secondary source/download actions where appropriate, and quiet optional disclosures.
- Keep citations, page locators, field IDs and financial data stable during selection. Animate a control affordance rather than moving the evidence being read.
- Use a shared inline status treatment rather than a competing global notification system. BoardUI Notification imports motion/react and other components; its full stack is deferred for the current needs.
- Preserve semantic tables, proper labels, current/selected/expanded states and focus order when substituting components.

## Implementation sequence

1. **Foundation and state specification.** Inventory all default/hover/pressed/focus/disabled/invalid/selected/expanded states. Agree the shared timing and semantic tokens; identify the dependency closure for the chosen Free components.
2. **Fields and review controls.** Adopt the input/search foundation and Checkbox first. Implement draft/error/disabled feedback and verify exact-money behaviour before adding visual transitions.
3. **Status and disclosure consistency.** Integrate Chip and Accordion where useful; improve empty-result recovery, long-label handling and the table/journey state treatment.
4. **Motion pass.** Apply the six bounded recipes, keeping existing BoardUI motion where it already fits. Inspect fast toggling and interrupted expansion; avoid animation queues and duplicate content.
5. **Verification and owner review.** Capture representative states in both appearances and at desktop, mobile and short-height sizes. Present the refined interface with the remaining research/workflow scope still explicit.

No new motion package is selected for this plan. Prefer CSS transitions and the already adopted React Aria foundation. Any later component needing a new runtime dependency must justify the added weight against the current bundle advisory.

## Acceptance checks

- The same control states look and behave consistently across all three prototype pages.
- Search clear/reset, no-match recovery, long selectors, accordion expansion and keyboard use work without clipped actions or lost focus.
- A pending draft cannot be mistaken for the applied financial revision; invalid inputs have accessible, specific feedback.
- One-cent differences, separate currency totals, explicit review, revision invalidation and blocked stale downloads retain their current guarantees.
- Hover effects do not become stuck on touch. Focus, pressing and selection remain visible in light/dark/system appearance.
- Reduced motion removes spatial effects; rapid repeated interactions produce the latest selected state without waiting for an animation.
- No saved result appears to be freshly processed; no completion animation implies that a partial financial result was fully accepted.
- Re-run the relevant unit/browser checks, accessibility scans and build after implementation. Add targeted state assertions; avoid tests that merely mirror CSS values.
- Compare bundle output with the V1 advisory and inspect animation performance on the actual pages. Record visual acceptance separately from automated checks.
- Run one Ponytail simplicity review after the substantial implementation checkpoint, separate from correctness, accessibility and performance review.

The subsequent implementation follows the owner’s approval. It changes local interface code and focused browser checks; package dependencies, evidence, hosting and providers remain unchanged.

## References

- [BoardUI Free source and licence](https://github.com/BoardUI/boardui/tree/c87984b6bb7cb691a1cd560e9ae2a75a7ffb6c89) — reviewed pinned source; existing MIT notice remains applicable to selected components.
- [Input](https://github.com/BoardUI/boardui/blob/c87984b6bb7cb691a1cd560e9ae2a75a7ffb6c89/components/base/input/input.tsx), [SearchField](https://github.com/BoardUI/boardui/blob/c87984b6bb7cb691a1cd560e9ae2a75a7ffb6c89/components/base/search-field/search-field.tsx), [Checkbox](https://github.com/BoardUI/boardui/blob/c87984b6bb7cb691a1cd560e9ae2a75a7ffb6c89/components/base/checkbox/checkbox.tsx), [Chip](https://github.com/BoardUI/boardui/blob/c87984b6bb7cb691a1cd560e9ae2a75a7ffb6c89/components/base/badges/chip.tsx), [Accordion](https://github.com/BoardUI/boardui/blob/c87984b6bb7cb691a1cd560e9ae2a75a7ffb6c89/components/base/accordion/accordion.tsx) and [Table](https://github.com/BoardUI/boardui/blob/c87984b6bb7cb691a1cd560e9ae2a75a7ffb6c89/components/base/table/table.tsx) — component candidates, not yet installed.
- [Notification source](https://github.com/BoardUI/boardui/blob/c87984b6bb7cb691a1cd560e9ae2a75a7ffb6c89/components/base/notification/notification.tsx) — dependency consideration for deferring the full notification stack.
- [Emil Kowalski animation opportunity guidance](https://github.com/emilkowalski/skills/blob/main/skills/find-animation-opportunities/SKILL.md) — frequency, purpose, timing and restraint used as reference; project accessibility rules take precedence.
- [V1 refinement](PROTOTYPE_REFINEMENT_V1.md) and [existing validation](VALIDATION.md) — completed baseline and its limits; these prior test results are not new motion-pass verification.

## Implementation disposition

Adopted BoardUI TextField/InputBase, hint/error composition, Checkbox/glyph, Chip and Accordion from the pinned Free source. Search uses the real TextField/InputBase composition with a labelled clear action and reset-filters recovery, avoiding the full SearchField loading/template dependency path.

The semantic native table is retained: the inspected BoardUI Table adds React Aria collection/grid behaviour and scoped styling without a demonstrated gain for these fourteen records with existing inspection buttons. It uses the shared palette, focus and row states. Tooltips, breadcrumbs, notification/toast stacks and additional motion packages remain unnecessary for the current visible controls. The three-choice appearance selector remains intact.

The six motion treatments use CSS and existing component state: pointer press feedback, restrained anchored menus, one field-tab indicator, measured accordion expansion without text blur/travel, a brief confirmation fade, and colour/border feedback. Keyboard and reduced-motion interactions suppress spatial effects. Drafts, errors, financial values, review revocation and stale-output blocking update immediately.

The draft UI blocks series switching, review, snapshot creation and download until the amount is applied or discarded. Numerically equivalent formatting does not create a false draft; discarding preserves the applied revision and its valid reviews. Applying a changed amount clears reviews. Download feedback confirms a request rather than a completed file save.

External publication and the broader research/workflow prototypes remain separate work.

## Subsequent owner direction on 1 December 2026

The later Tools/example-workflow checkpoint supersedes the older default and layout: neutral charcoal dark is now the default, explicit Light/System preferences remain supported, the footer/Approach page are removed, and a functional Evidence hub replaces the text-heavy engineering view. The compact example workspace uses one selector and a single conversation scroller; examples open at their latest response. See VALIDATION.md for the current result.

## Skeletons and anchored selectors — 4 December 2026

The owner requested BoardUI loading placeholders across relevant screens. Chat, document intelligence, research, controls, recorded workflows and validations load on demand, with Skeleton/SkeletonText compositions shaped for their content. Named busy regions expose loading without fake controls, invented financial progress or minimum display timers. Finished screens restore heading focus while retaining navigation away from a pending view. Skeleton sheen respects reduced motion.

The shared selector assigns a unique browser anchor to each trigger and its portalled menu. Native edge flipping keeps menus attached at compact desktop scale; React Aria still supplies selection, keyboard handling and dismissal. Menus now open and close without motion to keep touch targets stationary and avoid interrupted exit transitions. This supersedes the earlier menu-animation recipe. Browsers without native anchor positioning retain full interface scale and React Aria placement. [CSS anchor positioning](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position-anchor) and [position fallbacks](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position-try-fallbacks) document the native behavior. No position observers or added runtime dependencies are used.
