# Application reuse and cancellation (#49)

The Apply session allows a deliberate retry to reuse analysis for the same opportunity and Profile. Job understanding depends on the posting and its interpretation policy. Qualification analysis also depends on the assessed Profile. Drafting uses the latest answers and CV language. This separation preserves useful intermediate work without carrying confirmations or answers into another application. Keep the client qualification identity in step with changes to its model, prompt, schema or policy.

Source references and checksums establish identity and traceability. Matching and drafting still need the original posting to assess whether the indexed requirements are supported. A prior field decision for a different submission grants no authority.

Browser cancellation prevents obsolete results from applying. Already-started provider work can continue and incur charges.

The [server job-context contract](../internal/jobcontext/context.go), [client parser](../src/lib/jobContext.ts), and [controlled browser checks](../tests/application-reuse-browser.check.mjs) cover reuse and recovery. [Verification results](evaluations/application-reuse/verification.md).
