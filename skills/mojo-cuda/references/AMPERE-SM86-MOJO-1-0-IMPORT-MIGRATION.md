# Ampere sm_86 — Mojo 1.0 / MAX 26.5 import migration

**Stamp:** 2026-08-11 (updated 2026-12-07)  
**Target:** `Ms-2080` LXD `40-Runtime-Deps` (`RTX 3060` · `sm_86` · `12 GiB` VRAM)  
**Pairs with:** Mojo+CUDA Specialist **v3** · [`host-runtime.md`](host-runtime.md) (`dl380-gen10` `sm_75` notes)  

---

## Package rehome (new code)

| Legacy (pre-1.0 teaching) | Mojo 1.0 / MAX 26.5 |
|---------------------------|---------------------|
| `std.gpu.host` / `gpu.host` | `max.gpu.host` |
| `std.gpu.compute` | `max.gpu.compute` |
| `std.gpu.memory` | `max.gpu.memory` |
| `std.gpu.sync` | `max.gpu.sync` |
| `std.algorithm` (accel) | `max.algorithm` |
| `std.benchmark` multicontext | `max.benchmark` |
| layout as pure stdlib | `layout` **bundled with MAX** (`TileTensor`, `LayoutTensor`) |
| `LayoutTensor.get_immutable()` | `LayoutTensor.as_imm()` |

Doc snippets may lag — **changelog + installed package in `40-Runtime-Deps` is authority for new kernels**.

---

## Type / safety migration (Mojo 1.0)

```text
Functions:        def only (fn is deprecated / parse error in Mojo 1.0+)
DevicePassable:   Int32 / UInt32 / Float32 / SIMD[...] / TileTensor — NOT platform Int/UInt
Pointers:         Pointer + unsafe_load / unsafe_store
Origins:          no silent UnsafeAnyOrigin widen
Decls:            var required
Metaprogram:      comptime / comptime if / comptime for
Destructors:      __deinit__ (not __del__)
SIMD:             .length (not .size)
InlineArray:      Array[..., length=...]
StringSlice:      StringSpan
Negative index:   forbidden on collections
```

---

## Product `sm_86` (`Ms-2080`) checklist

```text
[ ] mojo build --target-accelerator=sm_86 (inside 40-Runtime-Deps)
[ ] No TMA / WGMMA / sm_90-only intrinsics
[ ] Shared tile <= L1/shm budget after occupancy
[ ] TF32 policy: wall vs science explicit
[ ] CUDA twin golden named in /home/workspace/fractal-deployment/training_orchestrator
[ ] ONE_PRODUCT A+B
[ ] Lake evidence path (/home/workspace/lakes/<run_id>/evidence/) recorded if structural
```

---

## Minimal host pattern (illustrative Mojo 1.0)

```mojo
from max.gpu.host import DeviceContext
from std.gpu import block_dim, block_idx, thread_idx
from layout import TileTensor, row_major

def kernel_example(ptr: Pointer[Float32, ...], n: Int32):
    ...

def main() raises:
    var ctx = DeviceContext()
    # enqueue_function with fixed-width DevicePassable params
    ...
```

---

## Non-claims

Migration doc ≠ live kernel ship · ≠ `training_verified` · ≠ `measured_viability` · ≠ Unsloth-beat.
