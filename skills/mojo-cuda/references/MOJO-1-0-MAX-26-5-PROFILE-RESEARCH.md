# Mojo 1.0 + MAX 26.5 — Mojo+CUDA profile research digest

**Stamp:** 2026-08-11 (updated 2026-12-07 for dual-substrate & lake routing)  
**Method:** Twinglass expand → disconfirm → contract + upstream Modular 1.0 / MAX 26.5 verification  
**Applies to:** `MOJO_CUDA_SPECIALIST_V3_HOST.md`  
profile ≠ product residual science  

---

## Telos

Ground the Mojo+CUDA specialist profile in **Mojo 1.0 stable** (Modular platform **26.5**), GPU package rehome (`max.gpu.*`), verified dual-substrate silicon boundaries (`Ms-2080` `RTX 3060 sm_86` + `dl380-gen10` `2x Xeon 4110` / `RTX 2080 sm_75`), and lake-routed disk evidence.

---

## Sources (warranted)

| Claim | Necessary because | Source |
|-------|-------------------|--------|
| Mojo 1.0.0 ships with stability policy + GPU package move | Profile import paths must not teach dead `std.gpu.host` as primary | [mojolang.org/releases/v1.0.0](https://mojolang.org/releases/v1.0.0/) · [docs.modular.com/releases/v26.5](https://docs.modular.com/releases/v26.5/) |
| `std.gpu.host` → `max.gpu.host`; layout bundled with MAX | Kernel templates break without rehome | MAX 26.5 changelog |
| `Int`/`UInt` not DevicePassable — use fixed-width | Silent miscompile risk on GPU kernels | Mojo 1.0 + MAX 26.5 |
| Pointer unification (`Pointer` + `unsafe_*`) | Stop teaching `UnsafePointer` as default | Mojo 1.0 changelog |
| `comptime` replaces `@parameter` for compile-time | Agent-generated kernels need current metaprogramming | Modular 26.2+ language notes |
| Modular skills: kernel translate + model serve/bringup | Agents use upstream Modular skills alongside local laws | [github.com/modular/skills](https://github.com/modular/skills) |
| `Ms-2080` `RTX 3060` = `sm_86` (`12 GiB` in `40-Runtime-Deps`) | No Hopper TMA/WGMMA on `sm_86` | `Ms-2080` host verification |
| `dl380-gen10` `RTX 2080 TU104` = `sm_75` (`8 GiB` on NUMA Node 1 `0000:86:00.0`, `PL<=215W`, `lgc 300..1920 MHz`) + `2x Xeon 4110` (`-mno-avx512vnni`, `0` `vpdp*`) | Enforces NUMA Node 1 DMA pinning and `2x 500W` (`<=425W/450W`) redundant PSU safety | Doc 14 live `dl380-gen10` receipts (`Exp 1–4`) |
| ORNL SC25: Mojo competitive memory-bound vs CUDA/HIP | Evidence for Mojo-first, not CUDA-only | arXiv:2509.21039 |

---

## Pattern markers (ration bank)

| ID | Marker |
|----|--------|
| M-IMPORT-MAX-GPU | Prefer `from max.gpu.host import DeviceContext` (and `max.gpu.*`); keep thread IDs on `std.gpu` |
| M-FIXED-WIDTH | Kernel params use `Int32`/`UInt32`/SIMD/`TileTensor` — never platform `Int` as DevicePassable |
| M-POINTER-SAFE | `Pointer` + explicit `unsafe_*`; no implicit `UnsafeAnyOrigin` |
| M-COMPTIME | Tile lattices via `comptime` / `comptime if` / `comptime for` |
| M-LAYOUT-TENSOR | `TileTensor` / `LayoutTensor` (MAX-bundled) before raw aspace soup |
| M-SPAN-ASPACE | `Span[..., address_space=...]` for shared surfaces |
| M-CUDA-TWIN | CUDA/host golden before Mojo promote; KD-16 no raw Lt handles in Mojo |
| M-SILICON-EXACT | No `sm_90` TMA/WGMMA on `Ms-2080` `sm_86`; no `sm_80+` ops or `vpdp*` VNNI on `dl380-gen10` `sm_75` |
| M-LAKE-EVIDENCE | Route `review_id` + `experiment_id` to `/home/workspace/lakes/<run_id>/evidence/` (never inside Git repos) |
| M-THREE-BOOKS | Wall ms / FLOPS ≠ $\Phi_E$; never invent `training_verified` / `measured_viability` |

---

## Disconfirm (what we refuse)

| Tempting claim | Why refuse |
|----------------|------------|
| “Mojo 1.0 = product `training_verified`” | Language release ≠ orchestrator residual science |
| “`max.gpu` = drop-in CUDA graphs full step” | Capture topology still product-owned; fidelity bar independent |
| “Multi-vendor means one binary wins all silicon” | MMA/async/NUMA primitives differ; measure per target (`Ms-2080` vs `dl380-gen10`) |
| “`std.gpu.host` still canonical in legacy snippets” | Changelog rehome is authority for new code |
| “Agent skills alone close H-TILE / fuse” | Goldens + lake receipts still required |

---

## Migration checklist (kernel code)

```text
[ ] Imports: max.gpu.host / max.gpu.compute / max.gpu.memory / max.gpu.sync (+ std.gpu thread ids)
[ ] Layout: MAX-bundled layout / TileTensor / LayoutTensor.as_imm() (not get_immutable())
[ ] Types: fixed-width DevicePassable args (Int32 / UInt32 / SIMD / TileTensor)
[ ] Pointers: Pointer + unsafe_* only where needed
[ ] Metaprogramming & functions: comptime (not @parameter) and def (not fn) for new Mojo 1.0 code
[ ] Target: --target-accelerator=sm_86 on Ms-2080 (40-Runtime-Deps); -arch=sm_75 -march=skylake-avx512 -mno-avx512vnni + NUMA Node 1 on dl380-gen10
[ ] Goldens: CUDA twin or host ref before promote
[ ] Evidence: /home/workspace/lakes/<run_id>/evidence/{review,experiment}/<id>/
[ ] Verification gates: real host golden parity; zero Python on Rule 05 progress path; zero invented training_verified / measured_viability
```

---

## Non-claims

Research digest ≠ `training_verified` · ≠ `measured_viability` · ≠ Unsloth-beat · ≠ full residual-body graph default · ≠ energy/exergy identity from wall time.
