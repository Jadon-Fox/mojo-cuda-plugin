# mojo-cuda: merged architecture (design sketch)

Status: PROPOSED, written before implementation. Deviations are recorded under
"Accepted deviations" at the end. Pattern source:
`security-control-plugin` `docs/design/ARCHITECTURE.md` (branch `feat/fold-console`).

## Problem

`mojo-cuda-plugin` (skill + agents, Markdown) and `mojo-cuda-profile` (a
TanStack Start / Vite app, now `app/`) described one product twice, and the copy
drifted:

- `app/src/lib/profile/content.ts` held the v2 system prompt, kernels, CUDA
  to Mojo map, memory model and playbook as TypeScript strings. The plugin is at
  v3 (Mojo 1.0 / MAX 26.5). `app/.grok/skills/mojo-cuda/` was a third, stale copy.
- Four of the app's server functions were unauthenticated and wrote to
  `process.cwd()/evidence` (`persistReviewEvidence`, `persistExperimentEvidence`,
  `readEvidenceFile`, `listEvidenceTree`, `listEvidence`). `readEvidenceFile` was
  guarded only by `includes("..")`.
- "Findings" carried hard-coded confidence scores (0.72, 0.81, ...). The
  "Experiment lab" marked a hypothesis `supported` by string-matching its own
  embedded source, so no experiment ever ran. `evidence/` shipped seeded output
  of that.
- The skill says durable evidence belongs in `lakes/<run_id>/evidence/`, never in
  product Git repos. The app wrote it into the repo.
- Sandbox residue: `.vercel/output` build artefacts, ~30 unrelated game/image
  skills under `.grok/`, screenshots, a `/workspace` startup script, a 521-line
  sandbox `AGENTS.md`.

## Shape chosen: plugin owns the text, app is viewer + review log

| State | Owner |
| --- | --- |
| Skill, agent and reference text | `skills/`, `agents/` (Markdown only; the app imports it with `?raw`) |
| Plugin identity/version | `plugin.json` (the app imports it) |
| Pattern checks | `app/src/lib/review/patterns.ts`, pure, unit-tested |
| Saved reviews | app Postgres/PGLite, `reviews` table, scoped by `user_id` |
| Real evidence of kernel behaviour | NOT this app. `lakes/<run_id>/evidence/` from a real run on target hardware |

The app never executes kernels and never writes to disk.

## Layout

```
plugin.json marketplace.entry.json README.md
skills/mojo-cuda/{SKILL.md, references/*}   # single source of skill text
agents/*.md  commands/mojo-cuda.md
tests/test_host_runtime_hygiene.py          # existing
app/                                        # viewer + review log
  src/lib/review/{patterns.ts,patterns.test.ts}
  src/lib/plugin-content.ts                 # ?raw imports, no prose
  src/server/reviews.ts                     # saveReview, listReviews: authMiddleware
  migrations/0002_reviews.sql
docs/design/ARCHITECTURE.md
```

## Types (sketch)

```ts
type Confidence = "heuristic";            // a regex cannot be "verified"
interface Hit { ruleId: string; line: number; text: string }
interface Finding {
  ruleId: string; title: string; confidence: Confidence;
  hits: Hit[]; why: string; docRef: string;   // docRef = verified doc URL
}
interface ReviewInput { target: "sm_86" | "sm_75" | "unspecified"; code: string }
function reviewSource(i: ReviewInput): Finding[];   // pure; no score
```

No numeric score, no `supported`/`falsified`: those need a run.

## App rules

- Exactly two server functions (`saveReview`, `listReviews`), both
  `.middleware([authMiddleware])`; every SQL statement has a `user_id` predicate.
- Delete: `experiments.ts`, `ExperimentLab`, `ai-patterns.ts` (scores),
  `evidence-api.ts` (fs), `content.ts`, `system-design.ts`, seeded `evidence/`,
  `.vercel/`, `.grok/`, `screenshots/`, `startup.sh`, sandbox `AGENTS.md`,
  `seed-evidence.mts`, `preview-thumbnail.mjs`, `browser-smoke.mjs`.
- A test asserts every `createServerFn` in `app/src` carries `authMiddleware`.

## Knowledge verification (Context7 `/modular/modular`, 2026-12-16)

Verified: `from max.gpu.host import DeviceContext`; thread/block ids from
`max.gpu` in the current tutorial; `comptime if`; `Pointer[T, MutAnyOrigin]` /
`UnsafePointer[T, MutAnyOrigin]` origin in kernels; `mojo build
--target-accelerator=sm_90`; TMA and WGMMA are documented for Hopper/Blackwell.

Contradicted or unverified: SKILL.md says thread ids come from `std.gpu`; the
docs show `max.gpu`. Host numbers (`dl380-gen10`, PL, `-mno-avx512vnni`,
`MOJO_GPU_PILOT_RMS_OK`) are operator-measured facts the docs cannot confirm.
Both are labelled in SKILL.md under "Verification status".

## Migration order

1. `git subtree add --prefix=app` of `mojo-cuda-profile` main (done, 10 commits).
2. Subtract the items above; `tsc` and build pass.
3. `patterns.ts` + tests; `plugin-content.ts`; UI reduced to Overview, Skill,
   References, Review, History.
4. Two guarded server functions + migration + tests.
5. SKILL.md verification note, README, plugin version bump.
6. Verify (tests, typecheck, build, run), then PR. Do not archive the old repo.

## Accepted deviations

Recorded by the implementer; accepted by the task owner's instruction to apply
the fold pattern end to end.

1. **Experiment lab deleted, not rebuilt.** Its verdicts were string matches on
   its own embedded source. A real experiment needs a compile and a run on
   `Ms-2080` / `dl380-gen10`; the app cannot do that, so the skill's
   `lakes/<run_id>/evidence/` contract stays the only evidence path.
2. **Rules are text matches, not "AI-visible patterns".** The skill still lists
   structural patterns (fusion windows, affine isomorphism). Those need an IR; six
   line-level rules were implemented and the rest are not claimed.
3. **Rule `sm80-feature-on-turing` is unverified** against Modular docs. Its
   `docRef` says so. `barrier-inside-branch` is likewise unverified.
4. **`std.gpu` claim in SKILL.md is contradicted by the docs** (they use
   `max.gpu`). Recorded in SKILL.md "Verification status" rather than silently
   rewritten, since the host paste may reflect an installed MAX the docs lag.
5. **Dev server binds 127.0.0.1**, not the sandbox's `0.0.0.0:8080`. Verified on
   other ports because 8080 was occupied on the host.
6. **`node:test`, not vitest**, to add no dependency. `playwright` and the
   screenshot scripts were removed with the sandbox tooling.
7. **`tests/test_host_runtime_hygiene.py` now skips `node_modules` and build
   output**; it scans the whole repo and the app made that scan meaningless.
8. **better-auth 1.7 port not applied;** the app stays on `^1.4.0` as it was.
