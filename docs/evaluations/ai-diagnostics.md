# Content-free AI diagnostics (#35)

Bump the stage's code-owned version when its prompt, rubric, schema, or policy changes. Measure whole-workflow latency from the workflow duration because stages can overlap.

Completion/usage field definitions: [official OpenAI Chat Completions reference](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create). No live provider claim is made by these changes.

## Reproduce and aggregate

Run the frozen #34 synthetic fixtures through the production handlers using controlled transports:

```sh
GOCACHE=/tmp/careeros-go-cache go run ./scripts/ai-diagnostics --controlled > /tmp/ai-controlled.json
```

This command has no live mode and makes no network calls. It outputs only diagnostics and the summary, not #34's content-bearing output/hash artifacts. Controlled fixture envelopes omit usage intentionally: their token totals and costs must remain unavailable. The `RunResult.Diagnostics` field also makes the same collector available to the existing opt-in #34 harness; this issue does not authorize running its live mode.

Aggregate a JSON array of diagnostic attempts offline:

```sh
GOCACHE=/tmp/careeros-go-cache go run ./scripts/ai-diagnostics --input /tmp/attempts.json
```

To aggregate the controlled command's saved attempts again:

```sh
python3 -c 'import json; json.dump(json.load(open("/tmp/ai-controlled.json"))["attempts"], open("/tmp/attempts.json", "w"))'
```

Use one comparable workflow and configuration when interpreting cost. Caller-supplied dated prices estimate charges; actual charges require billing evidence. Record acceptance only from explicit acceptance evidence.

The saved `ai-diagnostics.controlled.v1.json` records 34 controlled fixture workflows and 80 simulated provider requests. All 34 returned completed workflow results. Usage, actual cost, acceptance and live quality are unavailable; this is a routing/reporting baseline, not a provider-quality or billing measurement. Timing values are local samples and vary between runs.
