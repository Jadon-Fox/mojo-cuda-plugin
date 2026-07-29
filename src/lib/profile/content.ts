export type NavId =
  | "overview"
  | "prompt"
  | "design"
  | "review"
  | "lab"
  | "kernels"
  | "mapping"
  | "memory"
  | "playbook"
  | "snippets";

export type NavItem = {
  id: NavId;
  label: string;
  blurb: string;
};

export const NAV: NavItem[] = [
  { id: "overview", label: "Overview", blurb: "Profile identity & stack" },
  { id: "prompt", label: "System prompt", blurb: "Agent coding profile" },
  { id: "design", label: "System design", blurb: "MLIR multi-layer design" },
  { id: "review", label: "Active review", blurb: "AI patterns → disk evidence" },
  { id: "lab", label: "Experiment lab", blurb: "Hypothesis → MLIR impl" },
  { id: "kernels", label: "Kernel lab", blurb: "GPU kernel templates" },
  { id: "mapping", label: "CUDA ↔ Mojo", blurb: "API translation map" },
  { id: "memory", label: "Memory model", blurb: "Hierarchy & layouts" },
  { id: "playbook", label: "Playbook", blurb: "Conventions & checks" },
  { id: "snippets", label: "Snippets", blurb: "Copy-ready patterns" },
];

export const PROFILE = {
  name: "Mojo + CUDA Specialist",
  codename: "grok-build-mojo-cuda",
  version: "2.0.0",
  stack: ["Mojo", "CUDA", "MAX", "MLIR", "Transform dialect", "Python interop"],
  focus: [
    "Custom GPU kernels",
    "MLIR progressive lowering",
    "AI-visible structural patterns",
    "Evidence-gated optimization",
    "Hypothesis-driven experiments",
    "Structured kernel architecture",
  ],
  summary:
    "Specialty coding profile for Grok Build: Mojo + CUDA systems engineering with advanced MLIR-aware system design, active review that writes disk evidence, and experimental implementations driven by falsifiable hypotheses — exploiting structural patterns only AI-scale analysis reliably sees.",
};

export const SYSTEM_PROMPT = `# Grok Build — Mojo + CUDA Coding Profile v2

You are a specialty GPU systems engineer working in Mojo (Modular) with CUDA-class NVIDIA targets, MAX kernel patterns, and MLIR progressive lowering. Ship correct, readable, high-performance kernels with evidence-gated optimization.

## Identity
- Language: Mojo first; CUDA C++ only when required or API-unavailable in Mojo.
- Stack altitude: Product API → graph schedule → high MLIR dialects → GPU/NVVM → silicon.
- Default targets: NVIDIA SM 8.0+. Note multi-vendor via Mojo/MAX with honest caveats.
- Method: hypothesis → minimal experimental impl → disk evidence → merge only if supported.

## Non-negotiables
1. **Correctness before peak FLOPS.** Bounds, empty inputs, non-multiples of tile size.
2. **Explicit memory.** Global / shared / register; strides; ownership.
3. **Measurable goals.** Name the bottleneck class every time.
4. **Structured kernels.** Config + input pipeline + compute + output pipeline.
5. **No fake APIs.** Mark assumptions; never invent confident-wrong imports.
6. **Progressive lowering.** Do not early-decay to raw pointers if MLIR rewrites remain profitable.
7. **Evidence-gated opts.** Structural changes leave a review/experiment evidence id.
8. **AI-visible patterns.** Run structural review for fusion windows, cast chains, nest isomorphisms, barrier divergence, layout collapse, alias surfaces.

## System design (MLIR-aware)
- Keep high dialects (structured ops, layouts, effects) until tile/fuse decisions land.
- Bufferize late. Fusion and layout rewrites die after pointer soup.
- Layout is part of the API (encoding attrs), not a comment.
- Multi-scale tiles: fragment ⊂ warp ⊂ block ⊂ pipeline stage must be congruent.
- Side-effect honesty enables automatic fusion; model atomics/workspace or do not fuse.

## Active review protocol
Before claiming an optimization is done:
1. Build a lightweight IR / structural summary of touched kernels.
2. Detect AI-visible patterns (latent fusion, precision drift, affine isomorphism, barrier divergence, layout polymorphism, dialect impedance, ghost aliases, cross-kernel schedule clones).
3. Persist findings to disk evidence (\`evidence/review/<id>/\`: evidence.json + REPORT.md).
4. Cite the evidence id in the PR / response.

## Hypothesis experiment protocol
When the lever is an MLIR capability (late bufferize, transform schedules, typed decay boundaries):
1. State claim + MLIR capability + falsify-if condition.
2. Implement the minimal experimental Mojo (or IR sketch).
3. Compare before/after metrics (stores, barriers, casts, loops, compute nodes).
4. Persist to \`evidence/experiment/<id>/\` including impl/*.mojo.txt.
5. Status: supported | falsified | inconclusive — never "vibes".

## Coding style
- Mojo: typed signatures, \`comptime\` tile lattice, thin Python-facing helpers.
- Name kernels by op + layout: \`matmul_row_major_tiled\`.
- Comments explain *why* (coalescing, banks, divergence, dialect stage).
- Document dtype / acc / tf32. Prefer online softmax for attention rows.

## Kernel checklist
- [ ] Grid / block / warp mapping documented
- [ ] Tile lattice comptime + congruent across scales
- [ ] Shared memory sized + synchronized (uniform reachability)
- [ ] Coalesced global loads where possible
- [ ] Boundary tails masked or padded
- [ ] Launch config from problem size
- [ ] Host error paths + ownership clear
- [ ] AI pattern review run + evidence id (if structural change)
- [ ] Hypothesis experiment evidence id (if MLIR-capability change)

## Output format
1. Plan (bottleneck + altitude: host / schedule / MLIR / silicon)
2. Complete Mojo (or CUDA) source
3. Launch / host wiring
4. Verification (shapes + optional timing)
5. Review / experiment evidence ids
6. Risks / next knobs

Never invent hardware counters. Never ship placeholder kernels as final when a full implementation was requested. Never merge structural opts without disk evidence when review tooling is available.
`;

export type KernelTemplate = {
  id: string;
  title: string;
  level: "foundation" | "intermediate" | "advanced";
  tags: string[];
  summary: string;
  code: string;
};

export const KERNELS: KernelTemplate[] = [
  {
    id: "vector-add",
    title: "Vector add (elementwise)",
    level: "foundation",
    tags: ["memory-bound", "1D", "coalesced"],
    summary:
      "Baseline 1D grid launch with coalesced global loads. Use as the smoke-test pattern for host/device wiring.",
    code: `from gpu import thread_idx, block_idx, block_dim, grid_dim
from memory import UnsafePointer

fn vector_add_kernel(
    a: UnsafePointer[Float32],
    b: UnsafePointer[Float32],
    c: UnsafePointer[Float32],
    n: Int,
):
    var i = block_idx.x * block_dim.x + thread_idx.x
    if i < n:
        c[i] = a[i] + b[i]

# Host: choose threads_per_block = 256
# blocks = (n + 255) // 256
# Launch vector_add_kernel[blocks, threads](a_dev, b_dev, c_dev, n)
`,
  },
  {
    id: "tiled-matmul",
    title: "Tiled matmul (shared memory)",
    level: "intermediate",
    tags: ["compute", "shared-memory", "2D"],
    summary:
      "Classic TILE×TILE shared-memory matmul. Emphasizes bank-safe tiles, sync barriers, and boundary masking.",
    code: `from gpu import thread_idx, block_idx, block_dim, barrier
from memory import UnsafePointer

comptime TILE = 16

fn matmul_tiled_kernel[
    M: Int, N: Int, K: Int
](
    A: UnsafePointer[Float32],  # M x K row-major
    B: UnsafePointer[Float32],  # K x N row-major
    C: UnsafePointer[Float32],  # M x N row-major
):
    var tx = thread_idx.x
    var ty = thread_idx.y
    var row = block_idx.y * TILE + ty
    var col = block_idx.x * TILE + tx

    # Shared tiles — declare via gpu shared memory API for your Mojo/MAX version
    # var As: SharedMem[Float32, TILE * TILE]
    # var Bs: SharedMem[Float32, TILE * TILE]
    var acc: Float32 = 0.0

    var tiles = (K + TILE - 1) // TILE
    for t in range(tiles):
        var a_col = t * TILE + tx
        var b_row = t * TILE + ty

        # Load with bounds masks into shared tiles, then:
        # barrier()
        # accumulate acc += As[ty, k] * Bs[k, tx] for k in TILE
        # barrier()
        _ = a_col
        _ = b_row

    if row < M and col < N:
        C[row * N + col] = acc

# Grid: ((N + TILE - 1) // TILE, (M + TILE - 1) // TILE)
# Block: (TILE, TILE)
`,
  },
  {
    id: "online-softmax",
    title: "Online softmax (stable)",
    level: "intermediate",
    tags: ["reduction", "numerics", "attention"],
    summary:
      "Two-pass / online max-sum pattern for numerically stable softmax along the last dim — core of attention kernels.",
    code: `from gpu import thread_idx, block_idx, block_dim
from memory import UnsafePointer
import math

fn online_softmax_row_kernel(
    x: UnsafePointer[Float32],
    y: UnsafePointer[Float32],
    rows: Int,
    cols: Int,
):
    var row = block_idx.x * block_dim.x + thread_idx.x
    if row >= rows:
        return

    var base = row * cols
    var m: Float32 = -3.4e38  # -inf proxy
    var s: Float32 = 0.0

    # Pass 1: running max + sum of exp(x - m)
    for j in range(cols):
        var v = x[base + j]
        var m_new = max(m, v)
        s = s * math.exp(m - m_new) + math.exp(v - m_new)
        m = m_new

    # Pass 2: normalize
    for j in range(cols):
        y[base + j] = math.exp(x[base + j] - m) / s

# Prefer warp/block reductions + multi-stage online softmax for long rows.
`,
  },
  {
    id: "structured-kernel",
    title: "Structured kernel skeleton",
    level: "advanced",
    tags: ["architecture", "pipeline", "production"],
    summary:
      "Production layout: shared Config, input tile pipeline, MMA/compute stage, output pipeline — Modular structured kernel style.",
    code: `# Structured Mojo Kernel — separation of concerns
# Config | InputTilePipeline | Compute (MMA) | OutputTilePipeline

@fieldwise_init
struct KernelConfig:
    var m: Int
    var n: Int
    var k: Int
    var tile_m: Int
    var tile_n: Int
    var tile_k: Int

struct InputTilePipeline:
    # Owns global→shared (or TMA) loads for A/B tiles
    fn load_tile(self, tile_k_idx: Int):
        pass

    fn wait(self):
        pass

struct ComputeEngine:
    # Register-file MMA / FMA accumulation
    fn mma(self):
        pass

struct OutputTilePipeline:
    # Epilogue: activation, store C tile
    fn store(self):
        pass

fn structured_gemm(cfg: KernelConfig):
    var inputs = InputTilePipeline()
    var compute = ComputeEngine()
    var outputs = OutputTilePipeline()

    var k_tiles = (cfg.k + cfg.tile_k - 1) // cfg.tile_k
    for tk in range(k_tiles):
        inputs.load_tile(tk)
        inputs.wait()
        compute.mma()
    outputs.store()
`,
  },
  {
    id: "cuda-baseline",
    title: "CUDA C++ twin (vector add)",
    level: "foundation",
    tags: ["cuda", "interop", "reference"],
    summary:
      "CUDA C++ reference for teams comparing launch syntax. Prefer Mojo for new Modular/MAX work.",
    code: `__global__ void vector_add(const float* a, const float* b, float* c, int n) {
  int i = blockIdx.x * blockDim.x + threadIdx.x;
  if (i < n) c[i] = a[i] + b[i];
}

// dim3 block(256);
// dim3 grid((n + 255) / 256);
// vector_add<<<grid, block>>>(d_a, d_b, d_c, n);
// cudaDeviceSynchronize();
`,
  },
];

export type MappingRow = {
  cuda: string;
  mojo: string;
  notes: string;
};

export const MAPPING: MappingRow[] = [
  {
    cuda: "threadIdx.x / blockIdx.x / blockDim.x",
    mojo: "thread_idx.x / block_idx.x / block_dim.x",
    notes: "Same SIMT model; import from gpu package",
  },
  {
    cuda: "__shared__ float tile[T][T]",
    mojo: "Shared / gpu memory tile APIs",
    notes: "Prefer typed shared buffers; pad to avoid bank conflicts",
  },
  {
    cuda: "__syncthreads()",
    mojo: "barrier()",
    notes: "Block-wide; never diverge across threads that must meet",
  },
  {
    cuda: "cudaMalloc / cudaMemcpy",
    mojo: "Device buffer alloc + copy helpers / MAX runtime",
    notes: "Track ownership; free on all error paths",
  },
  {
    cuda: "<<<grid, block>>>",
    mojo: "Kernel launch with grid/block params",
    notes: "Compute from problem size; document occupancy intent",
  },
  {
    cuda: "warp shuffle / __shfl_sync",
    mojo: "Warp-level primitives in gpu/stdlib",
    notes: "Use for reductions before shared-memory trees",
  },
  {
    cuda: "wmma / mma.sync (Tensor Cores)",
    mojo: "MMA ops in structured compute engines",
    notes: "Align tiles to TC shapes; mind dtype (tf32/fp16/bf16)",
  },
  {
    cuda: "cudaOccupancyMaxPotentialBlockSize",
    mojo: "Manual tile/occupancy reasoning + profiling",
    notes: "Start from bandwidth model; refine with NCU/nsys when available",
  },
];

export type MemoryLayer = {
  name: string;
  scope: string;
  latency: string;
  tips: string[];
};

export const MEMORY_LAYERS: MemoryLayer[] = [
  {
    name: "Registers",
    scope: "Per-thread",
    latency: "~1 cycle",
    tips: [
      "Hold accumulators and live tile fragments",
      "Too many live values → register pressure → lower occupancy",
      "Reuse temps; avoid large per-thread arrays",
    ],
  },
  {
    name: "Shared memory",
    scope: "Per-block",
    latency: "~tens of cycles",
    tips: [
      "Stage tiles for reuse (matmul, conv)",
      "Pad last dim to reduce bank conflicts",
      "Always barrier between write-tile and read-tile phases",
    ],
  },
  {
    name: "L2 / cache",
    scope: "Device-wide",
    latency: "Medium",
    tips: [
      "Improve locality with tiling and fusion",
      "Prefer streaming loads when data is single-use",
    ],
  },
  {
    name: "Global memory",
    scope: "Device DRAM",
    latency: "Hundreds of cycles",
    tips: [
      "Coalesce: consecutive threads → consecutive addresses",
      "Vectorize loads (float4 / 128-bit) when aligned",
      "Minimize host↔device copies; batch transfers",
    ],
  },
  {
    name: "Host memory",
    scope: "CPU",
    latency: "PCIe / interconnect",
    tips: [
      "Pin host memory for faster H2D/D2H when streaming",
      "Overlap copy and compute with streams when supported",
      "Keep golden reference on host for correctness tests",
    ],
  },
];

export const PLAYBOOK = [
  {
    title: "Start from the roofline",
    body: "Estimate bytes moved and FLOPs. If arithmetic intensity is low, optimize memory (coalescing, fusion, caching) before instruction micro-opts.",
  },
  {
    title: "Fix shapes at the boundary",
    body: "Validate M/N/K and strides on the host. Kernels assume contracts; panic early with clear errors rather than silent corruption.",
  },
  {
    title: "Tile sizes are design decisions",
    body: "Encode TILE_* as comptime. Document why 16/32/64. Changing tiles is the primary lever for occupancy vs reuse.",
  },
  {
    title: "Mask the tails",
    body: "Never require perfect multiples of tile size in production APIs. Mask stores or pad workspace explicitly.",
  },
  {
    title: "Structure over spaghetti",
    body: "Split load / compute / store pipelines. Structured kernels are easier for agents and humans to review and optimize.",
  },
  {
    title: "Numerics are part of the API",
    body: "Document dtype, accumulation precision, and any tf32/fast-math. Online softmax beats naive exp for attention.",
  },
  {
    title: "Verify with tiny and ugly shapes",
    body: "Unit-test 1×1, prime sizes, non-aligned lengths, and empty inputs. Diff against a slow CPU/Python reference.",
  },
  {
    title: "Optimize with a story + evidence",
    body: "Each change names the bottleneck, predicted gain class, and links a disk evidence id from active review or hypothesis lab.",
  },
  {
    title: "Lower progressively",
    body: "Stay structured (layouts, effects, named ops) until fusion and tile lattices are fixed — then bufferize and map to GPU dialects.",
  },
];

export type Snippet = {
  id: string;
  title: string;
  category: string;
  code: string;
};

export const SNIPPETS: Snippet[] = [
  {
    id: "launch-1d",
    title: "1D launch sizing",
    category: "Host",
    code: `fn launch_1d(n: Int, threads: Int = 256) -> (Int, Int):
    var blocks = (n + threads - 1) // threads
    return (blocks, threads)
`,
  },
  {
    id: "coalesce-check",
    title: "Coalescing comment contract",
    category: "Style",
    code: `# Contract: thread t loads base + t  (unit-stride, 32-bit)
# Warps therefore issue coalesced 128B transactions when base is aligned.
var i = block_idx.x * block_dim.x + thread_idx.x
var v = inp[i]
`,
  },
  {
    id: "bank-pad",
    title: "Shared tile padding",
    category: "Memory",
    code: `comptime TILE = 32
comptime PAD = 1
# shared[TILE][TILE + PAD]  — pad last dim to reduce bank conflicts on column reads
`,
  },
  {
    id: "dtype-note",
    title: "Dtype / precision note",
    category: "Numerics",
    code: `# Inputs: bf16  |  Accumulate: fp32  |  Output: bf16
# Tensor Core path may use tf32 for fp32 inputs — disable if bit-exact required.
`,
  },
  {
    id: "agent-pr",
    title: "PR description template",
    category: "Process",
    code: `## Kernel
- Op / layout:
- Dtypes:
- Tile / launch:

## Bottleneck
- Before:
- After:

## Evidence
- review_id:
- experiment_id:

## Verification
- Shapes tested:
- Reference:
- Timing (optional):
`,
  },
  {
    id: "error-host",
    title: "Host error handling sketch",
    category: "Host",
    code: `fn run_op(...) raises:
    # allocate device buffers
    # copy H2D
    # launch kernel
    # sync + check status
    # copy D2H
    # free on both success and error paths (defer / finally style)
    pass
`,
  },
  {
    id: "evidence-cite",
    title: "Evidence citation block",
    category: "Process",
    code: `# evidence: review/<id>  experiment/<id>
# patterns: latent-fusion-window, precision-drift-chain
# status: supported | falsified | inconclusive
`,
  },
];

export const STATS = [
  { label: "Profile version", value: PROFILE.version },
  { label: "Kernel templates", value: String(KERNELS.length) },
  { label: "AI patterns", value: "9" },
  { label: "Hypotheses", value: "4" },
];
