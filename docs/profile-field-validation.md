# Professional-information field validation (#30)

The provider and policy scope were approved in [#29](evaluations/field-validation.md) and [ADR 0001](adr/0001-stateless-user-key-backend.md). Explain TypeSafe as an additional recipient, the use of the person's key and credits, subsequent OpenAI processing, and the limits of the provider's privacy and retention statements. The input-use terms cover attempts to redirect or manipulate CareerOS or its processing models. Confirmed behavior links to the applicable rule. Feedback for uncertain wording requests revision without alleging a violation.

The [shared field decision](../internal/fieldvalidation/decision.go), [handler gate checks](../backend/profile-ingestion/field_gate_test.go), and [client tests](../tests/field-validation.test.mjs) define routing, limits, recovery and the explicit review boundary. Classifier accuracy, maximum-input performance, production load reliability and deployment status require separate evidence.

## Historical verification

The required seams were the ingestion HTTP handler and the Add professional information browser flow. Gate and rephrasing tests failed before the implementation, then passed. The controlled browser check used synthetic responses in English and Portuguese at 390px and 1440px. Go, typechecking, and the Vite production build passed. The CV preference test still failed on the pre-existing expected-12/actual-14 font size. Two independent reviews checked the patch against `1434c6a0d928a972cfc60947f23c3a35f7e92445`. A formatter-induced separator regression was corrected and the verification rerun. See [#30](https://github.com/HenriqueMichelini/careeros/issues/30) for the implementation history.
