# First prototype refinement — V1 plan

Recorded 30 November 2026 from the owner's review. **Start authorized by the owner after this plan and its text-to-icon mapping were reviewed.** This plan does not authorize publication, new provider calls, database changes or paid services.

## Intended recruiter experience

One website, **Financial Technology and Automations**, presenting Nishant Mittal's finance systems, transformation and AI automation skills through three distinct, usable prototypes. Each has its own direct link and a complete input → processing/decision → validation/review → output journey.

The prototypes draw on related independent work. They are not three independently developed products. The current shared-filing views are a first foundation, not the finished three-prototype experience.

The interface should reveal the engineering and financial reasoning through working interactions: how a source becomes structured information, why a check passes or fails, how an exception is handled, and how an output is produced. Repeated explanatory subtext and decorative badges should not carry that story.

## Owner feedback register

| Area | Feedback and required treatment | Current disposition |
| --- | --- | --- |
| Navigation | The home page has Case studies, Approach and Engineering evidence. The owner referred to the last item as engineering advice and reported it as not usable. Reproduce the failure in the owner's navigation context and repair its useful destination. | Reported issue; exact failure not yet reproduced. Existing automated navigation checks do not dismiss this feedback. |
| Source-list interaction | The figures can be inspected, but the associated bar/list navigation was reported as not fully usable. Check scrolling, selection, filters, keyboard access, focus and whether selected evidence remains easy to reach. | Reported issue; exact affected bar/control to identify during the next UI pass. |
| Repeated copy | Reduce repeated descriptions such as “inspect a figure…”, long contribution explanations, finance requirements/model configuration/validation lists and repeated captions under every statistic. | Planned content and hierarchy refinement. |
| Source evidence | Preserve original excerpts, physical PDF page numbers, mapped data and citations. They are central to the demonstration. | Retain and strengthen. |
| Benchmarks | Relate threshold/benchmark summaries to the actual data, checks and source evidence. Avoid a disconnected wall of counts and scope text. Preserve denominators and limitations. | Planned integration with evidence/validation. |
| Opening explanation | Move the useful “How to read this portfolio / Finance judgement, supported by evidence” idea near the beginning, in a concise form. | Planned opening hierarchy change. |
| Badges and icons | Remove redundant “saved / retained AI results / recorded / genuine run evidence / browser / recomputed controls” repetition. Use coherent icons where they improve recognition. Iconify was suggested as a candidate, not selected or installed. | Planned semantic/icon review. |
| BoardUI use | Existing dropdowns do not consistently use BoardUI. Review actual component usage across selectors, tabs, buttons, navigation and data inspection. Use appropriate BoardUI Free components rather than merely imitating their appearance. | Component inventory and targeted integration required. |
| Spacing and alignment | Address uneven spacing, gaps around icons, repeated-element alignment and inconsistent control dimensions. | Planned token-based visual pass. |
| Appearance | Dark mode is a foundation requirement. Support light, dark and system appearance across the whole experience. | Planned; not implemented. |

## Scope of refinement V1

### 1. Define the three journeys and simplify the entry page

Use a short introduction connecting finance judgement with source-supported automation. Keep three clear case-study entry points, each opening a distinct prototype page or dedicated routed screen. Avoid repeating the same evidence viewer under three names.

| Prototype | Input | What the recruiter inspects or does | Useful output |
| --- | --- | --- | --- |
| Financial Document Intelligence | Select a supported public filing/example | Follow source material into mapped facts, citations, validation and exceptions | An inspectable structured result and retained evidence download |
| Agents for Financial Research and Reporting | Select a research question and a reviewed public-source set | Inspect a genuine recorded task sequence, source-grounded findings, cross-source reasoning and recovery | A supported research/reporting result, beyond a list of extraction receipts |
| Financial Workflow Automation and Controls | Use provided financial inputs and review decisions | Exercise reconciliation, exception handling, review gates, revisions and output freshness | A controlled, useful downloadable output with traceable inputs and review state |

V1 establishes this structure and makes the current Document Intelligence journey coherent. The broader research/reporting evidence and fuller control workflow need their own bounded implementation/evidence checkpoints; a UI tidy-up alone must not mark them complete.

### 2. Reduce copy through hierarchy and progressive disclosure

- Put the purpose and the first useful action near the top.
- Keep source facts, meaningful checks and output actions prominent.
- Present skills/contribution concisely once per case, with optional deeper detail. Retain accurate AI-assisted attribution and the separation from employment.
- Attach benchmark and coverage detail to the relevant result/evidence. Keep partial status, unresolved certificate alternatives and scope visible where decisions depend on them.
- Remove repetition rather than reducing text to unreadably small sizes.

#### Supporting-text rule

**Include subtext only when it is required to demonstrate, operate or correctly interpret a feature. Do not attach descriptive subtext to every card, statistic, control or badge.**

Keep a short instruction if the next action would otherwise be unclear. Keep a qualification if it changes the meaning of a result. Remove text that merely repeats a heading, labels an obvious visual twice, restates the same mode or adds general praise. Do not replace every removed sentence with a decorative icon; sometimes the correct replacement is nothing.

#### Concrete text-to-icon and copy treatment

The icon names below describe their intended meaning, not a selected package or collection.

| Current text or element | Proposed treatment for V1 | Information that stays available |
| --- | --- | --- |
| Repeated “Saved evidence”, “Saved results”, “Retained AI results” | Document/archive icon with one short “Saved result” label at the prototype's entry; remove duplicate badges and repeated explanations. | Source/run date in the evidence details; clear disclosure that this is a saved result. |
| Repeated “Recorded workflow”, “Recorded”, “Genuine run evidence” | History/playback icon with one “Recorded run” label; remove the repeated footer legend and stage-by-stage mode subtext where identical. | Actual stage evidence and the fact that inspecting it does not trigger fresh processing. |
| Repeated “Browser calculations”, “Browser”, “Recomputed controls” | Calculator icon with one “Browser calculation” label. Place a brief explanation only where it helps someone understand a working control. | Whether the displayed result is actually recomputed, and whether a working copy is saved or temporary. |
| “Inspect a figure, its schema mapping and the original supporting disclosure” beneath an already clear evidence view | Remove the standing subtitle when the selectable records and source-inspector interaction explain the feature. Use a short first-use/empty-state instruction only if needed. | Clear selection, focus and source-inspection affordances. |
| Repeated “My contribution” paragraphs listing finance requirements, model configuration and validation design | Person/tools icon with a concise contribution summary and an expandable “Contribution” detail. Remove the repeated paragraph-sized panels. | Accurate authorship, finance/workflow responsibility and AI-assisted implementation disclosure. |
| Large repeated skills/badge blocks | Attach small consistent icons and short skill names to the workflow steps they demonstrate. Keep a concise case-level skills summary where useful. | Recruiter-readable skill names; meaningful skills must not become unexplained glyphs. |
| Long captions under “14 / 14”, “2 / 2” and similar counts | Check-circle icon with compact labels such as “14/14 series” and “2/2 totals”; reveal the check definition and scope with the related evidence. | The actual denominator, currency/context and limited benchmark scope. No invented accuracy percentage. |
| “4 pages / Certificate alternatives remain unresolved” | Warning icon with a short visible unresolved-state label, linked directly to the four page citations. | The unresolved issue remains visible and its financial meaning is not hidden in a tooltip alone. |
| Repeated “Public source” and “Retained evidence” badges | Use a source/document or archive icon where it helps identify an action or provenance. Remove duplicate decorative badges. | The source identity, original excerpt and useful provenance detail. |
| “Physical PDF page 3” and repeated source-action wording | Page icon with a compact locator such as “p. 3”; document/external-link icon with a short “Source” action where appropriate. | Accessible full page label, original excerpt, correct SEC/source destination and physical-page meaning. Citations are retained, not replaced by icons. |
| Repeated download-action explanation | Download icon with a concise output label, such as “Evidence” or “Report”; use a tooltip and full accessible action name where needed. | What will be downloaded and whether the output is current/approved. |
| Search/filter instructions repeated around obvious controls | Use the standard search/filter icons and concise field labels. Show specific guidance only for unusual input requirements, no-match recovery or errors. | Accessible names, keyboard use and financial input requirements that affect correct operation. |

The concise opening explanation replaces the long “How to read this portfolio” section; it does not create another repeated caption above every prototype. Source excerpts, substantive data, validation failures and recovery instructions remain content, not icon replacements.

### 3. Integrate the component and icon foundation

Inventory the current controls before changing them. Match the appropriate BoardUI Free component APIs and source to the pinned React/Tailwind setup. Address the inconsistent dropdowns and source-list navigation first, then the repeated controls and icon alignment.

Choose one compatible icon family. Evaluate Iconify or the existing design system's icon vocabulary for consistency, accessibility, bundle impact and the selected collection's licence. Verify attribution requirements before adopting a collection. No new icon package, skill, plugin or account is selected by this plan.

Icons can replace redundant decoration and repeated labels. They must retain accessible names, keyboard focus and understandable actions. Keep one concise, visible execution-mode explanation per prototype, with additional detail available on demand. Keep decision-critical states such as partial, unreviewed, mismatch and stale output explicit; an unexplained icon or colour alone is insufficient.

### 4. Add appearance as a complete foundation

- Provide light, dark and system choices; default to the system preference.
- Retain an explicit user preference locally when selected. This concerns appearance only, not central saving of financial edits.
- Apply semantic tokens to portfolio-specific surfaces as well as BoardUI components: page backgrounds, source excerpts, tables, filters, inputs, borders, focus rings, links, buttons, status indicators and disabled states.
- Check initial appearance before/through load, theme switching and refresh without a flash of the wrong theme.
- Verify text contrast, source readability, focus and meaningful status distinctions in both themes. Preserve the original source document's content and colours rather than blindly inverting documents.

### 5. Verify complete interactions and retain evidence

Reproduce the two reported navigation/list issues before labelling them fixed. Exercise the actual input-to-output path rather than relying only on a successful build or static screenshots.

Check desktop, narrow/mobile and short-height layouts; pointer and keyboard use; long citations; missing/no-match states; reduced motion; light/dark/system appearance; reconciliation differences down to one cent; review revocation; stale output and downloads.

Retain screenshots and scoped results. Run the build and relevant functional/accessibility checks. Keep correctness, security, accessibility and performance reviews separate from one advisory Ponytail simplicity review at each substantial implementation checkpoint.

## Acceptance for the first refinement checkpoint

- The recruiter can identify the purpose and choose among three distinct journeys without reading long introductory paragraphs.
- Document Intelligence provides a usable source → mapped fact → check/exception → output path.
- Reported engineering navigation and source-list control issues are reproduced and receive specific evidence-backed dispositions.
- Appropriate BoardUI controls are actually integrated; spacing, control sizes and icon treatment are consistent.
- Repeated subtext and badge noise are reduced without obscuring skills, contribution, execution mode or material limitations.
- Each remaining supporting line has a feature-specific purpose: required action guidance, interpretation, exception/recovery or a material qualification. Repeated descriptive filler is removed; the concrete text/icon mapping above is reviewed against the actual screen.
- Citations, physical page locators, original excerpts and benchmark scope remain easy to inspect.
- Light, dark and system appearance work throughout, with scoped contrast, focus and initial-paint checks.
- No general research, GPU inference, full-product acceptance or fresh execution claim is introduced without supporting evidence.
- Remaining prototype depth and owner visual acceptance are recorded separately from implementation and automated test results.

## Cloudflare and publication boundaries

Retain the approved React/TypeScript/Vite/Tailwind/BoardUI direction. Cloudflare is the intended host. One personal portfolio contains the three prototypes, with stable direct links to each.

A provided Cloudflare address is acceptable. A name using portfolio and the owner's public GitHub identity is only a proposed format; availability and the final address will be checked later. A purchased domain is optional and deferred.

Continue with reviewed public data, genuine retained results, recorded model workflows and real browser controls. Initial visitor uploads and fresh inference remain outside scope. Supabase is conditional on a concrete central-persistence requirement. GitHub creation/push, Cloudflare deployment, paid calls and new service activation require their own subsequent instruction.

## Start condition

The owner subsequently said **“Start”**, authorizing local implementation of refinement V1. This supersedes the earlier planning-only hold. Publication, provider spending and live database changes remain outside scope.

## Local implementation disposition — 30 November 2026

The owner’s Start instruction superseded the planning-only hold. V1 now has dedicated hash-route screens, a concise three-entry home page, a Document Intelligence source → facts → checks → output journey, one execution-mode disclosure per prototype, expandable contribution details, consistent Remix functional icons, actual BoardUI Select controls and light/dark/system appearance. Original evidence remains unchanged.

The previous production build was used as a read-only baseline before it was rebuilt. At a 390 × 844 viewport, Engineering began 1,339 pixels below the screen top after navigation with scroll position still zero. The source table contained 1,031 pixels of content inside a 598-pixel viewport; the initial inspector began more than 3,000 pixels down the page. V1 gives navigation a focused heading at the top, removes the table’s separate vertical scroll limit and scrolls/focuses the selected inspector on narrow layouts. This addresses the reproduced navigation and access obstacles; it does not claim every possible owner-reported bar interaction was identified.

Meta stays a manually prepared source-comparison example. Broader multi-source research/reporting, fuller workflow controls and public GPU inference evidence remain open. Owner visual acceptance remains separate from automated verification. Current results and verification limits belong in VALIDATION.md.
