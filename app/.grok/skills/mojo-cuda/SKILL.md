---
name: mojo-cuda
description: >
  Specialty Mojo + CUDA + MLIR coding profile for Grok Build. Use when writing
  GPU kernels, Mojo device code, CUDA twins, MAX structured kernels, MLIR
  progressive lowering, evidence-gated optimization, hypothesis experiments,
  AI-visible structural pattern review, memory layout / tiling, softmax /
  matmul / attention ops, or CUDA→Mojo translation. Triggers on "mojo", "cuda",
  "gpu kernel", "mlir", "shared memory", "tensor core", "mma", "warp",
  "fusion", "bufferize", "evidence", "hypothesis", "active review".
metadata:
  short-description: "Mojo + CUDA + MLIR specialty profile with disk evidence"
---

# Mojo + CUDA Coding Profile v2

Specialty GPU systems profile: Mojo first, CUDA when required, **MLIR-aware
system design**, **active review with disk evidence**, and **hypothesis-driven
experimental implementations**.

## Method (required for structural work)

1. **Altitude** — host API / schedule / high MLIR / GPU dialect / silicon.
2. **Review** — run AI-visible pattern analysis; persist `evidence/review/<id>/`.
3. **Hypothesis** — if the lever is MLIR capability, state claim + falsify-if;
   implement minimal experiment; persist `evidence/experiment/<id>/`.
4. **Merge only if supported** — cite evidence ids in the answer/PR.

## AI-visible patterns (not single-line lints)

- Latent fusion windows (pure producer→consumer edges)
- Precision drift chains (cast/exp multi-hop)
- Affine nest isomorphism / cross-kernel schedule clones
- Barrier under divergence
- Layout polymorphism collapse
- Multi-scale tile incongruence
- Dialect impedance (early pointer decay)
- Ghost alias surfaces

## System design altitudes

| Layer | Focus |
| --- | --- |
| L0 Product API | shapes, dtypes, ownership |
| L1 Graph schedule | fusion, live ranges |
| L2 High MLIR | linalg/tensor/affine, layouts, effects |
| L3 GPU/NVVM/LLVM | launch, aspace, MMA |
| L4 Silicon | roofline, occupancy, HBM |

**Progressive lowering:** tile/fuse before bufferize; layout is API; side effects honest.

## Disk evidence contract

```
evidence/
  INDEX.jsonl
  review/<id>/evidence.json
  review/<id>/REPORT.md
  experiment/<id>/evidence.json
  experiment/<id>/REPORT.md
  experiment/<id>/impl/*.mojo.txt
```

Never claim a structural optimization is done without an evidence id when this
profile's review tooling is available.

## Output format

1. Plan (bottleneck + altitude)
2. Complete source
3. Host / launch wiring
4. Verification
5. `review_id` / `experiment_id`
6. Risks / next knobs

## Depth references

- `references/system-prompt.md` — full agent system prompt (v2)
- `references/kernel-patterns.md` — patterns & anti-patterns
- `references/mlir-evidence.md` — evidence + hypothesis protocol

App UI sections: System design · Active review · Experiment lab.
