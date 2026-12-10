# Bounded Profile ingestion

The staged design keeps each provider request within an individual deadline and lets a deliberate review continue from a valid handoff after a retryable failure. Whole-submission processing extends that design to multiple foreground batches under one absolute cap. The [whole-submission protocol](submission-protocol.md) describes the distinction. Earlier callers retain their staged or legacy contract.

## Signing configuration

Before deploying a staged client, configure `PROFILE_INGESTION_SIGNING_KEY` with Netlify's Functions scope in each intended environment. Use an independently generated cryptographic secret of at least 32 characters and keep it stable across invocations. Set it in the local Go API process for local tests. Keep it out of public build variables, provider requests, logs, and version control. Rotating the key requires restarting pending reviews. A valid receipt authenticates the handoff. Its claim excerpts remain readable by the reviewing browser.

The [stage implementation](../backend/profile-ingestion/stages.go) and [handler tests](../backend/profile-ingestion/stages_test.go) define the deadlines, bindings, expiry, and configuration failures. [Browser recovery tests](../tests/ingestion-recovery.test.mjs) exercise deliberate retry, cancellation, and preservation of pending work.

## Release checks

The original HTML 504 established a gateway failure, with the gateway owner unknown. For deployed acceptance under #52, pin the deploy and revision, verify signing configuration, and obtain separate authorization for exact synthetic payloads and call limits. Capture whole-request and stage durations and privacy-safe invocation outcomes. Mark usage unavailable when the source cannot establish it. Live model quality and deployed latency require separate evidence.
