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
| Host / OS | **`dl380-gen10`** (`172.30.0.5`, Ubuntu **`26.04.1`** LTS bare-metal) |
| CPU & Memory | **`2x Intel Xeon Silver 4110`** @ `2.10 GHz` (`16C/32T`, **`2` NUMA nodes**, **`123.29 GiB`** ECC DDR4) |
| Mandatory CPU ISA | **`-march=skylake-avx512 -mno-avx512vnni`** — **`0` `vpdp*` VNNI ops** required (verify via `objdump -d`) |
| GPU & PCIe Bus | Bare-metal **`NVIDIA GeForce RTX 2080 TU104`** (Turing **`sm_75`**, `46` SMs, **`8 GiB`** GDDR6 on **NUMA Node 1**, PCIe **`0000:86:00.0`**) |
| NUMA & DMA Affinity | **`numactl --cpunodebind=1 --membind=1`** (or `SYS_mbind:MPOL_BIND` Node 1) + `cudaHostRegister` pinned DMA (`7.8708 GB/s` H2D, `8.4030 GB/s` D2H, `-45.7%` `4 KiB` D2H `p99` vs Node 0) |
| GPU Power & Clocks | **`PL <= 215.0 W`** · locked graphics clock **`lgc 300..1920 MHz`** (`hw_power_brake_or_thermal_slowdown == false`) |
| Server PSU Envelope | **`2x 500W` (`1+1` redundant) HPE PSUs:** **`<= 425 W` steady** (`85%`) / **`<= 450 W` peak** (`90%`), `Fully Redundant` required (`K=8` verified at `360.0 W` peak) |
| Multi-Worker Concurrency | Mode A (NUMA Multi-Stream) & Mode B (OS child processes + CUDA MPS with deterministic `worker_id` merge and `try/finally` clean MPS teardown) |
| Lake evidence route | `/home/workspace/lakes/<run_id>/evidence/{review,experiment}/<id>/` |
| Architectural boundaries | No `sm_80+` (`cp.async`, BF16 MMA) or `sm_90` (TMA/WGMMA) ops on `sm_75`; `TU104` Tensor Cores support `FP16-acc16` / `FP16-acc32` |

## Standing Non-Equivalence Guards

- Upstream Modular `SM 8.0+` notes describe MAX portability targets, **never** a local occupancy claim on `dl380-gen10` (`sm_75`).
- Product Git repositories under `/home/workspace/fractal-deployment/<repo>/` hold code, scripts, tests, and durable architecture documents only — **never** run outputs or `evidence/` dumps (`WORKSPACE_JURISDICTION.md`).

## Personas

Optional host overlay (when present): `~/.grok/personas/_host_overlay_mojo_cuda.md` · `~/.grok/personas/README_MOJO_CUDA.md`. Prefer **v3** (`MOJO_CUDA_PROFILE_V3=1`).
