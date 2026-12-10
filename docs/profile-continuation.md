# Deliberate Profile ingestion continuation (#41)

A person can review and save one bounded portion, then process the next portion against the resulting Profile. Only accepted evidence informs the next comparison. A limited view may lack a necessary antecedent, period or ownership detail. Ask the person to clarify missing context. Report a portion that cannot fit, preserve the original, and let the person revise it or choose a smaller budget. Completed source coverage records the portions processed. Claim discovery requires separate evidence.

The [server continuation contract](../backend/profile-ingestion/continuation.go), [handler tests](../backend/profile-ingestion/continuation_test.go), and [client recovery tests](../tests/ingestion-recovery.test.mjs) cover bounds, source identity, explicit retry, stale state and retained input. [Verification results](release-evidence/2026-10-09-profile-continuation.md).
