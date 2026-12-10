# Profile ingestion preparation (#60)

Deterministic preparation helps an extractor locate a source passage while preserving what the person submitted. The classifier still judges the complete original, and the review shows the exact original excerpt. This distinction matters when the same words occur under different headings. A prepared view establishes correspondence to the source occurrence. Assess its meaning, ownership and durable provenance separately.

A view that exceeds the actual serialized provider request budget must remain recoverable. A later deliberate continuation can handle bounded portions. Never treat the byte budget as a token limit or the processed portion as proof that all relevant facts were extracted.

The [source preparation API](../internal/preprocessing), [handler checks](../backend/profile-ingestion/preparation_test.go), and [client checks](../tests/ingestion.test.mjs) cover Unicode ranges, occurrence identity, exact source correspondence, and capacity. Live extraction quality, deployment status and completion of #61/#62 require evidence beyond the controlled checks for #60.
