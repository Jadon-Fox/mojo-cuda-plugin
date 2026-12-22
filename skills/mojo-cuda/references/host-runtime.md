# Verified Host Runtime Substrates (`Ms-2080` & `dl380-gen10`)

Match your target host strictly. Never extrapolate occupancy, ISA intrinsics, NUMA locality, or power headroom across the two substrates without live measurement.

## Substrate 1 — `Ms-2080` (`40-Runtime-Deps` LXD Container · Ampere `sm_86`)

| Field | Verified Fact |
|-------|---------------|
| Host / Container | `Ms-2080` → LXD container **`40-Runtime-Deps`** (`nvidia.runtime=true`, `privileged=false`) |
| GPU | **`NVIDIA GeForce RTX 3060`** (`GA106` · Ampere **`sm_86`** · **`12 GiB`** VRAM hard boundary) |
| Toolchain | Container **`/usr/bin/nvcc`** · `pixi` modular environment (Mojo **1.0** / MAX **26.5**) |
| `MODULAR_HOME` | `/opt/generations/workshop-generation` (do not mix legacy `1.0.0b2` std with `1.0` compiler) |
| Product repo | `/home/workspace/fractal-deployment/training_orchestrator` |
| Product kernels | `/home/workspace/fractal-deployment/training_orchestrator/mojo-kernels/` |
| GPU pilot | `mojo/rms_norm_max_gpu.mojo` · `scripts/smoke_max_gpu_rms.sh` |
| `ENTRY_C` SSOT | `model_step_real` (weights / full step) |
| `ENTRY_MOJO` | Dual-entry CUDA `.so` attach + product layer smoke |
| Lake evidence route | `/home/workspace/lakes/<run_id>/evidence/{review,experiment}/<id>/` (never inside product Git repos) |
| Verification gates | Real host compile + CUDA twin numerical golden parity; zero Triton/Python on Rule 05 progress path |

## Substrate 2 — `dl380-gen10` (`172.30.0.5` · Ubuntu `26.04.1` Bare-Metal · Dual Xeon + Turing `sm_75`)

| Field | Verified Fact (Doc 14 Live Receipts `Exp 1–4`) |
|-------|-----------------------------------------------|
| Host / OS | **`dl380-gen10`** (`172.30.0.5`, iLO 5 `172.30.0.4` `v3.23`, Ubuntu **`26.04.1`** LTS bare-metal) |
| CPU & Memory | **`2x Intel Xeon Gold 6240`** @ `2.60 GHz` (`36C/72T`, Cascade Lake, **`2` NUMA nodes**: Node 0 `0-17,36-53`, Node 1 `18-35,54-71`, **`72/72` `avx512_vnni`**, **`123.29 GiB`** ECC DDR4) |
| CPU ISA Rule | Native `dl380-gen10` builds use **`-march=cascadelake`** (`avx512_vnni`, `1,150 GMAC/s`); restrict **`-march=skylake-avx512 -mno-avx512vnni`** (or runtime CPUID dispatch) strictly to **cross-host binaries shared with `Ms-2080`** |
| GPU & PCIe Bus | Bare-metal **`NVIDIA GeForce RTX 2080 TU104`** (Turing **`sm_75`**, `46` SMs, **`8 GiB`** GDDR6 on **NUMA Node 1**, PCIe **`0000:86:00.0`**) |
| NUMA & Core Affinity | **`numactl --cpunodebind=1 --membind=1`** + `cudaHostRegister` pinned DMA (`7.8708 GB/s` H2D, `8.4030 GB/s` D2H) + 1:1 physical `core_id` pinning via `/sys/devices/system/cpu/cpu*/topology/core_id` (Node 1 first) |
| GPU Power & Clocks | **`PL <= 215.0 W`** · locked graphics clock **`lgc 300..1920 MHz`** · **NEVER** apply `gpu-unlock` on `TU104` (`SEC2 error=-110` BAR0 hang; stock `sm_75` `INT8->INT32 wmma` is uncapped) |
| Server PSU Envelope | **`1,600 W` (`2x 800 W` redundant) HPE PSUs** (`~115 W` idle, `~237 W` typical load; host telemetry `/sys/class/hwmon/hwmon1/power1_average` in uW) |
| Multi-Worker & Coalescing | Mode A (NUMA Multi-Stream) & Mode B (OS child processes + CUDA MPS); pack sub-byte `GLINT` planes `>= 16 B/warp` (`32 B` GDDR6 sector law) with 2-threshold KKT residency |
| Lake evidence route | `/home/workspace/lakes/<run_id>/evidence/{review,experiment}/<id>/` |
| Architectural boundaries | No `sm_80+` (`cp.async`, BF16 MMA) or `sm_90` (TMA/WGMMA) ops on `sm_75`; offload `>8–12 GiB` unquantized `BF16` probes via `references/colab-bf16-offload.md` |

## Standing Non-Equivalence Guards

- Upstream Modular `SM 8.0+` notes describe MAX portability targets, **never** a local occupancy claim on `dl380-gen10` (`sm_75`).
- Product Git repositories under `/home/workspace/fractal-deployment/<repo>/` hold code, scripts, tests, and durable architecture documents only — **never** run outputs or `evidence/` dumps (`WORKSPACE_JURISDICTION.md`).

## Personas

Optional host overlay (when present): `~/.grok/personas/_host_overlay_mojo_cuda.md` · `~/.grok/personas/README_MOJO_CUDA.md`. Prefer **v3** (`MOJO_CUDA_PROFILE_V3=1`).
