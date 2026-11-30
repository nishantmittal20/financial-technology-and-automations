# Portfolio release

Published on 1 December 2026 at [nishant-mittal-finance-tech.pages.dev](https://nishant-mittal-finance-tech.pages.dev). The canonical URL uses the personal portfolio name.

[GitHub source](https://github.com/nishantmittal20/financial-technology-and-automations) contains the reviewed source and CI configuration. The initial release uses only the agreed Alphabet Inc. and Meta disclosures.

## Deployment configuration

- Hosting: static Cloudflare Pages Direct Upload.
- Project: `nishant-mittal-finance-tech`, production branch `main`.
- Output: Vite's `dist/` directory, with no server functions or database bindings.
- CLI: Wrangler pinned as a development dependency.
- Checks: read-only GitHub workflow for Node.js 24, unit tests, production build, Chromium browser tests and static release validation.

## Validate and publish an update

~~~sh
npm ci
npm test
npm run test:browser
npm run deploy:check
npm run deploy
~~~

On Windows PowerShell, use `npm.cmd` if the shell blocks `npm.ps1`. Browser tests create their own production preview on port 4173; the development preview is separate.

`deploy:check` builds the project and verifies the Pages configuration, required assets, entry bundle, headers and unchanged public evidence. `deploy` builds and uploads the static directory to the existing Pages project. The site has no live AI processing or visitor-data backend. The CI workflow does not deploy production automatically.

A new developer must first authenticate through `gh auth login --web --git-protocol https` and `npm exec wrangler login`. Complete official account prompts locally. No deployment credentials belong in this repository.

## Verify a release

Check the personal canonical URL, the three direct tool views, original-source links, actual downloads, appearance and blocked chat sending. Confirm that the public repository has the correct homepage URL, excludes private notes/credentials and passes its hosted checks. Keep the README and résumé entry linked to the canonical live site and public source.

The initial live review is recorded in [validation](VALIDATION.md). Browser working copies and histories are temporary. Reviews are demonstration decisions, not authenticated employee approvals; retained model summaries are separate from authored walkthroughs and browser calculations.

Original private repositories remain separate and private. Publication does not authorize new provider spending, private database changes or importing private history.

Official references: [Pages Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/), [Pages configuration](https://developers.cloudflare.com/pages/functions/wrangler-configuration/) and [GitHub CLI repository creation](https://cli.github.com/manual/gh_repo_create).
