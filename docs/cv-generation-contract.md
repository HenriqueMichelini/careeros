# General-purpose CV generation contract

General CV generation uses professional facts from the Profile without a Job Posting. Explicit acceptance saves an independent local snapshot. Later Profile edits can change source freshness while the accepted document and application materials retain their own lifecycles. Source selection should favor distinct demonstrated evidence, including relevant outcomes and complementary qualifications. Sparse Profiles need no filler. Density expresses a preference about useful detail. Actual A4 layout determines export fit. UI language, saved-document language and generation preference each have their own lifecycle.

Protected owner, role, dates, qualifications and proficiency stay grounded in their source. Semantic equivalence for changed wording takes more than exact identifiers and deterministic numeric and qualifier checks. The product shows original sources and separates the person's own edits and confirmations from the model's wording. A saved legacy CV keeps its content and remains usable. Its older machine wording remains unverified even if its source references are current.

The [approved support decision](adr/0003-general-cv-statement-support.md) separates generation from a bounded independent assessment. Independence here means a separate assessment request. A support assessment may recognize faithful translation and paraphrase and remains a model judgment. Preserve the distinction between source freshness, user authorship and a machine support judgment.

The [Go workflow](../backend/cv-generation), [client contract](../src/lib/cvGeneration.ts), [client tests](../tests/cv-generation.test.mjs) and [end-to-end checks](../tests/cv-support-integration.test.mjs) define the projections, activation, schemas, ceilings, exact correspondence, fail-closed review, cancellation, persistence and legacy compatibility. [PDF checks](../tests/cv-pdf.check.mjs) exercise actual fit constraints.

## Evidence

The sparse-source fixes retain the Portuguese empty-summary rejection regression and the English failure with an unknown root cause. The #128 activation was checked with synthetic English and Portuguese fixtures through the real handler and client. The recorded false acceptance and rejection counts were both zero for those fixtures. Broader semantics, live provider quality and deployed acceptance require separate evidence. [Statement support results](evaluations/cv-support/verification.md).
