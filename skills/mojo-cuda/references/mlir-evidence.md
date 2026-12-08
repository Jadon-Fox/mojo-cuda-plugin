# MLIR evidence & hypothesis protocol

## Why disk evidence

Structural GPU opts fail silently when justified by intuition. This profile requires
durable artifacts in the workspace evidence lake (`/home/workspace/lakes/`) — **never** inside product Git repositories (`WORKSPACE_JURISDICTION.md`) — so agents and humans can audit:

- which AI-visible patterns fired
- which hypothesis was tested
- before/after IR and hardware telemetry metrics
- experimental source that claimed support

## Canonical Lake Paths (`WORKSPACE_JURISDICTION.md`)

```text
/home/workspace/lakes/<run_id>/evidence/
  INDEX.jsonl
  review/<id>/evidence.json
  review/<id>/REPORT.md
  experiment/<id>/evidence.json
  experiment/<id>/REPORT.md
  experiment/<id>/impl/<hypothesis>.mojo.txt
```

Leave a lightweight pointer to the `/home/workspace/lakes/<run_id>/evidence/<id>` path in your PR description or durable report rather than committing run dumps into `/home/workspace/fractal-deployment/<repo>/`.

## Review payload (minimum)

- `findings[]`: patternId, severity, score, humanBlindSpot, mlirAngle, recommendation
- `irs[]`: lightweight node/edge metrics per source
- `substrate`: `Ms-2080` (`40-Runtime-Deps`, `sm_86`) or `dl380-gen10` (`sm_75`, NUMA Node 1, `PL<=215W`, `0` VNNI)
- `summary`: total / critical / watch

## Experiment payload (minimum)

- `hypothesis`: claim, mlirCapability, falsifyIf
- `before` / `after` metrics + delta
- `status`: `supported | falsified | inconclusive`
- `experimentalSource`

## Decision rule

| Status | Action |
| --- | --- |
| `supported` | May merge; cite lake experiment path + residual risks |
| `falsified` | Do not merge; document counter-evidence in lake |
| `inconclusive` | Need better metric or larger experiment |

## MLIR capabilities commonly under test

- Late bufferization preserving fusion
- Transform-dialect shared tile lattices
- MemoryEffects-honest pure regions
- Typed layout encodings before pointer decay
- Barrier legality on structured CFG
