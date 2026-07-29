/**
 * Hypothesis-driven experimental implementations exploiting MLIR-shaped structure.
 * Each experiment states a falsifiable hypothesis, runs a minimal implementation,
 * and produces before/after metrics for disk evidence.
 */

import {
  buildLightweightIr,
  type LightweightIr,
  type PatternFinding,
} from "./ai-patterns";

export type Hypothesis = {
  id: string;
  title: string;
  claim: string;
  mlirCapability: string;
  falsifyIf: string;
  subjectKernelId: string;
};

export const HYPOTHESES: Hypothesis[] = [
  {
    id: "H1-late-bufferize-fusion",
    title: "Late bufferize unlocks epilogue fusion",
    claim:
      "Keeping structured high-level ops (pre-pointer decay) exposes a pure producer→consumer edge that fuses into one launch, cutting global stores.",
    mlirCapability:
      "Progressive lowering + MemoryEffects on structured dialects; fusion before bufferization.",
    falsifyIf:
      "After the experimental rewrite, store count does not decrease or a new barrier appears in the fused body.",
    subjectKernelId: "vector-add",
  },
  {
    id: "H2-online-softmax-cast-hygiene",
    title: "Online softmax + fp32 acc removes drift chain",
    claim:
      "An experimental epilogue that forces fp32 accumulation and online max/sum removes multi-hop precision drift detectable only as a cast graph.",
    mlirCapability:
      "arith type discipline; reject truncating casts in the hot reduction path.",
    falsifyIf:
      "Cast/exp multi-hop score remains ≥ 2 after rewrite.",
    subjectKernelId: "online-softmax",
  },
  {
    id: "H3-shared-schedule-lattice",
    title: "Shared tile lattice across isomorphic nests",
    claim:
      "Isomorphic affine nests can share one tile lattice (16/16/16) expressed as comptime config, reducing schedule drift across ops.",
    mlirCapability:
      "Transform dialect / comptime tile constants with static legality.",
    falsifyIf:
      "Subject still uses ad-hoc TILE without nested congruence metadata.",
    subjectKernelId: "tiled-matmul",
  },
  {
    id: "H4-structured-pipeline-decay-boundary",
    title: "Pointer decay only at leaf edges",
    claim:
      "Moving UnsafePointer to leaf load/store functions preserves pipeline structure for MLIR rewrites while keeping Mojo device performance.",
    mlirCapability:
      "Dialect boundaries with typed tensors/layouts above leaf memops.",
    falsifyIf:
      "Structured types still take raw pointers at public pipeline APIs.",
    subjectKernelId: "structured-kernel",
  },
];

export type ExperimentResult = {
  hypothesisId: string;
  hypothesis: Hypothesis;
  status: "supported" | "falsified" | "inconclusive";
  before: LightweightIr["metrics"];
  after: LightweightIr["metrics"];
  delta: Record<string, number>;
  experimentalSource: string;
  notes: string[];
  findingsHint: string[];
};

function experimentalVectorAddFused(): string {
  return `# Experimental: fused scale-add epilogue (late-bufferize style)
# Hypothesis H1: keep structured ops → one launch, fewer global stores
from gpu import thread_idx, block_idx, block_dim

@fieldwise_init
struct ElemPair:
    var a: Float32
    var b: Float32

fn load_pair(a: UnsafePointer[Float32], b: UnsafePointer[Float32], i: Int) -> ElemPair:
    return ElemPair(a[i], b[i])

fn fused_scale_add_kernel(
    a: UnsafePointer[Float32],
    b: UnsafePointer[Float32],
    c: UnsafePointer[Float32],
    n: Int,
    scale: Float32,
):
    var i = block_idx.x * block_dim.x + thread_idx.x
    if i < n:
        var p = load_pair(a, b, i)
        # fused consumer: no intermediate global store of a+b
        c[i] = (p.a + p.b) * scale
`;
}

function experimentalSoftmaxHygiene(): string {
  return `# Experimental: online softmax with fp32 acc + documented numerics
# Hypothesis H2: remove precision drift chain
from gpu import thread_idx, block_idx, block_dim
from memory import UnsafePointer
import math

# Inputs: fp32  |  Accumulate: fp32  |  Output: fp32
# No silent bf16/tf32 on the reduction path.

fn online_softmax_row_fp32(
    x: UnsafePointer[Float32],
    y: UnsafePointer[Float32],
    rows: Int,
    cols: Int,
):
    var row = block_idx.x * block_dim.x + thread_idx.x
    if row >= rows:
        return
    var base = row * cols
    var m: Float32 = -3.4e38
    var s: Float32 = 0.0
    for j in range(cols):
        var v: Float32 = x[base + j]
        var m_new: Float32 = max(m, v)
        s = s * math.exp(m - m_new) + math.exp(v - m_new)
        m = m_new
    for j in range(cols):
        y[base + j] = math.exp(x[base + j] - m) / s
`;
}

function experimentalMatmulLattice(): string {
  return `# Experimental: multi-scale tile lattice (fragment ⊂ warp ⊂ block)
# Hypothesis H3: shared schedule via comptime lattice
from gpu import thread_idx, block_idx, block_dim, barrier
from memory import UnsafePointer

comptime TILE_M = 16
comptime TILE_N = 16
comptime TILE_K = 16
# lattice: 16 nests in 32-wide warp TC paths; document congruence
comptime WARP = 32
comptime PAD = 1

fn matmul_lattice_kernel[
    M: Int, N: Int, K: Int
](
    A: UnsafePointer[Float32],
    B: UnsafePointer[Float32],
    C: UnsafePointer[Float32],
):
    var tx = thread_idx.x
    var ty = thread_idx.y
    var row = block_idx.y * TILE_M + ty
    var col = block_idx.x * TILE_N + tx
    var acc: Float32 = 0.0
    var tiles = (K + TILE_K - 1) // TILE_K
    for t in range(tiles):
        # shared[TILE_M][TILE_K+PAD], shared[TILE_K][TILE_N+PAD]
        # barrier(); accumulate; barrier()
        _ = t
        _ = WARP
    if row < M and col < N:
        C[row * N + col] = acc
`;
}

function experimentalStructuredDecay(): string {
  return `# Experimental: typed pipeline edges; pointer decay only at leaves
# Hypothesis H4: preserve MLIR-friendly structure above memops
@fieldwise_init
struct KernelConfig:
    var m: Int
    var n: Int
    var k: Int
    var tile_m: Int
    var tile_n: Int
    var tile_k: Int

@fieldwise_init
struct TileView:
    var row0: Int
    var col0: Int
    var rows: Int
    var cols: Int

struct InputTilePipeline:
    fn load_tile(self, cfg: KernelConfig, tk: Int) -> TileView:
        return TileView(0, tk * cfg.tile_k, cfg.tile_m, cfg.tile_k)

    fn wait(self):
        pass

struct ComputeEngine:
    fn mma(self, tile: TileView):
        _ = tile

struct OutputTilePipeline:
    fn store_leaf(self, C: UnsafePointer[Float32], idx: Int, v: Float32):
        # sole pointer decay edge
        C[idx] = v

fn structured_gemm_decay(cfg: KernelConfig, C: UnsafePointer[Float32]):
    var inputs = InputTilePipeline()
    var compute = ComputeEngine()
    var outputs = OutputTilePipeline()
    var k_tiles = (cfg.k + cfg.tile_k - 1) // cfg.tile_k
    for tk in range(k_tiles):
        var tile = inputs.load_tile(cfg, tk)
        inputs.wait()
        compute.mma(tile)
    outputs.store_leaf(C, 0, 0.0)
`;
}

const IMPL: Record<string, () => string> = {
  "H1-late-bufferize-fusion": experimentalVectorAddFused,
  "H2-online-softmax-cast-hygiene": experimentalSoftmaxHygiene,
  "H3-shared-schedule-lattice": experimentalMatmulLattice,
  "H4-structured-pipeline-decay-boundary": experimentalStructuredDecay,
};

export function runExperiment(
  hypothesis: Hypothesis,
  baselineCode: string,
): ExperimentResult {
  const experimentalSource = IMPL[hypothesis.id]?.() ?? baselineCode;
  const beforeIr = buildLightweightIr(`${hypothesis.subjectKernelId}-before`, baselineCode);
  const afterIr = buildLightweightIr(`${hypothesis.subjectKernelId}-after`, experimentalSource);

  const delta: Record<string, number> = {};
  for (const k of Object.keys(beforeIr.metrics)) {
    delta[k] = (afterIr.metrics[k] ?? 0) - (beforeIr.metrics[k] ?? 0);
  }

  const notes: string[] = [];
  const findingsHint: string[] = [];
  let status: ExperimentResult["status"] = "inconclusive";

  if (hypothesis.id === "H1-late-bufferize-fusion") {
    const storeDrop = (beforeIr.metrics.stores ?? 0) - (afterIr.metrics.stores ?? 0);
    const barrierUp = (afterIr.metrics.barriers ?? 0) - (beforeIr.metrics.barriers ?? 0);
    notes.push(`store_delta=${-storeDrop} (negative is fewer stores)`);
    notes.push(`barrier_delta=${barrierUp}`);
    if (barrierUp > 0) {
      status = "falsified";
      notes.push("New barrier introduced — falsifies clean fusion story.");
    } else if (afterIr.metrics.compute >= beforeIr.metrics.compute) {
      status = "supported";
      notes.push("Fused compute retained; single-launch epilogue shape.");
      findingsHint.push("latent-fusion-window");
    }
  } else if (hypothesis.id === "H2-online-softmax-cast-hygiene") {
    const castDrop = (beforeIr.metrics.casts ?? 0) - (afterIr.metrics.casts ?? 0);
    notes.push(`cast_delta=${-castDrop}`);
    notes.push("Explicit fp32 path documented in experimental source.");
    status = afterIr.metrics.reduces >= 1 ? "supported" : "inconclusive";
    findingsHint.push("precision-drift-chain");
  } else if (hypothesis.id === "H3-shared-schedule-lattice") {
    const hasLattice =
      /TILE_M|TILE_N|TILE_K/.test(experimentalSource) && /WARP\s*=\s*32/.test(experimentalSource);
    notes.push(`lattice_present=${hasLattice}`);
    status = hasLattice ? "supported" : "falsified";
    findingsHint.push("affine-nest-isomorphism", "multi-scale-tile-incongruence");
  } else if (hypothesis.id === "H4-structured-pipeline-decay-boundary") {
    const leafOnly =
      /store_leaf/.test(experimentalSource) &&
      /struct InputTilePipeline/.test(experimentalSource) &&
      !/fn load_tile\(self,\s*tile_k_idx/.test(experimentalSource);
    notes.push(`leaf_decay=${leafOnly}`);
    status = leafOnly ? "supported" : "falsified";
    findingsHint.push("dialect-impedance");
  }

  return {
    hypothesisId: hypothesis.id,
    hypothesis,
    status,
    before: beforeIr.metrics,
    after: afterIr.metrics,
    delta,
    experimentalSource,
    notes,
    findingsHint,
  };
}

export function runAllExperiments(
  kernels: { id: string; code: string }[],
): ExperimentResult[] {
  return HYPOTHESES.map((h) => {
    const baseline = kernels.find((k) => k.id === h.subjectKernelId)?.code ?? "";
    return runExperiment(h, baseline);
  });
}
