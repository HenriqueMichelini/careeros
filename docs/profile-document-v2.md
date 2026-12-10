# Browser-local Profile v2

The canonical Profile is the editable authority in the browser-local workflow. The original legacy key is a recovery snapshot that preserves the exact old bytes.

Migration preserves original strings as whole blocks, including uncertain descriptions and approximate dates. Use explicit canonical edits to record meaning or correct ownership. Imported wording and code-level aliases cannot establish proficiency, time, period or other unrecorded facts. Preserve known uncertainty and original wording instead of assigning inferred qualifications. Origins trace where wording came from. Approval records a person's decision. Support links approved evidence to facts. Independent verification requires its own evidence.

A person should be able to inspect retained excerpts after revisions invalidate their support. Correction and removal should preserve historical context without silently reassigning evidence. Conflicting browser edits require deliberate recovery and renewed application. Download recoverable material before reloading an invalid or unavailable storage state. Preserve old bytes while resolving corruption.

[Canonical TypeScript operations](../src/lib/profileDocument.ts), the [shared wire contract](../internal/profiledocument/contract.json), [canonical transaction tests](../tests/profile-document.test.mjs), [controlled ingestion save checks](../tests/ingestion-submission-save.test.mjs), and [section review browser checks](../tests/section-review-browser.check.mjs) cover migration, links, annotations, revisions, validation, and atomic saves. [Section review evidence](release-evidence/2026-10-09-section-profile-proposals.md).
