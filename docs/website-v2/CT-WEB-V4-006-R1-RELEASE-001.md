# CT-WEB-V4-006-R1 · Production Release 001

State: PREPARED / integrated locally, not Production accepted. DRI Codex; SOLO implementation. 3 December 2026, Asia/Dubai.

Founder direct request authorizes this release's isolated branch publication, PR, merge and associated existing Railway PRODUCTION deployment, following “tienes mi Go” in WebSite 4.0. Exact creative acceptance is 9.8/10 for standalone SHA `0c194e23080b64035b94ce9b645c8fba848dea0d`, CTAI-85 acceptance `9bf9e7b7-ee09-47eb-8fd1-30d8dc108df6`, technical receipt `01958900-585b-4995-973d-e8495f770a49`. No new infrastructure, spend, DNS, credentials, customer-data access, communications, legal publication or other products.

## Reconciliation

Base and canonical governance read: `b4cc231a4b6bec105d8cb73d1873ef9609f4b6c8`, Execution Standard 1.1 / CT-WCOS 1.1 + 9D / AMAE. Isolated local clone/branch from current main; standalone history is not imported. Original checkout HEAD `74488a3a13e3dbf00c4513701df2f90272172f6d` and four pre-existing governance edits preserved. Managed worktree creation did not return; no existing worktree was repurposed.

Accepted manifest SHA256 source `c09dca6726b8304071fdfa2fb9291f8b326fb1544efb7ade0b88324dd843e758` (110 entries), evidence `8f9ac4691a21fe6cc03704b404bd3bbf77544ba65f60cc4a9a82a6f195f26118` (39 entries), all entries verified. Source remains at the original standalone path on the Founder Mac. Ported public files are byte-identical to accepted snapshot. All 40 accepted build files match locally; three pre-existing main QA image assets remain unchanged. Historical R3–R6/UHD, private application, packages/locks, API/auth, migrations, workflows and deployment configuration preserved. Safe accepted Trust content only.

## Narrow integration exceptions

- `src/app.js`: after unchanged API guards/routes, extend explicit public route map from 3 to 20 approved paths. GET/HEAD serves each corresponding prerender; known public page write methods return 405. Existing global OPTIONS policy and API methods unchanged. Unknown/private/source paths retain real noindex 404.
- `frontend/vite.config.ts`: use local `.cache` instead of mutating shared node_modules cache; retain main's development port/proxy. No dependency or production service change.
- `tests/publicStaticRelease.test.js`: synthetic direct GET/HEAD for all 20 routes/slashes, method-isolation and source/internal negatives; preserve API containment and missing-build fail-closed tests.

Integrity guard and regex unchanged. Independently compared 799 protected files against fresh base. Only the three exact exceptions above differ. Prior protected digest `d15cde8ac2ed71073635f60c08e0d53eabda0c297ee498ed319438677a1bb5c0`; new digest `c31206049c1ce720efd5093647bfa719d6d5046d162527249c7cb371ad091e22`, same count 799. Fixture records authorized delta; no broader exemption.

## Verification and evidence reuse

Local `node node_modules/typescript/bin/tsc --noEmit`, `node node_modules/vite/bin/vite.js build` passed. Targeted Vitest command from the existing receipt passed 140/140 in 10 files on integrated sources. Existing installed frontend tooling reused without install; backend dependencies are absent in this checkout, so real server tests are required in existing complete CI before merge. Eight existing CI policy tests passed. No synthetic check is described as production verification.

Reuse accepted full-suite/a11y/isolation behavior evidence at `c93b46b2d397c9d9419f2f7ee9412cc05540c781`, final independently checked copy-only correction at accepted SHA, 20 routes/100 responsive checks/22 axe states zero violations and incompletes. Exact integrated artifact checks and independent integration review remain required. No new creative content or claimed capability.

## Existing production and rollback

Read-only target verified: CornerTech AI project `10deb808-6af7-4529-a6f8-b63026c88db9`, production environment `6d33520e-bd58-4ad6-bf03-4bb4439964da`, cornerops-ai service `3c57d108-d956-49b2-b65f-d798cbedd656`, GitHub main autodeploy, no staged changes. Existing domains cornertech.ae and www.cornertech.ae. Real HTTPS apex GET 200 before release.

Prior successful release `be2a2d4a-5adb-4563-b28e-4c722d91ecb4`, SHA base, snapshot `ec48a92c-bfec-4ec2-a5c0-df4b13ab09c1`. Railway reports canRollback/canRedeploy true. Existing environment, no volumes for this service. Railway's existing deployment Rollback action can restore the retained image/config; no rollback rehearsal performed. Do not restore any pre-security release. On critical failure use scoped authorized rollback, verify restored SHA/HTTPS/assets/health/denials, and stop expansion. No database or DNS rollback authorized/needed.

After complete CI and required independent review, merge under current exact release GO, observe existing main autodeploy (no redundant deploy), and verify real HTTPS routes/assets/metadata/contact intent and private/source/method isolation without sending messages or accessing customer data. Record PR/head/merge SHA/deployment and production evidence in existing CTAI-85. Only Founder accepts closure; no automatic Done from local/CI/merge success.

Limitations: physical devices, field performance/INP, complete assistive-technology coverage and WCAG certification are not claimed. No authenticated customer-data monitoring is authorized in this release.
