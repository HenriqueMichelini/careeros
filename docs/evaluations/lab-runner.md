# Sequential local evaluation runner

## Verification evidence

Frozen review base: `3097eabb3f9133d11d00a4116859df8ab856bfae`.

Pre-extraction CLI implementations were executed with the same current handlers
and frozen fixtures, using only controlled transport. Qualification Evidence
outputs are byte-identical before/after (39 retrieval and 13 final rows), as are
Application Context outputs (13 retrieval and 40 field rows). Semantic/settings
stable report data is equivalent after excluding timing/attempt IDs and newly
recorded source dependencies. Added source hashes include context/configuration/
batch helpers and embedded JSON; this is provenance expansion, not inference drift.
