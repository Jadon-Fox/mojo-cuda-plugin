# mojo-cuda

Grok Build **specialty unit**: Mojo + CUDA + MLIR coding profile **v3**
(Mojo **1.0** / MAX **26.5**, `max.gpu.*`, `Ms-2080` Ampere **`sm_86`** + `dl380-gen10` Turing **`sm_75`**).

## What this is

| Piece | Role |
| --- | --- |
| **Skill** `mojo-cuda` | How the agent writes/reviews GPU kernels (altitude, AI-visible patterns, lake-routed disk evidence, Mojo 1.0 + CUDA law) |
| **Agents** | `mojo-cuda-implementer` · `mojo-cuda-reviewer` · `mojo-cuda-entry-stack` |
| **Refs** | v3 host law, import migration, kernel-patterns, mlir-evidence, GPU-pilot leaf, dual-substrate `host-runtime.md` |

## Verified Execution Substrates

1. **`Ms-2080` (`40-Runtime-Deps` LXD container):** `NVIDIA GeForce RTX 3060` (`GA106`, Ampere `sm_86`, `12 GiB` VRAM hard boundary, container `/usr/bin/nvcc`, `pixi` Mojo 1.0 / MAX 26.5).
2. **`dl380-gen10` (`172.30.0.5`, Ubuntu `26.04.1` bare-metal):** `2x Intel Xeon Silver 4110` (`16C/32T`, 2 NUMA nodes, `123.29 GiB` ECC DDR4, `-march=skylake-avx512 -mno-avx512vnni`, `0` `vpdp*` ops) + bare-metal `NVIDIA GeForce RTX 2080 TU104` (`sm_75`, `8 GiB` GDDR6 on **NUMA Node 1** `0000:86:00.0`, `numactl --cpunodebind=1 --membind=1`, `PL <= 215.0 W`, `lgc 300..1920 MHz`, `2x 500W` redundant PSUs `<= 425 W` steady / `<= 450 W` peak).

## What this is not

- Not a training orchestrator
- Not product train/serve green by itself
- Not a workbench vector-add as orchestrator progress
- Not `training_verified` / `measured_viability` / Unsloth-beat

## Install (local hub path)

```bash
grok plugin install /home/workspace/fractal-deployment/mojo-cuda-plugin --trust
```

Reload plugins in-session (`r` on Plugins tab) or start a new session.

## App (`app/`)

A TanStack Start viewer for this plugin's own Markdown plus a saved-review log.
It imports `skills/`, `agents/` and `plugin.json` directly, so the skill text has
one home. Folded in from `mojo-cuda-profile` with its history
(`git subtree add`). Design and deviations: `docs/design/ARCHITECTURE.md`.

```bash
cd app && npm ci && npm test && npx tsc --noEmit && npx vite build
```

Review findings are line-level text matches labelled `heuristic`. They are not
measurements and not evidence of kernel behaviour.

## Skill sync on host

Portable skill text is synced with `~/.grok/skills/mojo-cuda/` and vaulted in `~/.gemini/config/plugins/mojo-cuda/skill-vault/mojo-cuda/` (`PLG-VAULT-1`). Re-copy from this repository’s `skills/mojo-cuda/` when updating.

## GPU pilot (`Ms-2080` `40-Runtime-Deps`)

Product leaf is **batched RMSNorm** under `max.gpu.host.DeviceContext` + `std.gpu`
thread ids — not vector-add. CUDA twin: `launch_rms_norm_batch` in
`/home/workspace/fractal-deployment/training_orchestrator/mojo-kernels/cuda/rms_norm_batch_ffi.cu`.

Inside `40-Runtime-Deps` (`RTX 3060 sm_86`):

```bash
cd /home/workspace/fractal-deployment/training_orchestrator
bash mojo-kernels/scripts/smoke_max_gpu_rms.sh
```

`MOJO_GPU_PILOT_RMS_OK` is a **compile+golden** token, not `training_verified`.
Durable review/experiment receipts route to `/home/workspace/lakes/<run_id>/evidence/` (never inside product Git repositories per `WORKSPACE_JURISDICTION.md`).

## Codename / version

- Codename (workbench lineage): `grok-build-mojo-cuda`
- Plugin version: **3.3.0**
- Profile: **v3**

## License

MIT — see [LICENSE](./LICENSE).
