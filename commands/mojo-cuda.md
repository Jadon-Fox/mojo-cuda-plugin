---
description: Load Mojo+CUDA specialty profile v3 (Mojo 1.0 / max.gpu / Ms-2080 sm_86 + dl380-gen10 sm_75) for this turn
---

Load skill **mojo-cuda** (v3) and follow its method: altitude → AI-visible review →
hypothesis evidence → merge only if supported. New Mojo 1.0 kernels use
`max.gpu.host.DeviceContext` + `std.gpu` thread ids. Product GPU pilot leaf is batched
RMSNorm (`/home/workspace/fractal-deployment/training_orchestrator`), not vector-add.
Route all `evidence/{review,experiment}/<id>/` artifacts to `/home/workspace/lakes/<run_id>/evidence/`
(never inside product Git repositories). Match target silicon strictly (`Ms-2080` LXD `40-Runtime-Deps`
`RTX 3060 sm_86 12 GiB` vs `dl380-gen10` bare-metal `RTX 2080 TU104 sm_75 8 GiB` on NUMA Node 1
`0000:86:00.0`, `PL <= 215.0 W`, `lgc 300..1920 MHz`, `-march=skylake-avx512 -mno-avx512vnni`).
Use agents `mojo-cuda-implementer` / `mojo-cuda-reviewer` / `mojo-cuda-entry-stack` when roles split.
Verification gates: require real host compile + numerical golden parity (`claim_class=compile_golden`); never invent `training_verified`, `measured_viability`, or Python/Triton progress-path green.
