# Backend v1 requirements and acceptance history

V1 was designed for fixed AI workflows on Go and the existing frontend, with the Profile held in the browser and inference charged to the owner's provider keys. Device-local data, user-owned keys, and a hard hosting spending limit were deliberate trade-offs. [Stateless BYOK decision](adr/0001-stateless-user-key-backend.md) and [Netlify hosting decision](adr/0002-go-api-on-netlify-free.md).

Qualification analysis uses a scoped professional projection. Free text can still contain sensitive details even when structured contact and compensation fields are excluded. Confirmed qualifications stay specific to an application. Source IDs, revisions, hashes and excerpt checks establish traceability. Semantic support and deliberate acceptance have their own checks. The [route table](../netlify.toml) and [production handlers](../backend) own the live contract.

## Dated implementation and release evidence

Ticket 05 was accepted on 2026-10-04 based on accumulated Tickets 01–04 evidence covering the original three workflows. That baseline included real deployed Profile review, corrected local provider checks for qualification and drafting, and controlled browser and keyless preview checks. Figma Make provider calls were excluded from Ticket 05. The [release-test path](release-test-path.md) captures the tested revisions, authorization boundaries and evidence procedure.

The October 14 cohort used preview #114 at `63a51df`, with two qualification and two Draft workflows and 14 captured provider exchanges. Both complete applications remained unaccepted. Separate CV replay used the actual responses with controlled local review/copy/PDF checks. Temporary capture settings were removed and verified after reload. The sparse CV correction has EN/PT regressions, while retained PT exact-label misses and #50 language/ownership/continuation failures delimit the evidence. [Cohort results](release-evidence/2026-10-14-bounded-deployed-cohort.md) and [13-criterion reconciliation](release-evidence/2026-10-14-release-gate-reconciliation.md).

## Release acceptance

Verify the exact preview and published revisions for the release candidate. Keep provider calls bounded to authorized synthetic cases with an exact outbound-payload preflight. Cover the workflows designated by the release gate, check time against the deployed host's synchronous limit, inspect representative output for completeness and unsupported claims, and verify actual Function logs use operational metadata only. Validate HTTPS and confirm the reviewed host and plan constraints still apply. The free tier's site pause is the historically accepted consequence of exhausted capacity. [Release-test path](release-test-path.md).

The original design included provider and pricing observations dated 2026-09-29. Reverify live terms and prices before relying on them for a hosting or billing decision. [Original requirements and per-ticket evidence](https://github.com/HenriqueMichelini/careeros/blob/859b781e2ba11ddc2074c8d8bb5f25abd8fea5d4/docs/backend-requirements.md).
