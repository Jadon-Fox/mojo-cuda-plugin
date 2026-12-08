# Hub pointer — Mojo+CUDA Specialist v3

**Added:** 2026-08-11  
**GPU-pilot leaf:** 2026-08-22  
**Dual-substrate & lake-routing upgrade:** 2026-12-07  
**Profile:** [`MOJO_CUDA_SPECIALIST_V3_HOST.md`](MOJO_CUDA_SPECIALIST_V3_HOST.md)  
**Host substrates:** [`host-runtime.md`](host-runtime.md)  
**Research:** [`MOJO-1-0-MAX-26-5-PROFILE-RESEARCH.md`](MOJO-1-0-MAX-26-5-PROFILE-RESEARCH.md)  
**Import migration:** [`AMPERE-SM86-MOJO-1-0-IMPORT-MIGRATION.md`](AMPERE-SM86-MOJO-1-0-IMPORT-MIGRATION.md)  
**Pilot:** [`GPU-PILOT-LEAF.md`](GPU-PILOT-LEAF.md)  

| Field | Value |
|-------|-------|
| Modular | Mojo 1.0.0 + MAX 26.5 |
| Product repo | `/home/workspace/fractal-deployment/training_orchestrator` |
| Substrate A (`Ms-2080`) | LXD `40-Runtime-Deps` · `RTX 3060` (`sm_86`, `12 GiB` VRAM, `/usr/bin/nvcc`, `pixi`) |
| Substrate B (`dl380-gen10`) | `172.30.0.5` Ubuntu `26.04.1` · `2x Xeon Silver 4110` (`16C/32T`, `123.29 GiB` ECC DDR4, `-march=skylake-avx512 -mno-avx512vnni`, `0` `vpdp*`) + bare-metal `RTX 2080 TU104` (`sm_75`, `8 GiB` GDDR6 on NUMA Node 1 `0000:86:00.0`, `numactl --cpunodebind=1 --membind=1`, `PL <= 215.0 W`, `lgc 300..1920 MHz`, `2x 500W` PSU `<= 425 W` steady / `<= 450 W` peak) |
| GPU pilot | batched RMSNorm · `rms_norm_max_gpu.mojo` · `UNMEASURED` until host smoke |
| Evidence route | `/home/workspace/lakes/<run_id>/evidence/{review,experiment}/<id>/` (never inside product Git repos) |
| Plugin | 3.2.0 |
| Verification gates | Real host compile + CUDA twin numerical golden parity (`claim_class=compile_golden`); zero Python/Triton on Rule 05 progress path; zero invented `training_verified` / `measured_viability` |

CLI: prefer `MOJO_CUDA_PROFILE_V3=1` when export is wired.
