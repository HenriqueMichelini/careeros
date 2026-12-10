# Apply checklist transitions (#24)

A configured key is ready for a request attempt. Successful authentication still depends on the provider. Missing prerequisites call for a user action and should remain distinguishable from request failures. State and recovery actions need readable labels and announcements in addition to color.

The [controlled browser tests](../../tests/apply-checklist.check.mjs) define the transitions, error attribution, cancellation, keyboard and narrow-layout acceptance checks.

## Verification on 2026-10-07

The controlled checks passed in English and Portuguese at 1440px and 390px. The Portuguese narrow layout was inspected. Typechecking, the frontend tests, the production build, and the Go suite passed. The existing Vite native-config warning remained. Live-provider and deployment acceptance require separate evidence.
