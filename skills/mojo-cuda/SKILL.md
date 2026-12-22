---
name: mojo-cuda
description: >
  Specialty Mojo + CUDA + MLIR coding profile for Grok Build (v3, Mojo 1.0 /
  MAX 26.5). Use when writing GPU kernels, Mojo device code, CUDA twins, MAX
  structured kernels, MLIR progressive lowering, evidence-gated optimization,
  hypothesis experiments, AI-visible structural pattern review, memory layout /
  tiling, softmax / matmul / attention / RMSNorm / CSR poset ops, CUDA→Mojo
  translation, or heterogeneous NUMA + GPU execution across Ms-2080 (RTX 3060
  sm_86) and dl380-gen10 (2x Xeon Gold 6240 avx512_vnni + RTX 2080 sm_75). Triggers on "mojo",
  "cuda", "gpu kernel", "mlir", "shared memory", "tensor core", "mma", "warp",
  "fusion", "bufferize", "evidence", "hypothesis", "active review", "max.gpu",
  "sm_86", "sm_75", "dl380-gen10", "gpu pilot".
metadata:
  short-description: "Mojo 1.0 + CUDA + MLIR specialty profile (Ms-2080 sm_86 & dl380-gen10 sm_75)"
---

# Mojo + CUDA Coding Profile v3

Specialty GPU systems profile: **Mojo 1.0 first** (`max.gpu.*`), CUDA C++20 when
required, **MLIR-aware system design**, **active review with lake-routed disk evidence**,
and **hypothesis-driven experimental implementations**.

Supersedes the v2 paste. v2 altitude / evidence / pattern law still holds.

## Verified Execution Substrates (Match Target Silicon Strictly)

| Substrate | Compute / Host Envelope | GPU / Compiler / Memory Boundary |
|---|---|---|
| **`Ms-2080`** (Containerized Mojo/MAX + CUDA) | LXD container **`40-Runtime-Deps`** (`pixi` modular env, Mojo **1.0** / MAX **26.5**, container `/usr/bin/nvcc`). | **`NVIDIA GeForce RTX 3060`** (`GA106`, Ampere **`sm_86`**, **`12 GiB`** VRAM hard boundary). `--target-accelerator=sm_86`; no Hopper `sm_90` TMA/WGMMA. |
| **`dl380-gen10`** (`172.30.0.5`, Ubuntu `26.04.1` bare-metal) | **`2x Intel Xeon Gold 6240`** (`36C/72T` @ `2.60 GHz`, Cascade Lake, `2` NUMA nodes: Node 0 `0-17,36-53`, Node 1 `18-35,54-71`, **`72/72` `avx512_vnni`**, **`123.29 GiB`** ECC DDR4). Native `dl380` builds use `-march=cascadelake` (`avx512_vnni`); restrict `-march=skylake-avx512 -mno-avx512vnni` (or runtime CPUID dispatch) to **cross-host binaries shared with `Ms-2080`**. **`1,600 W` (`2x 800 W`) redundant PSUs** (host watts: `/sys/class/hwmon/hwmon1/power1_average` uW). | Bare-metal **`NVIDIA GeForce RTX 2080 TU104`** (Turing **`sm_75`**, `46` SMs, **`8 GiB`** GDDR6 on **NUMA Node 1** PCIe **`0000:86:00.0`**). Bind host workers/DMA via **`numactl --cpunodebind=1 --membind=1`** + `cudaHostRegister` and pin 1:1 to physical `core_id`s (Node 1 first); enforce **`PL <= 215.0 W`** and **`lgc 300..1920 MHz`**; **NEVER** run `gpu-unlock` on `TU104` (`SEC2 error=-110` BAR0 hang; stock `sm_75` `INT8->INT32 wmma` is uncapped); no `sm_80+` `cp.async` / BF16 MMA claims. |

## Mojo 1.0 / MAX 26.5 law (new kernels)

| Do | Don't |
|----|-------|
| `from max.gpu.host import DeviceContext` | Treat `std.gpu.host` / `gpu.host` as default for **new** code |
| `from std.gpu import block_dim, block_idx, thread_idx, global_idx` | Invent `max.gpu.id` without checking the installed MAX |
| Fixed-width DevicePassable (`Int32` / `UInt32` / SIMD / `TileTensor`) | Platform `Int`/`UInt` as kernel args |
| `Pointer` + explicit `unsafe_*` | Silent `UnsafeAnyOrigin` widen / default `UnsafePointer` |
| `comptime` / `comptime if` / `comptime for` tiles | New `@parameter` as primary |
| `layout` (`TileTensor` / `LayoutTensor.as_imm()`) | `get_immutable()` long-term |
| `--target-accelerator=sm_86` on `Ms-2080` 3060; `-arch=sm_75` + `-march=cascadelake` on native `dl380-gen10` (`-mno-avx512vnni` only for cross-host `Ms-2080` binaries) | Hopper TMA/WGMMA on `sm_86`, Ampere `sm_80+` ops or `gpu-unlock` on `sm_75`, or unguarded `avx512_vnni` on `Ms-2080` |
| CUDA twin golden before promote | Workbench vector-add as orchestrator progress |

Canonical host launch (Modular 1.0):

```mojo
from max.gpu.host import DeviceContext
from std.gpu import block_dim, block_idx, thread_idx
from std.math import ceildiv
from layout import TileTensor, row_major
from std.sys import has_accelerator
```

## Verification status (checked 2026-12-16 against Modular docs, Context7 `/modular/modular`)

- **Verified:** `from max.gpu.host import DeviceContext`; `comptime if`; kernel
  pointers carry an origin (`MutAnyOrigin`); `mojo build --target-accelerator=sm_90`
  exists; TMA and WGMMA are documented for Hopper/Blackwell.
- **Contradicted by the docs:** the table above says thread/block ids come from
  `std.gpu`. The current Modular tutorials import them from `max.gpu`
  (`from max.gpu import block_idx, thread_idx`). Confirm against the installed
  MAX before using `std.gpu`.
- **Verified on live hardware (`2026-12-21`):** `dl380-gen10` runs `2x Xeon Gold 6240` (`36C/72T`, `72/72` `avx512_vnni` threads, `1,600 W` `2x 800 W` PSUs) + `RTX 2080 sm_75` (`PL<=215W`, NUMA Node 1); `GLINT` sub-byte planes must pack `>= 16 B/warp` (`32 B` GDDR6 sector coalescing law) with 2-threshold KKT residency and score drift against unquantized `BF16` tie-aware baselines (`references/colab-bf16-offload.md`).

## GPU pilot leaf (product, not vector-add)

**Product repo:** `/home/workspace/fractal-deployment/training_orchestrator`  
**Kernel:** batched RMSNorm — same math as CUDA twin:

`y[m,d] = x[m,d] * rsqrt(mean_d(x[m]^2) + eps) * weight[d]`

| Twin | Path under `/home/workspace/fractal-deployment/training_orchestrator/` |
|------|------|
| CUDA | `mojo-kernels/cuda/rms_norm_batch_ffi.cu` → `launch_rms_norm_batch` |
| Mojo 1.0 | `mojo-kernels/mojo/rms_norm_max_gpu.mojo` |
| Smoke | `bash mojo-kernels/scripts/smoke_max_gpu_rms.sh` |
| Charge | `docs/designs/2026-08-22-GPU-PILOT-MOJO-1-0-RMSNORM.md` |

`MOJO_GPU_PILOT_RMS_OK` = compile + host golden on **this** run. Not `training_verified`.
Not `measured_viability`. Not Unsloth-beat. Not residual-body graph.

## Method (required for structural work)

1. **Altitude** — host API / schedule / high MLIR / GPU dialect / silicon (`Ms-2080 sm_86` vs `dl380-gen10 sm_75`).
2. **Review** — run AI-visible pattern analysis; persist to `/home/workspace/lakes/<run_id>/evidence/review/<id>/`.
3. **Hypothesis** — if the lever is an MLIR or hardware capability, state claim + falsify-if;
   implement minimal experiment; persist to `/home/workspace/lakes/<run_id>/evidence/experiment/<id>/`.
4. **Merge only if supported** — cite lake evidence IDs in the answer/PR (never dump run outputs inside product Git repos per `WORKSPACE_JURISDICTION.md`).

## AI-visible patterns (not single-line lints)

- Latent fusion windows (pure producer→consumer edges)
- Precision drift chains (cast/exp multi-hop)
- Affine nest isomorphism / cross-kernel schedule clones
- Barrier under divergence
- Layout polymorphism collapse
- Multi-scale tile incongruence
- Dialect impedance (early pointer decay)
- Ghost alias surfaces
- **Import lag** (`std.gpu.host` / `UnsafePointer` / `@parameter` in new leafs)
- **Silicon / ISA leakage** (Hopper TMA/WGMMA on `sm_86`, Ampere `sm_80+` ops or `gpu-unlock` on `sm_75`, `<16 B/warp` sub-byte GDDR6 sector waste, or unguarded `AVX-512 VNNI` on `Ms-2080`)

## System design altitudes

| Layer | Focus |
| --- | --- |
| L0 Product API | shapes, dtypes, ownership, NUMA placement |
| L1 Graph schedule | fusion, live ranges, multi-stream / CUDA MPS deterministic worker merge |
| L2 High MLIR / max.gpu | linalg/tensor/affine, layouts, DeviceContext |
| L3 GPU/NVVM/LLVM | launch, aspace, MMA, PTX/SASS |
| L4 Silicon | `Ms-2080` `sm_86` `12 GiB` (`40-Runtime-Deps`) · `dl380-gen10` `2x Xeon Gold 6240` (`72T avx512_vnni`, `1,600 W` PSUs) + `sm_75` `8 GiB` NUMA Node 1 (`PL<=215W`, `lgc 300..1920 MHz`) |

**Progressive lowering:** tile/fuse before bufferize; layout is API; side effects honest.

## Disk evidence contract (`WORKSPACE_JURISDICTION.md` — Lake Routing)

Product Git folders are **not** evidence planes. Persist all review and experiment receipts under `/home/workspace/lakes/<run_id>/evidence/`:

```text
/home/workspace/lakes/<run_id>/evidence/
  INDEX.jsonl
  review/<id>/evidence.json
  review/<id>/REPORT.md
  experiment/<id>/evidence.json
  experiment/<id>/REPORT.md
  experiment/<id>/impl/*.mojo.txt
```

Never claim a structural optimization is done without a real lake evidence pointer.

## Output format

1. Plan (bottleneck + altitude + target substrate `Ms-2080` or `dl380-gen10`)
2. Complete source
3. Host / NUMA / launch wiring
4. Verification command + exit code
5. Lake `review_id` / `experiment_id` path
6. Risks / next knobs

## Depth references

- `references/system-prompt.md` — full agent system prompt (v3)
- `references/kernel-patterns.md` — patterns & anti-patterns (incl. `max.gpu`)
- `references/mlir-evidence.md` — lake-routed evidence + hypothesis protocol
- `references/host-runtime.md` — verified dual-substrate runtime specs (`Ms-2080 sm_86` & `dl380-gen10` `2x Xeon Gold 6240` + `sm_75`)
- `references/colab-bf16-offload.md` — `$0.00`-GCP Colab Pro+ (`L4`/`A100`) unquantized `BF16` offload & dual zero-session teardown runbook
- `references/MOJO_CUDA_SPECIALIST_V3_HOST.md` — host paste SSOT
- `references/MOJO-1-0-MAX-26-5-PROFILE-RESEARCH.md`
- `references/AMPERE-SM86-MOJO-1-0-IMPORT-MIGRATION.md`
- `references/MOJO-CUDA-V3-HUB-POINTER.md`
- `references/GPU-PILOT-LEAF.md` — RMSNorm GPU-pilot contract
- `references/GPU-PILOT-GLOSSARY-AND-SMOKE.md` — smoke token glossary

## Role pack (agents)

For multi-track GPU residual work, spawn specialized roles rather than one
generic agent owning ground + implement + review + optimize:

| Agent | When |
|-------|------|
| `mojo-cuda-implementer` | Write kernels, rebuild, TDD |
| `mojo-cuda-reviewer` | AI-visible + fail-closed review |
| `mojo-cuda-entry-stack` | Dual-entry / Candle attach honesty when that stack is in scope |

Install/activate in `/home/workspace/fractal-deployment/training_orchestrator`: **`orch-max-mojo-pathway`** (Pixi `max-all` + nvidia + kernel env in `40-Runtime-Deps`). Product wall authority remains CUDA twins / `run_ampere_3060_stack` until a `max.gpu` leaf is **measured on the target GPU host**.

profile ≠ residual science.
