# Kernel patterns & anti-patterns (v3)

## Prefer

- Product leaf first: **batched RMSNorm** (one block/row CUDA twin, or two-pass `max.gpu`) in `/home/workspace/fractal-deployment/training_orchestrator`
- 1D elementwise with coalesced `base + tid` addressing as a *compile* smoke — not orchestrator progress
- Tiled matmul with shared tiles, barriers, and tail masks
- Online softmax for attention rows (stable max + sum)
- Structured pipelines for production GEMM / fused epilogues
- Host launch sizing: `blocks = ceildiv(n, threads)` via `std.math.ceildiv`
- `DeviceContext.enqueue_function[k]` + host/device buffers + `enqueue_copy` + `synchronize`
- On `dl380-gen10` (`RTX 2080 sm_75` on PCIe `0000:86:00.0`): pin host workers and DMA buffers to **NUMA Node 1** (`numactl --cpunodebind=1 --membind=1` + `cudaHostRegister`) under `PL <= 215.0 W`, `lgc 300..1920 MHz`, and `-march=skylake-avx512 -mno-avx512vnni` (`0` `vpdp*` ops)

## Mojo 1.0 launch skeleton

```mojo
from max.gpu.host import DeviceContext
from std.gpu import block_dim, block_idx, thread_idx
from std.math import ceildiv
from layout import TileTensor, row_major
from std.sys import has_accelerator
```

## Anti-patterns

| Avoid | Prefer |
| --- | --- |
| Unmasked stores past N | `if i < n` / epilogue masks |
| Shared write then read without barrier | `barrier()` between phases |
| Column-strided global loads in warps | Transpose staging or layout change |
| One giant kernel file | Config + pipelines + thin launch |
| Claiming “optimal” without roofline | Name bottleneck + expected gain class |
| Invented Modular imports | Sketches marked with assumptions |
| `std.gpu.host` / `gpu.host` in **new** kernels | `max.gpu.host.DeviceContext` |
| Platform `Int` as DevicePassable | `Int32` / `UInt32` / `TileTensor` / SIMD |
| Hopper TMA/WGMMA on `Ms-2080` `sm_86` or Ampere `sm_80+` ops on `dl380-gen10` `sm_75` | Target-legal async / GEMM / Tensor Core instructions |
| `AVX-512 VNNI` (`vpdp*`) on `dl380-gen10` Xeon Silver 4110 | `-march=skylake-avx512 -mno-avx512vnni` verified with `objdump -d` |
| Writing `evidence/` inside product Git repos | Route all receipts to `/home/workspace/lakes/<run_id>/evidence/` |
| Vector-add as `ENTRY_MOJO` progress | RMSNorm / RoPE / residual / SDPA / CSR poset leaf |
| Compile OK ⇒ `training_verified` | Golden + `claim_class=compile_golden` |

## Review order

1. Correctness / shapes / target substrate (`Ms-2080 sm_86` vs `dl380-gen10 sm_75`)
2. Import law (`max.gpu.host`, `std.gpu` ids, Mojo 1.0 `def`)
3. Global memory & NUMA DMA behavior
4. Shared memory reuse & banks (or named two-pass)
5. Register pressure
6. Algorithmic fusion / Tensor Core shapes
7. CUDA twin golden named & lake evidence path recorded
8. Verification gates honest (real host golden parity; zero invented `training_verified` / `measured_viability`)
