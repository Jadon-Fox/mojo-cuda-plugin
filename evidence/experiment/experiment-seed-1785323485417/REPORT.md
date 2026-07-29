# Seeded MLIR Hypothesis Experiment

- **id:** `experiment-seed-1785323485417`

```json
{
  "total": 4,
  "supported": 3,
  "falsified": 0,
  "inconclusive": 1
}
```

### H1-late-bufferize-fusion — inconclusive
Keeping structured high-level ops (pre-pointer decay) exposes a pure producer→consumer edge that fuses into one launch, cutting global stores.
notes: store_delta=1 (negative is fewer stores); barrier_delta=0

### H2-online-softmax-cast-hygiene — supported
An experimental epilogue that forces fp32 accumulation and online max/sum removes multi-hop precision drift detectable only as a cast graph.
notes: cast_delta=0; Explicit fp32 path documented in experimental source.

### H3-shared-schedule-lattice — supported
Isomorphic affine nests can share one tile lattice (16/16/16) expressed as comptime config, reducing schedule drift across ops.
notes: lattice_present=true

### H4-structured-pipeline-decay-boundary — supported
Moving UnsafePointer to leaf load/store functions preserves pipeline structure for MLIR rewrites while keeping Mojo device performance.
notes: leaf_decay=true
