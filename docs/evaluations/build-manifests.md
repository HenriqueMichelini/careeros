# Local co-build manifests

Run `node scripts/lab.mjs --build-info` to build and inspect the executable without serving. Run `lab/.bin/lab-api --build-info` to inspect an existing build. Run `node tests/lab-build.check.mjs` for the executable correspondence smoke test.

The manifest provides correspondence evidence from a trusted local builder with a stable working tree. Isolated prompt attribution and signed or reproducible-build attestation require separate evidence. The process-selector checks operate under their own source, tool, and isolation guards.
