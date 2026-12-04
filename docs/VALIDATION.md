# Local portfolio validation

Latest local checkpoint: 4 December 2026. Initial publication: 1 December 2026. Earlier source/run dates remain unchanged.

## Tool loading, composer and selector corrections — 4 December 2026

All five tool modules now load on demand, with BoardUI skeletons for document intelligence, checks, research, controls, recorded workflows and validations. Delayed-chunk checks cover busy-region semantics, non-interactive placeholders, both themes, reduced motion, heading focus, cached navigation and leaving a pending view. Saved financial calculations and downloads receive no artificial delay.

The shared selector uses native CSS anchors and viewport-edge flipping, correcting the detached dropdowns at compact desktop scale. A geometry regression checks all ten selectors at 390, 768, 1000, 1001, 1280 and 1920 pixels in both themes: 120 combinations, including scrolling and dismissal. Screenshots of each selector were inspected. Menus open and close without transitions after mobile touch testing exposed moving tap targets and an interrupted exit state. The Ask Agent hint is separate from the empty input, with the caret at the start; desktop/mobile typing, clearing and both themes were checked.

Regression coverage comprises 79 distinct desktop/mobile browser scenarios, with one desktop-only scenario intentionally skipped in the mobile project, and 132 scoped axe scans. The initial broad run exposed two mobile touch failures; the final stationary-menu behavior is covered by focused reruns of all eight research scenarios and the shared-selector keyboard, geometry and accessibility scenarios. Financial unit tests (32), the production build and static Pages release validator passed. The hosted workflow runs the complete suite from a fresh checkout; its current result is available through the README badge.

Theme changes suppress transitions while the new palette is applied, keeping foreground and background contrast consistent instead of interpolating backgrounds behind already-switched text. The main entry bundle is 458.11 kB / 143.96 kB gzip, down from 574.87 kB before tool splitting; the former large-entry warning no longer appears. No runtime dependency, financial logic, source evidence, provider or database changed. The installed Ponytail simplicity review found no unnecessary complexity. Current-browser checks use Edge and hosted Chromium; physical-device, full screen-reader and actual older-browser fallback testing remain outside this run.

## Homepage clarity and BoardUI loading — 4 December 2026

Dashboard cards and chat now share their top and bottom edges on desktop. The homepage uses the expertise-focused tagline, a compact Guided demo label and a composer without message counts or model/cost footer text. The redundant View output shortcut is removed; downloads and source disclosures remain available in each conversation. Sending a draft still explains that live chat and uploads are unavailable.

The lazy chat boundary uses the pinned BoardUI Skeleton and SkeletonText source with matching sheen CSS. A delayed-chunk browser check verifies the placeholder, busy-region semantics, non-interactive loading content, both themes, reduced motion and unchanged pane position/height when the chat arrives. Other tools use local data and do not introduce artificial loading delays.

Local checks passed: 32 unit tests, production build, static Pages release validation and 61 Edge browser scenarios, with the desktop-only laptop scenario intentionally skipped in mobile. The suite includes 108 scoped axe scans with no violations. Desktop geometry at 1024, 1280 and 1440 pixels by 600 pixels showed matching pane edges; 390-pixel mobile checks found no horizontal overflow. Screenshots of the finished interface and delayed-loading state were inspected in both themes. The installed Ponytail simplicity review found no unnecessary complexity. The existing main-bundle size advisory remains; no runtime dependency, financial logic, source evidence, provider or database changed. Physical-device and full screen-reader testing remain outside this run.

## Compact desktop interface — 1 December 2026

The full desktop interface uses a 67% scale above 1000 CSS pixels while browser zoom stays at 100%. This includes tool pages, tables, forms, chat and portalled menus. Viewport calculations account for the scale, and header/content alignment uses the available container width. Narrow screens and print retain their original scale; no financial logic, evidence or runtime dependency changed.

The added laptop regression checks 1024, 1280 and 1440 pixel widths at a 600 pixel height: all three tools and the chat composer fit, header alignment is retained, appearance menus work and the page has no horizontal overflow. A separate 1280 × 560 screenshot at display density 1.5 was visually reviewed against the supplied reference. This is viewport/display-density testing, not a claim of manually changing browser chrome zoom or testing physical devices.

Local validation passed: 32 unit tests, 59 production-browser scenarios on Edge desktop/mobile, the production build, static Pages release validation and the scoped privacy/provenance check. The desktop-only laptop test is intentionally skipped in the mobile project. Existing keyboard, reduced-motion, latest-chat, source, download and financial-control assertions remain intact, including 104 scoped axe scans with no violations. The installed Ponytail simplicity review found no unnecessary complexity.

## Live publication verification

The portfolio is published at [nishant-mittal-finance-tech.pages.dev](https://nishant-mittal-finance-tech.pages.dev). The personal Pages address is the canonical public URL.

- HTTPS returns 200; content-type protection, referrer policy and permissions headers were checked.
- Public evidence bytes match the reviewed local JSON.
- Desktop and mobile live checks passed all three tools, HTML and control-packet downloads, default dark appearance and blocked chat sending.
- No browser console errors or unexpected external/provider requests were observed. Six additional scoped axe scans on the live document, research and controls views found no violations.

The hosting configuration targets static Cloudflare Pages without a server or database. `npm run deploy:check` builds and validates the actual Pages configuration, entry bundle, headers and evidence assets; it does not publish. The earlier Workers dry run below is retained as historical preparation, not the current deployment target.

The [first hosted GitHub CI run](https://github.com/nishantmittal20/financial-technology-and-automations/actions/runs/46503852871) passed on Ubuntu/Node.js 24 with Playwright Chromium for source commit `1928596edca8e5447611cdb81298f329b6415c6e`. This independently completed unit tests, the production build, browser scenarios and the static Pages release validator from a fresh checkout. The README badge exposes the workflow's current status. A subsequent documentation-only publication record does not change the tested application or deployment files.

## Pre-publication controls and release candidate

The three bounded demonstration journeys are implemented locally. Controls now includes selected-source inspection, a 14-row original/applied register, applied revision history and immutable snapshot inputs/reviews. Its JSON packet retains source citations, separate currency totals, review decisions and the applied session history. Browser reviews are demonstration decisions, not authenticated approvals.

| Check | Result | Scope |
| --- | --- | --- |
| Unit tests | 32 passed | Existing checks plus frozen snapshot inputs, retained recovery history and complete guarded export packets |
| Built-site regression | 58 passed in one completed run | Edge desktop/mobile against Vite's production assets on an isolated preview server; no financial assertion removed |
| Scoped accessibility | No violations in 104 axe scans | Existing states plus source/register/history disclosures, with actual expanded state and both themes asserted |
| Production build | Passed | Main JS 573.81 kB / 172.92 kB gzip; lazy chat 22.42 / 7.52 kB; CSS 129.17 / 21.75 kB; existing chunk advisory retained |
| Cloudflare dry run | Passed locally | Pinned Wrangler 4.169.1 reads 21 built assets; no server/database bindings and no upload performed |
| Privacy and provenance | Passed scoped checks | 83 publishable files, no private-reference/credential-pattern findings or broken Markdown links; original Alphabet and Meta evidence/research preserved; runtime dependencies unchanged |
| Simplicity review | Two obsolete CSS rules removed | Installed Ponytail pass identified unused planned-work status selectors; build/dry run repeated after removal; the rendered interface is unchanged |
| Public repository, site and hosted CI | Pending account sign-in | Local GitHub and Cloudflare CLIs report signed out; no public resource or hosted CI result is claimed |

The earlier development-server comparison failure was traced to `ERR_NETWORK_CHANGED` during local CSS/module loading before the UI mounted. Release tests now build and serve the actual static assets on port 4173, leaving the development preview separate. The before-JavaScript appearance test intercepts the actual built entry bundle. No dropdown product logic, financial gate or timeout was changed to suppress this failure.

Controls screenshots were reviewed at desktop/mobile in both themes, including expanded source, register, history and output disclosures. The register has a labelled keyboard-focusable horizontal scroll area on narrow screens; no horizontal page overflow was found. The test preview server stopped after the completed run. Two unused CSS rules were removed afterward, followed by a successful production rebuild and dry run; they had no remaining rendered element.

The CI file is prepared for Node.js 24 and Playwright Chromium on Ubuntu with read-only repository permissions. This local Windows/Edge result does not establish that hosted CI has run. Publication and verification steps are in [release instructions](RELEASE.md), and the résumé entry remains a [draft awaiting verified links](RESUME_ENTRY.md).

## Meta Research and Reporting checkpoint

Implemented a bounded source-to-report journey at #research, with genuine Alphabet receipts separately retained at #research/recorded. The source selection is documented in the [Meta evidence review](META_EVIDENCE_REVIEW.md). Alphabet Inc. and Meta are the final demonstration issuers for the initial release.

| Check | Result | Scope |
| --- | --- | --- |
| Primary-source selection | Reviewed | Nine observations from two issuer disclosures; four annual context/value agreements; earnings-release assurance remains unaudited |
| Unit tests | 29 passed | Existing 23 financial checks plus six research tests covering calculations, mismatched contexts, source disagreement, missing/duplicate/literal-invalid inputs, zero denominators and exports |
| Production build | Passed | Main JS 569.83 kB / 171.99 kB gzip; lazy chat 22.42 / 7.52 kB; CSS 128.07 / 21.59 kB; existing main-chunk advisory retained |
| Research browser scenarios | Eight passed in the focused run | Desktop/mobile: finding → formula → original source, quarter/annual rejection, genuine HTML/CSV downloads and four workflow views in both themes |
| Full portfolio regression | 54 passed in one completed run | All desktop/mobile scenarios; no financial gate or accessibility assertion removed |
| Automated accessibility | No violations in 100 scoped axe scans | Existing route, control and chat states plus all four research views in both themes |
| Print layout | One A4 page in checked Edge configuration | Downloaded HTML printed, checked with pdfinfo and rendered with Poppler; table, chart, findings, formulas, source locators and qualifications visually reviewed |
| Privacy and original evidence | Passed scoped checks | 78 publishable files; no private-reference/credential-pattern matches or broken Markdown links; original Alphabet data, earlier Meta comparison, controls and package/lockfile unchanged; zero remotes |
| Simplicity review | Lean already | One Ponytail pass for this implementation; no new removals recommended; earlier advisory findings remain separate |

Mobile browser selectors use emulated touch, with menu opening/closure verified; desktop uses mouse, with existing keyboard checks retained. Earlier mouse-driven mobile runs exposed menu timeouts; the targeted research run passed after using the appropriate input method. No product dropdown logic was changed or timeout suppressed.

The report uses browser calculations over reviewed reference data with authored analysis. It is not a historical Meta model run. No provider request was observed during research downloads; no runtime dependency, database, provider activation or external publication was added. Final visual acceptance, physical-device behaviour and complete WCAG/screen-reader conformance are not established by these scoped checks.

## Earlier naming and identity follow-up, 1 December 2026

Current sections are Dashboard & Tools, Validations & Workflows and Agent Chat workspace. Header identity is Nishant Mittal without a subtitle, at 17 px desktop and 16 px narrow-screen size. Header and favicon share the NM SVG. Mobile pane buttons wrap their labels to avoid clipping.

Production build passed after these changes; the existing main-chunk size advisory remains. The final targeted navigation/whole-card run passed four desktop/mobile scenarios. Latest-response checks passed at both widths after the section rename. Earlier in this follow-up, the scoped chat and route accessibility checks passed across both themes. The prior full 46-scenario record below is historical; the entire suite was not rerun for these cosmetic changes.

Direct checks at 320, 390 and 1440 px in both themes confirmed the logo loads, the favicon reference matches, both navigation destinations work, the chat label appears, mobile pane labels are not clipped and there is no horizontal page overflow. The 320 px dark screenshot was visually reviewed after the label-wrap correction. Two navigation tests initially matched both the header and identically named return link; selectors now target the intended navigation/main landmark, and the rerun passed.

The [Research and Reporting plan](RESEARCH_AND_REPORTING_PLAN.md) is documentation only. Its additional observations, calculations and report interface have not been implemented or validated. Simplicity review was skipped for this documentation and small identity/copy checkpoint under the working agreement.

## Earlier Tools and chat checkpoint results

| Check | Result | Scope |
| --- | --- | --- |
| TypeScript and production build | Passed | Application, unit/browser test types and static output |
| Financial unit tests | 23 passed | Exact money display/parsing, currency reconciliation, reviews/freshness, evidence boundaries and period identity |
| Browser scenarios | 46 unique scenarios passed | Full run of 44 across desktop/mobile, followed by the two added latest-response/reader-position scenarios |
| Automated accessibility | No violations in 84 scoped axe scans | Both themes, five routes, four document states, review/error states, six chat examples and blocked new chat |
| Tools and Evidence navigation | Passed | Whole-card blank-area clicks, direct validation route, genuine evidence download, recorded workflow and legacy #engineering alias |
| Chat content and deliverables | Passed | Six authored walkthroughs; six meaningful CSV/Markdown/JSON/HTML downloads; source links inspected |
| Read-only chat boundary | Passed | Send-button and Enter attempts append no message and make no provider request; observed requests stayed local GETs |
| Latest-response behaviour | Passed at both widths | Initial opening, example changes and reload open at the latest response; drafting does not pull a reader back from older messages; Tools navigation restores the tool pane |
| Theme preference | Passed | New visits default to dark, including with a light OS preference; explicit Light/System choices and persistence still work |
| Pane visual review | Completed on representative states | 1440 px and 390 px, both palettes; only the conversation is an internal vertical scroll area; latest-response remaining scroll is zero |
| Heading size | Verified against prior scale | 48 px desktop and 28.8 px narrow-screen values, 25% below the previous 64/38.4 px scale |
| Privacy and integrity | Passed scoped checks | 69 publishable files scanned with no private-reference/credential-pattern findings; reviewed evidence remains identical; no remote |
| Simplicity review | Advisory | Eight removable lines plus unused category metadata; review-driven cleanup was not applied |

The full browser run passed 44 scenarios. The subsequently requested latest-response foundation was verified with two additional desktop/mobile checks. No scenario was skipped or forced to pass by suppressing financial gates. Case-study/history scroll containers were removed after owner feedback; the final layout uses natural page flow with one scrolling conversation, plus a Dashboard & Tools/Agent Chat workspace switch on narrow screens.

## Accuracy and execution boundaries

The six conversations are authored walkthroughs using reviewed public facts and implemented controls; they are not raw historical model transcripts. Genuine OpenAI/model metadata appears only with retained request summaries. The multi-model example explicitly labels its OpenAI, Claude and Gemini role responses as illustrative and not generated by those models.

Local exports contain the reviewed debt register, period comparison, control scenario, exception register, retained request audit and illustrative research handoff. The composer retains a temporary draft only and explains that live execution and multi-model routing are disabled. No upload, provider call or external message is made.

The reviewed Alphabet selection and source locators are unchanged. Its overall result remains partial, with certificate alternatives on physical pages 151, 163, 203 and 215 unresolved. The bounded Meta research/reporting journey is described in the latest checkpoint above. General research automation, fuller finance workflows and reviewed GPU inference are not established by these examples.

## Earlier performance and review limits

Final build: main JavaScript 547.57 kB minified / 165.65 kB gzip; lazy chat chunk 22.29 / 7.48 kB; CSS 123.13 / 20.87 kB. No runtime dependency was added. Vite’s existing 500 kB advisory remains visible; no frame-rate or end-to-end benchmark is claimed.

Correctness, accessibility, security/privacy, visual review, performance and the advisory Ponytail pass were separate reviews. These results do not establish complete WCAG conformance, spoken screen-reader acceptance, physical-device touch behaviour or final owner visual acceptance.

No repository creation, remote, push, deployment, live database access or fresh paid inference occurred. Private references and screenshots remain outside publishable files.
