# Focused Profile clarification (#42)

Ask a question when ambiguity changes what the person could safely save. Preserve optional unknowns, approximate dates and unresolved meaning when an answer is insufficient. An explicit correction may justify a new proposal. A contradiction remains withheld until it is resolved. The answer is a separate evidence source even when its wording equals a passage in the original submission.

The person reviews the changed claim and its affected operations. Prior choices about unaffected claims remain available. The controlled [request checks](../backend/profile-ingestion/clarification_test.go), [focus tests](../backend/profile-ingestion/clarify_test.go), and [client tests](../tests/ingestion-submission.test.mjs) exercise that separation. Measuring how often a live model asks the right question requires live evidence.
