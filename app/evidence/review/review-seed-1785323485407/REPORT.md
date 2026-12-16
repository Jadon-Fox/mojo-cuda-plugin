# Seeded Active Review

- **id:** `review-seed-1785323485407`

## Summary
```json
{
  "total": 12,
  "critical": 1,
  "watch": 8,
  "info": 3,
  "avgScore": 0.6699999999999999
}
```

## Findings (12)
### 1. Precision drift chain
- severity: critical
- score: 0.81
- Fix accumulation dtype (fp32 acc), document tf32, prefer online softmax over naive exp chains.

### 2. Latent fusion window
- severity: watch
- score: 0.72
- Keep ops in high MLIR dialects and fuse consumer into producer epilogue before bufferize.

### 3. Latent fusion window
- severity: watch
- score: 0.72
- Keep ops in high MLIR dialects and fuse consumer into producer epilogue before bufferize.

### 4. Latent fusion window
- severity: watch
- score: 0.72
- Keep ops in high MLIR dialects and fuse consumer into producer epilogue before bufferize.

### 5. Layout polymorphism collapse
- severity: watch
- score: 0.7
- Promote layout to typed encoding / layout struct before pointer decay.

### 6. Ghost alias surface
- severity: watch
- score: 0.66
- Annotate disjoint buffers; avoid reusing output as workspace without modeling.

### 7. Ghost alias surface
- severity: watch
- score: 0.66
- Annotate disjoint buffers; avoid reusing output as workspace without modeling.

### 8. Ghost alias surface
- severity: watch
- score: 0.66
- Annotate disjoint buffers; avoid reusing output as workspace without modeling.

### 9. Ghost alias surface
- severity: watch
- score: 0.66
- Annotate disjoint buffers; avoid reusing output as workspace without modeling.

### 10. Affine nest isomorphism
- severity: info
- score: 0.64
- Extract a shared schedule template (tile lattice) and specialize only the compute body.

### 11. Affine nest isomorphism
- severity: info
- score: 0.64
- Extract a shared schedule template (tile lattice) and specialize only the compute body.

### 12. Multi-scale tile congruence (check)
- severity: info
- score: 0.45
- Document tile lattice: fragment ⊂ warp ⊂ block ⊂ pipeline stage.

