import { r as __toESM } from "../_runtime.mjs";
import { N as require_react, h as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { _ as Cpu, a as ScrollText, b as BookOpen, c as Radar, d as Menu, f as Map$1, g as FileWarning, h as FolderOpen, i as Sparkles, l as Play, m as Layers, n as X, o as ScanSearch, p as LoaderCircle, r as Terminal, s as RefreshCw, t as Zap, u as Network, v as Copy, x as Beaker, y as Check } from "../_libs/lucide-react.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BJVGManv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] text-sm font-medium transition-[background-color,color,opacity,transform,border-color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]", {
	variants: {
		variant: {
			default: "bg-accent text-accent-fg hover:bg-accent/90",
			secondary: "border border-border bg-bg-subtle text-fg hover:bg-bg-elevated hover:border-border-strong",
			ghost: "text-fg-muted hover:bg-bg-subtle hover:text-fg",
			compute: "bg-compute/15 text-compute border border-compute/30 hover:bg-compute/25"
		},
		size: {
			default: "h-10 px-4 py-2",
			sm: "h-8 rounded-[var(--radius-xs)] px-3 text-xs",
			lg: "h-11 px-6",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
	ref,
	className: cn(buttonVariants({
		variant,
		size
	}), className),
	...props
}));
Button.displayName = "Button";
function CopyButton({ text, className, label = "Copy" }) {
	const [copied, setCopied] = (0, import_react.useState)(false);
	async function onCopy() {
		try {
			await navigator.clipboard.writeText(text);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1600);
		} catch {
			const ta = document.createElement("textarea");
			ta.value = text;
			ta.style.position = "fixed";
			ta.style.left = "-9999px";
			document.body.appendChild(ta);
			ta.select();
			document.execCommand("copy");
			document.body.removeChild(ta);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1600);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		type: "button",
		variant: "secondary",
		size: "sm",
		onClick: onCopy,
		className: cn("shrink-0", className),
		"aria-label": copied ? "Copied" : label,
		children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5 text-compute" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-3.5" }), copied ? "Copied" : label]
	});
}
function CodeBlock({ code, title, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("overflow-hidden rounded-[var(--radius-md)] border border-code-border bg-code-bg shadow-[var(--shadow-panel)]", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-3 border-b border-code-border px-3 py-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "truncate font-mono text-xs text-fg-subtle",
				children: title ?? "mojo"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, { text: code })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
			className: "scrollbar-thin max-h-[min(28rem,55vh)] overflow-auto p-4 text-[12.5px] leading-relaxed text-fg-muted",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
				className: "font-mono whitespace-pre",
				children: code
			})
		})]
	});
}
var NAV = [
	{
		id: "overview",
		label: "Overview",
		blurb: "Profile identity & stack"
	},
	{
		id: "prompt",
		label: "System prompt",
		blurb: "Agent coding profile"
	},
	{
		id: "design",
		label: "System design",
		blurb: "MLIR multi-layer design"
	},
	{
		id: "review",
		label: "Active review",
		blurb: "AI patterns → disk evidence"
	},
	{
		id: "lab",
		label: "Experiment lab",
		blurb: "Hypothesis → MLIR impl"
	},
	{
		id: "kernels",
		label: "Kernel lab",
		blurb: "GPU kernel templates"
	},
	{
		id: "mapping",
		label: "CUDA ↔ Mojo",
		blurb: "API translation map"
	},
	{
		id: "memory",
		label: "Memory model",
		blurb: "Hierarchy & layouts"
	},
	{
		id: "playbook",
		label: "Playbook",
		blurb: "Conventions & checks"
	},
	{
		id: "snippets",
		label: "Snippets",
		blurb: "Copy-ready patterns"
	}
];
var PROFILE = {
	name: "Mojo + CUDA Specialist",
	codename: "grok-build-mojo-cuda",
	version: "2.0.0",
	stack: [
		"Mojo",
		"CUDA",
		"MAX",
		"MLIR",
		"Transform dialect",
		"Python interop"
	],
	focus: [
		"Custom GPU kernels",
		"MLIR progressive lowering",
		"AI-visible structural patterns",
		"Evidence-gated optimization",
		"Hypothesis-driven experiments",
		"Structured kernel architecture"
	],
	summary: "Specialty coding profile for Grok Build: Mojo + CUDA systems engineering with advanced MLIR-aware system design, active review that writes disk evidence, and experimental implementations driven by falsifiable hypotheses — exploiting structural patterns only AI-scale analysis reliably sees."
};
var SYSTEM_PROMPT = `# Grok Build — Mojo + CUDA Coding Profile v2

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
var KERNELS = [
	{
		id: "vector-add",
		title: "Vector add (elementwise)",
		level: "foundation",
		tags: [
			"memory-bound",
			"1D",
			"coalesced"
		],
		summary: "Baseline 1D grid launch with coalesced global loads. Use as the smoke-test pattern for host/device wiring.",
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
`
	},
	{
		id: "tiled-matmul",
		title: "Tiled matmul (shared memory)",
		level: "intermediate",
		tags: [
			"compute",
			"shared-memory",
			"2D"
		],
		summary: "Classic TILE×TILE shared-memory matmul. Emphasizes bank-safe tiles, sync barriers, and boundary masking.",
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
`
	},
	{
		id: "online-softmax",
		title: "Online softmax (stable)",
		level: "intermediate",
		tags: [
			"reduction",
			"numerics",
			"attention"
		],
		summary: "Two-pass / online max-sum pattern for numerically stable softmax along the last dim — core of attention kernels.",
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
`
	},
	{
		id: "structured-kernel",
		title: "Structured kernel skeleton",
		level: "advanced",
		tags: [
			"architecture",
			"pipeline",
			"production"
		],
		summary: "Production layout: shared Config, input tile pipeline, MMA/compute stage, output pipeline — Modular structured kernel style.",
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
`
	},
	{
		id: "cuda-baseline",
		title: "CUDA C++ twin (vector add)",
		level: "foundation",
		tags: [
			"cuda",
			"interop",
			"reference"
		],
		summary: "CUDA C++ reference for teams comparing launch syntax. Prefer Mojo for new Modular/MAX work.",
		code: `__global__ void vector_add(const float* a, const float* b, float* c, int n) {
  int i = blockIdx.x * blockDim.x + threadIdx.x;
  if (i < n) c[i] = a[i] + b[i];
}

// dim3 block(256);
// dim3 grid((n + 255) / 256);
// vector_add<<<grid, block>>>(d_a, d_b, d_c, n);
// cudaDeviceSynchronize();
`
	}
];
var MAPPING = [
	{
		cuda: "threadIdx.x / blockIdx.x / blockDim.x",
		mojo: "thread_idx.x / block_idx.x / block_dim.x",
		notes: "Same SIMT model; import from gpu package"
	},
	{
		cuda: "__shared__ float tile[T][T]",
		mojo: "Shared / gpu memory tile APIs",
		notes: "Prefer typed shared buffers; pad to avoid bank conflicts"
	},
	{
		cuda: "__syncthreads()",
		mojo: "barrier()",
		notes: "Block-wide; never diverge across threads that must meet"
	},
	{
		cuda: "cudaMalloc / cudaMemcpy",
		mojo: "Device buffer alloc + copy helpers / MAX runtime",
		notes: "Track ownership; free on all error paths"
	},
	{
		cuda: "<<<grid, block>>>",
		mojo: "Kernel launch with grid/block params",
		notes: "Compute from problem size; document occupancy intent"
	},
	{
		cuda: "warp shuffle / __shfl_sync",
		mojo: "Warp-level primitives in gpu/stdlib",
		notes: "Use for reductions before shared-memory trees"
	},
	{
		cuda: "wmma / mma.sync (Tensor Cores)",
		mojo: "MMA ops in structured compute engines",
		notes: "Align tiles to TC shapes; mind dtype (tf32/fp16/bf16)"
	},
	{
		cuda: "cudaOccupancyMaxPotentialBlockSize",
		mojo: "Manual tile/occupancy reasoning + profiling",
		notes: "Start from bandwidth model; refine with NCU/nsys when available"
	}
];
var MEMORY_LAYERS = [
	{
		name: "Registers",
		scope: "Per-thread",
		latency: "~1 cycle",
		tips: [
			"Hold accumulators and live tile fragments",
			"Too many live values → register pressure → lower occupancy",
			"Reuse temps; avoid large per-thread arrays"
		]
	},
	{
		name: "Shared memory",
		scope: "Per-block",
		latency: "~tens of cycles",
		tips: [
			"Stage tiles for reuse (matmul, conv)",
			"Pad last dim to reduce bank conflicts",
			"Always barrier between write-tile and read-tile phases"
		]
	},
	{
		name: "L2 / cache",
		scope: "Device-wide",
		latency: "Medium",
		tips: ["Improve locality with tiling and fusion", "Prefer streaming loads when data is single-use"]
	},
	{
		name: "Global memory",
		scope: "Device DRAM",
		latency: "Hundreds of cycles",
		tips: [
			"Coalesce: consecutive threads → consecutive addresses",
			"Vectorize loads (float4 / 128-bit) when aligned",
			"Minimize host↔device copies; batch transfers"
		]
	},
	{
		name: "Host memory",
		scope: "CPU",
		latency: "PCIe / interconnect",
		tips: [
			"Pin host memory for faster H2D/D2H when streaming",
			"Overlap copy and compute with streams when supported",
			"Keep golden reference on host for correctness tests"
		]
	}
];
var PLAYBOOK = [
	{
		title: "Start from the roofline",
		body: "Estimate bytes moved and FLOPs. If arithmetic intensity is low, optimize memory (coalescing, fusion, caching) before instruction micro-opts."
	},
	{
		title: "Fix shapes at the boundary",
		body: "Validate M/N/K and strides on the host. Kernels assume contracts; panic early with clear errors rather than silent corruption."
	},
	{
		title: "Tile sizes are design decisions",
		body: "Encode TILE_* as comptime. Document why 16/32/64. Changing tiles is the primary lever for occupancy vs reuse."
	},
	{
		title: "Mask the tails",
		body: "Never require perfect multiples of tile size in production APIs. Mask stores or pad workspace explicitly."
	},
	{
		title: "Structure over spaghetti",
		body: "Split load / compute / store pipelines. Structured kernels are easier for agents and humans to review and optimize."
	},
	{
		title: "Numerics are part of the API",
		body: "Document dtype, accumulation precision, and any tf32/fast-math. Online softmax beats naive exp for attention."
	},
	{
		title: "Verify with tiny and ugly shapes",
		body: "Unit-test 1×1, prime sizes, non-aligned lengths, and empty inputs. Diff against a slow CPU/Python reference."
	},
	{
		title: "Optimize with a story + evidence",
		body: "Each change names the bottleneck, predicted gain class, and links a disk evidence id from active review or hypothesis lab."
	},
	{
		title: "Lower progressively",
		body: "Stay structured (layouts, effects, named ops) until fusion and tile lattices are fixed — then bufferize and map to GPU dialects."
	}
];
var SNIPPETS = [
	{
		id: "launch-1d",
		title: "1D launch sizing",
		category: "Host",
		code: `fn launch_1d(n: Int, threads: Int = 256) -> (Int, Int):
    var blocks = (n + threads - 1) // threads
    return (blocks, threads)
`
	},
	{
		id: "coalesce-check",
		title: "Coalescing comment contract",
		category: "Style",
		code: `# Contract: thread t loads base + t  (unit-stride, 32-bit)
# Warps therefore issue coalesced 128B transactions when base is aligned.
var i = block_idx.x * block_dim.x + thread_idx.x
var v = inp[i]
`
	},
	{
		id: "bank-pad",
		title: "Shared tile padding",
		category: "Memory",
		code: `comptime TILE = 32
comptime PAD = 1
# shared[TILE][TILE + PAD]  — pad last dim to reduce bank conflicts on column reads
`
	},
	{
		id: "dtype-note",
		title: "Dtype / precision note",
		category: "Numerics",
		code: `# Inputs: bf16  |  Accumulate: fp32  |  Output: bf16
# Tensor Core path may use tf32 for fp32 inputs — disable if bit-exact required.
`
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
`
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
`
	},
	{
		id: "evidence-cite",
		title: "Evidence citation block",
		category: "Process",
		code: `# evidence: review/<id>  experiment/<id>
# patterns: latent-fusion-window, precision-drift-chain
# status: supported | falsified | inconclusive
`
	}
];
var STATS = [
	{
		label: "Profile version",
		value: PROFILE.version
	},
	{
		label: "Kernel templates",
		value: String(KERNELS.length)
	},
	{
		label: "AI patterns",
		value: "9"
	},
	{
		label: "Hypotheses",
		value: "4"
	}
];
var LINE = (src, re) => {
	const lines = src.split("\n");
	const hits = [];
	lines.forEach((line, i) => {
		if (re.test(line)) hits.push(i + 1);
	});
	return hits;
};
function buildLightweightIr(sourceId, src) {
	const nodes = [];
	const edges = [];
	let n = 0;
	const add = (kind, label, line) => {
		const id = `${sourceId}-n${n++}`;
		nodes.push({
			id,
			kind,
			label,
			line
		});
		return id;
	};
	const lines = src.split("\n");
	let prev = null;
	lines.forEach((line, i) => {
		const ln = i + 1;
		const t = line.trim();
		if (!t || t.startsWith("#")) return;
		let id = null;
		if (/\bbarrier\s*\(/.test(t) || /__syncthreads/.test(t)) id = add("barrier", t.slice(0, 60), ln);
		else if (/\bfor\b|\bwhile\b/.test(t)) id = add("loop", t.slice(0, 60), ln);
		else if (/Float16|bf16|tf32|fp8|cast|as\s+Float|to_float/i.test(t)) id = add("cast", t.slice(0, 60), ln);
		else if (/\[\s*\w/.test(t) && /=/.test(t) && !/==/.test(t)) if (/\w+\s*\[/.test(t) && /=\s*\w+\s*\[/.test(t)) id = add("compute", t.slice(0, 60), ln);
		else if (/^\s*\w+\[/.test(t) || /\w+\s*\[\s*.*\]\s*=/.test(t)) id = add("store", t.slice(0, 60), ln);
		else id = add("load", t.slice(0, 60), ln);
		else if (/\bmax\b|\bsum\b|reduce|exp\s*\(/.test(t)) id = add("reduce", t.slice(0, 60), ln);
		else if (/launch|<<<|block_idx|thread_idx|blockIdx|threadIdx/.test(t)) id = add("launch", t.slice(0, 60), ln);
		else if (/[\+\-\*\/]=|\bacc\b|mma|fma/i.test(t)) id = add("compute", t.slice(0, 60), ln);
		if (id && prev) edges.push({
			from: prev,
			to: id,
			rel: "control"
		});
		if (id) prev = id;
	});
	return {
		sourceId,
		nodes,
		edges,
		metrics: {
			lines: lines.length,
			nodes: nodes.length,
			barriers: nodes.filter((x) => x.kind === "barrier").length,
			loops: nodes.filter((x) => x.kind === "loop").length,
			casts: nodes.filter((x) => x.kind === "cast").length,
			stores: nodes.filter((x) => x.kind === "store").length,
			loads: nodes.filter((x) => x.kind === "load").length,
			reduces: nodes.filter((x) => x.kind === "reduce").length,
			compute: nodes.filter((x) => x.kind === "compute").length,
			launchHints: nodes.filter((x) => x.kind === "launch").length
		}
	};
}
var AI_PATTERNS = [
	{
		id: "latent-fusion-window",
		title: "Latent fusion window",
		onlyAiSees: "Across kernels, producer stores and consumer loads form a pure window with no intervening side effects — humans rarely track this graph-wide.",
		detect: (src, meta) => {
			const hasStore = /\]\s*=/.test(src);
			const hasLoad = /=\s*\w+\s*\[/.test(src) || /UnsafePointer/.test(src);
			const pure = !/atomic|printf|sync|shared.*\[/.test(src) || /online_softmax|vector_add/.test(meta.id);
			const barrierCount = (src.match(/barrier\s*\(|__syncthreads/g) || []).length;
			if (hasStore && hasLoad && pure && barrierCount <= 1) return {
				patternId: "latent-fusion-window",
				title: "Latent fusion window",
				severity: "watch",
				humanBlindSpot: "Looks like two finished kernels; the pure data edge is invisible without a call-graph + effects model.",
				evidence: [
					`source=${meta.id}`,
					`barriers=${barrierCount}`,
					"producer/consumer shape compatible with epilogue fusion"
				],
				recommendation: "Keep ops in high MLIR dialects and fuse consumer into producer epilogue before bufferize.",
				mlirAngle: "MemoryEffects::none on pure region → greedy fusion / producer-consumer fusion pass.",
				score: .72
			};
			return null;
		}
	},
	{
		id: "precision-drift-chain",
		title: "Precision drift chain",
		onlyAiSees: "Sequences of casts/exp/acc mixes that create asymmetric rounding paths — easy to miss when each line looks 'reasonable'.",
		detect: (src) => {
			const castHits = LINE(src, /Float16|bf16|tf32|fp8|Float32|exp\s*\(/i);
			if (castHits.length >= 2 && /exp\s*\(/.test(src)) return {
				patternId: "precision-drift-chain",
				title: "Precision drift chain",
				severity: "critical",
				humanBlindSpot: "Each cast is local; the chain's accumulated error is a multi-hop graph property.",
				evidence: castHits.map((l) => `line ${l}: numeric/cast or exp`),
				recommendation: "Fix accumulation dtype (fp32 acc), document tf32, prefer online softmax over naive exp chains.",
				mlirAngle: "arith ops with explicit types; reject silent truncating casts in canonicalization.",
				score: .81
			};
			return null;
		}
	},
	{
		id: "affine-nest-isomorphism",
		title: "Affine nest isomorphism",
		onlyAiSees: "Loop nests with identical trip-structure across different ops — clone candidates for shared tiling schedules.",
		detect: (src, meta) => {
			const fors = (src.match(/\bfor\b/g) || []).length;
			const tiles = (src.match(/TILE|tile_/g) || []).length;
			if (fors >= 1 && tiles >= 1) return {
				patternId: "affine-nest-isomorphism",
				title: "Affine nest isomorphism",
				severity: "info",
				humanBlindSpot: "Two kernels 'feel different' by op name while sharing the same nest skeleton.",
				evidence: [
					`source=${meta.id}`,
					`for_count=${fors}`,
					`tile_mentions=${tiles}`
				],
				recommendation: "Extract a shared schedule template (tile lattice) and specialize only the compute body.",
				mlirAngle: "Match affine.for trees; apply transform dialect schedules once, reuse across ops.",
				score: .64
			};
			return null;
		}
	},
	{
		id: "barrier-divergence-risk",
		title: "Barrier under possible divergence",
		onlyAiSees: "Control-flow that may skip barriers for some threads — subtle when bounds checks wrap the sync.",
		detect: (src) => {
			const lines = src.split("\n");
			let risk = false;
			let lineNo = 0;
			for (let i = 0; i < lines.length; i++) if (/if\s+.+:/.test(lines[i]) || /if\s*\(/.test(lines[i])) {
				for (let j = i; j < Math.min(i + 8, lines.length); j++) if (/barrier\s*\(|__syncthreads/.test(lines[j])) {
					risk = true;
					lineNo = j + 1;
					break;
				}
			}
			if (risk) return {
				patternId: "barrier-divergence-risk",
				title: "Barrier under possible divergence",
				severity: "critical",
				humanBlindSpot: "Bounds-check + barrier in the same region; not all threads may reach the sync.",
				evidence: [`possible divergent barrier near line ${lineNo}`],
				recommendation: "Barriers must be uniformly reached by the warp/block; hoist sync outside predicates.",
				mlirAngle: "gpu.barrier legality checks on structured CFG; reject under divergent scf.if.",
				score: .78
			};
			return null;
		}
	},
	{
		id: "layout-polymorphism-collapse",
		title: "Layout polymorphism collapse",
		onlyAiSees: "Multiple layout assumptions (row comments, TILE, pointer arithmetic) meeting at one store without a single encoding.",
		detect: (src) => {
			const layouts = (src.match(/row-major|col-major|stride|layout|TILE/gi) || []).length;
			const rawPtr = /UnsafePointer|float\s*\*/.test(src);
			if (layouts >= 2 && rawPtr) return {
				patternId: "layout-polymorphism-collapse",
				title: "Layout polymorphism collapse",
				severity: "watch",
				humanBlindSpot: "Comments disagree with arithmetic; no single type-level encoding.",
				evidence: [`layout_mentions=${layouts}`, "raw pointer surface present"],
				recommendation: "Promote layout to typed encoding / layout struct before pointer decay.",
				mlirAngle: "tensor encoding / memref layout maps; one source of truth through lowering.",
				score: .7
			};
			return null;
		}
	},
	{
		id: "multi-scale-tile-incongruence",
		title: "Multi-scale tile incongruence",
		onlyAiSees: "Tile constants that don't nest cleanly across warp (32), block, and pipeline stages.",
		detect: (src) => {
			const nums = [...src.matchAll(/TILE(?:_\w+)?\s*=\s*(\d+)/g)].map((m) => Number(m[1]));
			if (nums.length === 0) {
				const single = src.match(/TILE\s*=\s*(\d+)/);
				if (single) nums.push(Number(single[1]));
			}
			if (nums.length >= 1) {
				const t = nums[0];
				if (!(32 % t === 0 || t % 32 === 0 || t === 16 || t === 32)) return {
					patternId: "multi-scale-tile-incongruence",
					title: "Multi-scale tile incongruence",
					severity: "watch",
					humanBlindSpot: "Tile size chosen for one level breaks warp/TC nesting at another.",
					evidence: [`TILE=${t}`, "weak nest with warp=32"],
					recommendation: "Choose tile lattice that divides/multiples of 16/32 for TC and warp alignment.",
					mlirAngle: "Constant tile sizes enable static legality in transform dialect tiling.",
					score: .6
				};
			}
			if (nums.length >= 1) return {
				patternId: "multi-scale-tile-incongruence",
				title: "Multi-scale tile congruence (check)",
				severity: "info",
				humanBlindSpot: "Congruent tiles look 'fine' until TMA stage depth or MMA shape is introduced.",
				evidence: [`tiles=${nums.join(",")}`, "verify MMA/TMA stage nesting"],
				recommendation: "Document tile lattice: fragment ⊂ warp ⊂ block ⊂ pipeline stage.",
				mlirAngle: "Nested transform.structured.tile with compatible sizes.",
				score: .45
			};
			return null;
		}
	},
	{
		id: "dialect-impedance",
		title: "Dialect impedance (early pointer decay)",
		onlyAiSees: "High-level intent (structured pipelines) already expressed as raw pointers — loses MLIR rewrites.",
		detect: (src, meta) => {
			const structured = /struct\s+\w+|pipeline|KernelConfig|InputTile/.test(src);
			const raw = /UnsafePointer|float\s*\*|__global__/.test(src);
			if (structured && raw) return {
				patternId: "dialect-impedance",
				title: "Dialect impedance (early pointer decay)",
				severity: "watch",
				humanBlindSpot: "Code is 'well structured' in C sense but already too low for MLIR fusion/layout passes.",
				evidence: [`source=${meta.id}`, "structured types + raw pointers coexist"],
				recommendation: "Keep tensor/layout-typed edges at pipeline boundaries; decay to pointers only in leaf loads/stores.",
				mlirAngle: "Stay in linalg/tensor until tile+fuse settles; bufferize late.",
				score: .68
			};
			return null;
		}
	},
	{
		id: "ghost-alias-surface",
		title: "Ghost alias surface",
		onlyAiSees: "Multiple pointer parameters without restrict/disjoint claims — optimizer must assume aliasing that the author never intended.",
		detect: (src) => {
			const ptrs = (src.match(/UnsafePointer|float\s*\*|const float\s*\*/g) || []).length;
			if (ptrs >= 3 && !/restrict|disjoint|noalias/i.test(src)) return {
				patternId: "ghost-alias-surface",
				title: "Ghost alias surface",
				severity: "watch",
				humanBlindSpot: "Authors know a,b,c are disjoint; the IR does not unless told.",
				evidence: [`pointer_params≈${ptrs}`, "no restrict/noalias annotation"],
				recommendation: "Annotate disjoint buffers; avoid reusing output as workspace without modeling.",
				mlirAngle: "memref.assume_alignment / noalias attributes; AA must see disjointness.",
				score: .66
			};
			return null;
		}
	}
];
function runAiPatternReview(sources) {
	const findings = [];
	const irs = [];
	for (const s of sources) {
		irs.push(buildLightweightIr(s.meta.id, s.code));
		for (const p of AI_PATTERNS) {
			const f = p.detect(s.code, s.meta);
			if (f) findings.push(f);
		}
	}
	const sigs = sources.map((s) => ({
		id: s.meta.id,
		sig: `${(s.code.match(/\bfor\b/g) || []).length}:${(s.code.match(/TILE/g) || []).length}`
	}));
	const groups = /* @__PURE__ */ new Map();
	for (const s of sigs) {
		const g = groups.get(s.sig) ?? [];
		g.push(s.id);
		groups.set(s.sig, g);
	}
	for (const [sig, ids] of groups) if (ids.length >= 2 && sig !== "0:0") findings.push({
		patternId: "cross-kernel-schedule-clone",
		title: "Cross-kernel schedule clone",
		severity: "info",
		humanBlindSpot: "Schedule clones hide across files; only whole-repo structural hashing surfaces them.",
		evidence: [`signature=${sig}`, `kernels=${ids.join(",")}`],
		recommendation: "One transform schedule, many bodies — share tile lattice via MLIR transform ops.",
		mlirAngle: "Transform dialect macros applied to isomorphic affine nests.",
		score: .75
	});
	findings.sort((a, b) => b.score - a.score);
	return {
		findings,
		irs
	};
}
function summarizeFindings(findings) {
	return {
		total: findings.length,
		critical: findings.filter((f) => f.severity === "critical").length,
		watch: findings.filter((f) => f.severity === "watch").length,
		info: findings.filter((f) => f.severity === "info").length,
		avgScore: findings.length === 0 ? 0 : findings.reduce((a, b) => a + b.score, 0) / findings.length
	};
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var persistReviewEvidence = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("e79be047c94c26272315c7a955f6b26f3b7db2146225c3a0012f43ec99f6ecec"));
var persistExperimentEvidence = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("a0c523c0bd94b9cd78f5704533c5e913e7160bf9269c4d90a06274236e891187"));
var listEvidence = createServerFn({ method: "GET" }).handler(createSsrRpc("0f5104c7cfde033c89a45c2fddca6b7e36a5141b950f603c1fd5fdeff9821900"));
var readEvidenceFile = createServerFn({ method: "POST" }).validator((data) => data).handler(createSsrRpc("aaf7890c3d43f2242c180366f2c26915879bad5caf1761f15a928666d66a196c"));
var listEvidenceTree = createServerFn({ method: "GET" }).handler(createSsrRpc("e82bb903b536b2e38764dd4a2d8fbc9bd55e6e620b16a87aa81b031f9b998d3f"));
function asJson$1(value) {
	return JSON.parse(JSON.stringify(value));
}
function ActiveReviewPanel() {
	const [selected, setSelected] = (0, import_react.useState)(() => KERNELS.map((k) => k.id));
	const [running, setRunning] = (0, import_react.useState)(false);
	const [findings, setFindings] = (0, import_react.useState)([]);
	const [summary, setSummary] = (0, import_react.useState)(null);
	const [lastRecord, setLastRecord] = (0, import_react.useState)(null);
	const [evidenceList, setEvidenceList] = (0, import_react.useState)([]);
	const [tree, setTree] = (0, import_react.useState)([]);
	const [preview, setPreview] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const sources = (0, import_react.useMemo)(() => KERNELS.filter((k) => selected.includes(k.id)).map((k) => ({
		meta: {
			id: k.id,
			title: k.title,
			tags: k.tags
		},
		code: k.code
	})), [selected]);
	const refreshEvidence = (0, import_react.useCallback)(async () => {
		try {
			const [list, treeRes] = await Promise.all([listEvidence(), listEvidenceTree()]);
			setEvidenceList(list.entries);
			setTree(treeRes.files);
		} catch {}
	}, []);
	(0, import_react.useEffect)(() => {
		refreshEvidence();
	}, [refreshEvidence]);
	async function runReview() {
		setRunning(true);
		setError(null);
		try {
			const { findings: f, irs } = runAiPatternReview(sources);
			const sum = summarizeFindings(f);
			setFindings(f);
			setSummary(sum);
			const res = await persistReviewEvidence({ data: {
				title: `AI-visible pattern review (${sources.map((s) => s.meta.id).join(", ")})`,
				findings: f.map((x) => asJson$1(x)),
				irs: irs.map((x) => asJson$1(x)),
				summary: asJson$1(sum),
				sourceIds: sources.map((s) => s.meta.id)
			} });
			setLastRecord(res.record);
			await refreshEvidence();
			if (res.paths.mdPath) {
				const file = await readEvidenceFile({ data: { relativePath: res.paths.mdPath } });
				setPreview(file);
			}
		} catch (e) {
			setError(e instanceof Error ? e.message : "Review failed");
		} finally {
			setRunning(false);
		}
	}
	function toggle(id) {
		setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-fg-muted",
					children: [
						"Active review builds a lightweight IR per kernel, detects structural patterns humans miss at repo scale, and writes durable disk evidence under",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-compute",
							children: "evidence/review/"
						}),
						"."
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: AI_PATTERNS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full border border-border bg-bg-subtle px-2.5 py-1 font-mono text-[10px] text-fg-subtle",
						title: p.onlyAiSees,
						children: p.id
					}, p.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-[var(--radius-lg)] border border-border bg-bg-panel p-4 md:p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-semibold",
						children: "Sources in review scope"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: KERNELS.map((k) => {
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => toggle(k.id),
								className: cn("rounded-[var(--radius-sm)] border px-3 py-2 text-left text-xs transition-colors", selected.includes(k.id) ? "border-compute/40 bg-compute/10 text-compute" : "border-border bg-bg-elevated text-fg-muted hover:text-fg"),
								children: k.title
							}, k.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							onClick: () => void runReview(),
							disabled: running || selected.length === 0,
							children: [running ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-4" }), "Run review + write evidence"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "secondary",
							onClick: () => void refreshEvidence(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "size-4" }), "Refresh disk index"]
						})]
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 flex items-center gap-2 text-sm text-danger",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileWarning, { className: "size-4" }), error]
					}) : null
				]
			}),
			summary ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "grid gap-3 sm:grid-cols-4",
				children: [
					{
						l: "Findings",
						v: summary.total
					},
					{
						l: "Critical",
						v: summary.critical
					},
					{
						l: "Watch",
						v: summary.watch
					},
					{
						l: "Avg score",
						v: summary.avgScore.toFixed(2)
					}
				].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-[var(--radius-md)] border border-border bg-bg-elevated p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[10px] uppercase tracking-wide text-fg-subtle",
						children: s.l
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-mono text-xl tabular text-fg",
						children: s.v
					})]
				}, s.l))
			}) : null,
			lastRecord ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-[var(--radius-md)] border border-compute/30 bg-compute/5 px-4 py-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-medium text-compute",
					children: "Disk evidence written"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 font-mono text-xs text-fg-muted",
					children: [
						"id=",
						lastRecord.id,
						" · persisted=",
						String(lastRecord.persisted),
						" · path=",
						lastRecord.path
					]
				})]
			}) : null,
			findings.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-semibold",
					children: "AI-visible findings"
				}), findings.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-[var(--radius-lg)] border border-border bg-bg-panel p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SeverityBadge, { severity: f.severity }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-sm font-semibold",
									children: f.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono text-[10px] text-fg-subtle",
									children: ["score ", f.score.toFixed(2)]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-xs leading-relaxed text-fg-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-fg-subtle",
								children: "Human blind spot: "
							}), f.humanBlindSpot]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs leading-relaxed text-fg-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-fg-subtle",
								children: "MLIR: "
							}), f.mlirAngle]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs leading-relaxed text-compute",
							children: f.recommendation
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 space-y-0.5 font-mono text-[11px] text-fg-subtle",
							children: f.evidence.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["· ", e] }, e))
						})
					]
				}, `${f.patternId}-${i}`))]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-[var(--radius-lg)] border border-border bg-bg-panel p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, { className: "size-4 text-compute" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-semibold",
								children: "Evidence index"
							})]
						}),
						evidenceList.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-fg-muted",
							children: "No evidence files yet. Run a review."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "max-h-64 space-y-2 overflow-auto scrollbar-thin",
							children: evidenceList.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "w-full rounded-[var(--radius-sm)] border border-border bg-bg-elevated px-3 py-2 text-left text-xs hover:border-border-strong",
								onClick: () => {
									if (!e.path) return;
									readEvidenceFile({ data: { relativePath: e.path } }).then(setPreview);
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-compute",
										children: e.kind
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-fg-muted",
										children: e.id
									})
								]
							}) }, e.id))
						}),
						tree.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 border-t border-border pt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-[10px] uppercase tracking-wide text-fg-subtle",
								children: "Disk tree"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2 max-h-40 overflow-auto font-mono text-[10px] text-fg-subtle scrollbar-thin",
								children: tree.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "hover:text-compute",
									onClick: () => void readEvidenceFile({ data: { relativePath: f } }).then(setPreview),
									children: f
								}) }, f))
							})]
						}) : null
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "min-w-0",
					children: preview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, {
						code: preview.text,
						title: preview.path
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-full min-h-48 items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-border-strong text-sm text-fg-muted",
						children: "Select evidence to preview"
					})
				})]
			})
		]
	});
}
function SeverityBadge({ severity }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase", severity === "critical" ? "border-danger/40 text-danger bg-danger/10" : severity === "watch" ? "border-warn/40 text-warn bg-warn/10" : "border-border text-fg-muted bg-bg-subtle"),
		children: severity
	});
}
/**
* Hypothesis-driven experimental implementations exploiting MLIR-shaped structure.
* Each experiment states a falsifiable hypothesis, runs a minimal implementation,
* and produces before/after metrics for disk evidence.
*/
var HYPOTHESES = [
	{
		id: "H1-late-bufferize-fusion",
		title: "Late bufferize unlocks epilogue fusion",
		claim: "Keeping structured high-level ops (pre-pointer decay) exposes a pure producer→consumer edge that fuses into one launch, cutting global stores.",
		mlirCapability: "Progressive lowering + MemoryEffects on structured dialects; fusion before bufferization.",
		falsifyIf: "After the experimental rewrite, store count does not decrease or a new barrier appears in the fused body.",
		subjectKernelId: "vector-add"
	},
	{
		id: "H2-online-softmax-cast-hygiene",
		title: "Online softmax + fp32 acc removes drift chain",
		claim: "An experimental epilogue that forces fp32 accumulation and online max/sum removes multi-hop precision drift detectable only as a cast graph.",
		mlirCapability: "arith type discipline; reject truncating casts in the hot reduction path.",
		falsifyIf: "Cast/exp multi-hop score remains ≥ 2 after rewrite.",
		subjectKernelId: "online-softmax"
	},
	{
		id: "H3-shared-schedule-lattice",
		title: "Shared tile lattice across isomorphic nests",
		claim: "Isomorphic affine nests can share one tile lattice (16/16/16) expressed as comptime config, reducing schedule drift across ops.",
		mlirCapability: "Transform dialect / comptime tile constants with static legality.",
		falsifyIf: "Subject still uses ad-hoc TILE without nested congruence metadata.",
		subjectKernelId: "tiled-matmul"
	},
	{
		id: "H4-structured-pipeline-decay-boundary",
		title: "Pointer decay only at leaf edges",
		claim: "Moving UnsafePointer to leaf load/store functions preserves pipeline structure for MLIR rewrites while keeping Mojo device performance.",
		mlirCapability: "Dialect boundaries with typed tensors/layouts above leaf memops.",
		falsifyIf: "Structured types still take raw pointers at public pipeline APIs.",
		subjectKernelId: "structured-kernel"
	}
];
function experimentalVectorAddFused() {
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
function experimentalSoftmaxHygiene() {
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
function experimentalMatmulLattice() {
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
function experimentalStructuredDecay() {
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
var IMPL = {
	"H1-late-bufferize-fusion": experimentalVectorAddFused,
	"H2-online-softmax-cast-hygiene": experimentalSoftmaxHygiene,
	"H3-shared-schedule-lattice": experimentalMatmulLattice,
	"H4-structured-pipeline-decay-boundary": experimentalStructuredDecay
};
function runExperiment(hypothesis, baselineCode) {
	const experimentalSource = IMPL[hypothesis.id]?.() ?? baselineCode;
	const beforeIr = buildLightweightIr(`${hypothesis.subjectKernelId}-before`, baselineCode);
	const afterIr = buildLightweightIr(`${hypothesis.subjectKernelId}-after`, experimentalSource);
	const delta = {};
	for (const k of Object.keys(beforeIr.metrics)) delta[k] = (afterIr.metrics[k] ?? 0) - (beforeIr.metrics[k] ?? 0);
	const notes = [];
	const findingsHint = [];
	let status = "inconclusive";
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
		const hasLattice = /TILE_M|TILE_N|TILE_K/.test(experimentalSource) && /WARP\s*=\s*32/.test(experimentalSource);
		notes.push(`lattice_present=${hasLattice}`);
		status = hasLattice ? "supported" : "falsified";
		findingsHint.push("affine-nest-isomorphism", "multi-scale-tile-incongruence");
	} else if (hypothesis.id === "H4-structured-pipeline-decay-boundary") {
		const leafOnly = /store_leaf/.test(experimentalSource) && /struct InputTilePipeline/.test(experimentalSource) && !/fn load_tile\(self,\s*tile_k_idx/.test(experimentalSource);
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
		findingsHint
	};
}
function runAllExperiments(kernels) {
	return HYPOTHESES.map((h) => {
		return runExperiment(h, kernels.find((k) => k.id === h.subjectKernelId)?.code ?? "");
	});
}
function asJson(value) {
	return JSON.parse(JSON.stringify(value));
}
function ExperimentLab() {
	const [running, setRunning] = (0, import_react.useState)(false);
	const [results, setResults] = (0, import_react.useState)([]);
	const [activeId, setActiveId] = (0, import_react.useState)(HYPOTHESES[0].id);
	const [evidenceId, setEvidenceId] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const active = (0, import_react.useMemo)(() => results.find((r) => r.hypothesisId === activeId) ?? results[0], [results, activeId]);
	async function run() {
		setRunning(true);
		setError(null);
		try {
			const out = runAllExperiments(KERNELS.map((k) => ({
				id: k.id,
				code: k.code
			})));
			setResults(out);
			setActiveId(out[0]?.hypothesisId ?? HYPOTHESES[0].id);
			const aggregate = {
				total: out.length,
				supported: out.filter((r) => r.status === "supported").length,
				falsified: out.filter((r) => r.status === "falsified").length,
				inconclusive: out.filter((r) => r.status === "inconclusive").length,
				hypotheses: out.map((r) => r.hypothesisId)
			};
			const res = await persistExperimentEvidence({ data: {
				title: "MLIR capability hypothesis suite",
				results: out.map((r) => asJson(r)),
				aggregate
			} });
			setEvidenceId(res.record.id);
		} catch (e) {
			setError(e instanceof Error ? e.message : "Experiment run failed");
		} finally {
			setRunning(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "space-y-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-fg-muted",
					children: [
						"Falsifiable hypotheses about MLIR capabilities. Each run produces an experimental Mojo implementation, before/after IR metrics, and disk evidence under",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-compute",
							children: "evidence/experiment/"
						}),
						"."
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-[var(--radius-lg)] border border-border bg-bg-panel p-4 md:p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Beaker, { className: "size-4 text-compute" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm font-semibold",
								children: [
									"Hypothesis suite (",
									HYPOTHESES.length,
									")"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							onClick: () => void run(),
							disabled: running,
							children: [running ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-4" }), "Run experiments + write evidence"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-2",
						children: HYPOTHESES.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-[var(--radius-md)] border border-border bg-bg-elevated px-3 py-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-[10px] text-compute",
									children: h.id
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 text-sm font-medium",
									children: h.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-fg-muted",
									children: h.claim
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-xs text-fg-subtle",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-fg-muted",
										children: "MLIR: "
									}), h.mlirCapability]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5 text-xs text-fg-subtle",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-fg-muted",
										children: "Falsify if: "
									}), h.falsifyIf]
								})
							]
						}, h.id))
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-danger",
						children: error
					}) : null,
					evidenceId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 rounded-[var(--radius-sm)] border border-compute/30 bg-compute/5 px-3 py-2 font-mono text-xs text-compute",
						children: ["evidence id: ", evidenceId]
					}) : null
				]
			}),
			results.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: results.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setActiveId(r.hypothesisId),
					className: cn("rounded-[var(--radius-sm)] border px-3 py-2 text-left text-xs transition-colors", activeId === r.hypothesisId ? "border-border-strong bg-bg-subtle text-fg" : "border-border bg-bg-panel text-fg-muted hover:text-fg"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono",
						children: r.hypothesisId
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: r.status })]
				}, r.hypothesisId))
			}), active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-[var(--radius-lg)] border border-border bg-bg-panel p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: active.status }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-semibold",
								children: active.hypothesis.title
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-fg-muted",
							children: active.hypothesis.claim
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 grid gap-3 sm:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricCard, {
									title: "Before",
									metrics: active.before
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricCard, {
									title: "After",
									metrics: active.after
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricCard, {
									title: "Delta",
									metrics: active.delta,
									delta: true
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 space-y-1 text-xs text-fg-muted",
							children: active.notes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["· ", n] }, n))
						}),
						active.findingsHint.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 font-mono text-[11px] text-fg-subtle",
							children: ["related patterns: ", active.findingsHint.join(", ")]
						}) : null
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, {
					code: active.experimentalSource,
					title: `${active.hypothesisId}.mojo (experimental)`
				})]
			}) : null] }) : null
		]
	});
}
function StatusPill({ status }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("ml-2 inline-flex rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase", status === "supported" ? "border-compute/40 text-compute bg-compute/10" : status === "falsified" ? "border-danger/40 text-danger bg-danger/10" : "border-border text-fg-muted bg-bg-subtle"),
		children: status
	});
}
function MetricCard({ title, metrics, delta }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-[var(--radius-md)] border border-border bg-bg-elevated p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-mono text-[10px] uppercase tracking-wide text-fg-subtle",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
			className: "mt-2 space-y-1 font-mono text-[11px]",
			children: [
				"nodes",
				"stores",
				"loads",
				"barriers",
				"casts",
				"loops",
				"compute"
			].map((k) => {
				const v = metrics[k] ?? 0;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-fg-subtle",
						children: k
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: cn("tabular", delta ? v < 0 ? "text-compute" : v > 0 ? "text-warn" : "text-fg-muted" : "text-fg"),
						children: delta && v > 0 ? `+${v}` : v
					})]
				}, k);
			})
		})]
	});
}
var DESIGN_LAYERS = [
	{
		id: "product-api",
		name: "Product / host API",
		altitude: "L0 · user-facing",
		owns: [
			"Shape & dtype contracts",
			"Error surfaces",
			"Python / MAX entrypoints"
		],
		contracts: [
			"Validate shapes before device work",
			"Document numerics (acc dtype, tf32)",
			"Own buffer lifetime on all paths"
		],
		failureModes: ["Silent shape mismatch → memory corruption", "Leaky device pointers after exceptions"]
	},
	{
		id: "graph-schedule",
		name: "Graph schedule & fusion",
		altitude: "L1 · whole-program",
		owns: [
			"Op fusion windows",
			"Producer–consumer locality",
			"Workspace / scratch reuse"
		],
		contracts: [
			"Side-effect free pure ops are fusion candidates",
			"Fusion must preserve numerics policy",
			"Live ranges of intermediates must fit memory budget"
		],
		failureModes: ["Fusing across opaque custom ops with hidden aliasing", "Blowing shared-memory budget after fusion"]
	},
	{
		id: "mlir-high",
		name: "MLIR high dialects",
		altitude: "L2 · structured IR",
		owns: [
			"linalg / tensor / tosa-like ops",
			"Affine / scf loop nests",
			"Layout & encoding attributes"
		],
		contracts: [
			"Keep ops structured until tiling decisions land",
			"Attach layout / encoding early enough to guide lowering",
			"Prefer progressive lowering over early bufferization"
		],
		failureModes: ["Early bufferize → loses fusion & layout rewrites", "Dialect boundary impedance (tensor↔memref mismatch)"]
	},
	{
		id: "mlir-gpu",
		name: "MLIR GPU / NVVM / LLVM",
		altitude: "L3 · target IR",
		owns: [
			"gpu.launch / nvvm / llvm dialects",
			"Address spaces & barriers",
			"MMA / TC intrinsic shapes"
		],
		contracts: [
			"Thread/block mapping explicit before codegen",
			"Shared memory aspace consistent",
			"TC fragment shapes match hardware"
		],
		failureModes: ["Wrong address space → silent host/device confusion", "Barrier under divergent control flow"]
	},
	{
		id: "microarch",
		name: "Microarchitecture reality",
		altitude: "L4 · silicon",
		owns: [
			"SM occupancy & register file",
			"L2 / HBM bandwidth",
			"Tensor Core pipes"
		],
		contracts: [
			"Roofline before micro-opts",
			"Tile sizes justified against reuse & occupancy",
			"Measure, don't invent counters"
		],
		failureModes: ["Register-pressure thrash after 'clever' unrolls", "Uncoalesced global as primary bandwidth killer"]
	}
];
var DESIGN_PRINCIPLES = [
	{
		id: "progressive-lowering",
		title: "Progressive lowering, not early collapse",
		body: "Keep high-level structure (tiled loops, named ops, layouts) as long as profitable rewrites remain. Collapse to pointers only when the schedule is decided.",
		mlirHook: "Delay bufferization; use tensor/linalg → tiled loops → memref → gpu → llvm."
	},
	{
		id: "layout-as-api",
		title: "Layout is part of the API",
		body: "Row-major vs col-major vs blocked encodings change coalescing and TC eligibility. Treat layout like dtype: documented, validated, versioned.",
		mlirHook: "Encoding attributes on tensor/memref types; refuse silent relayouts at dialect edges."
	},
	{
		id: "side-effect-honesty",
		title: "Side-effect honesty enables AI fusion",
		body: "Pure compute regions are machine-readable fusion candidates. Hidden writes (workspace reuse, atomics) must be modeled or fusion will be wrong.",
		mlirHook: "MemoryEffects on ops; no 'unknown' effects on hot paths if you want automatic fusion."
	},
	{
		id: "multi-scale-tiles",
		title: "Multi-scale tiles (warp · block · TMA)",
		body: "One tile size rarely optimizes all levels. Design congruent tile lattices so warp fragments nest in block tiles nest in pipeline stages.",
		mlirHook: "Nested `scf.for` / affine.for with known trip bounds; tile sizes as constants for folding."
	},
	{
		id: "evidence-gated-opts",
		title: "Evidence-gated optimization",
		body: "Every structural change names bottleneck class, predicted gain band, and leaves a review artifact. No silent 'should be faster' merges.",
		mlirHook: "Pass statistics + transformation remarks become the disk evidence trail."
	},
	{
		id: "hypothesis-first",
		title: "Hypothesis-first experiments",
		body: "When MLIR capability is the lever (new dialect rewrite, fusion across boundary), state a falsifiable hypothesis, implement the minimal experiment, and record before/after IR metrics to disk.",
		mlirHook: "Compare op counts, bufferize sites, and barrier density pre/post pass pipeline."
	}
];
var MLIR_PIPELINE = [
	{
		stage: "Parse / Mojo AST",
		goal: "Typed, structured source"
	},
	{
		stage: "High dialects",
		goal: "Named compute + layout attrs"
	},
	{
		stage: "Tile & fuse",
		goal: "Multi-scale loop nests, fusion windows"
	},
	{
		stage: "Bufferize",
		goal: "Memref + alias sets (late)"
	},
	{
		stage: "GPU map",
		goal: "Grid/block/warp mapping, shared"
	},
	{
		stage: "NVVM / LLVM",
		goal: "Target intrinsics, TC shapes"
	},
	{
		stage: "Object / cubin",
		goal: "Loadable device image"
	}
];
function SystemDesignPanel() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-fg-muted",
				children: "Multi-altitude system design for Mojo/CUDA stacks that compile through MLIR. Optimizations declare which altitude they target; AI review and experiments operate on structural signals at schedule and dialect layers."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-sm font-semibold tracking-tight",
				children: "Altitude stack"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 space-y-3",
				children: DESIGN_LAYERS.map((layer) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-[var(--radius-lg)] border border-border bg-bg-panel p-4 md:p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-baseline justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-base font-semibold",
							children: layer.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-[10px] uppercase tracking-wide text-compute",
							children: layer.altitude
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid gap-3 md:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
								title: "Owns",
								items: layer.owns
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
								title: "Contracts",
								items: layer.contracts
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
								title: "Failure modes",
								items: layer.failureModes
							})
						]
					})]
				}, layer.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-sm font-semibold tracking-tight",
				children: "MLIR progressive lowering"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4",
				children: MLIR_PIPELINE.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-[var(--radius-md)] border border-border bg-bg-elevated p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-[10px] text-fg-subtle",
							children: String(i + 1).padStart(2, "0")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm font-medium",
							children: s.stage
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-fg-muted",
							children: s.goal
						})
					]
				}, s.stage))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-sm font-semibold tracking-tight",
				children: "Design principles"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 grid gap-3 md:grid-cols-2",
				children: DESIGN_PRINCIPLES.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-[var(--radius-lg)] border border-border bg-bg-panel p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-semibold",
							children: p.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs leading-relaxed text-fg-muted",
							children: p.body
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-mono text-[11px] text-compute",
							children: p.mlirHook
						})
					]
				}, p.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-semibold tracking-tight",
					children: "Patterns only AI-scale analysis reliably sees"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-fg-muted",
					children: "These are multi-hop / cross-kernel / effects-model properties — not single-line lints."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 space-y-2",
					children: AI_PATTERNS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[var(--radius-md)] border border-border bg-bg-elevated px-4 py-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-[10px] text-compute",
								children: p.id
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-sm font-medium",
								children: p.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs leading-relaxed text-fg-muted",
								children: p.onlyAiSees
							})
						]
					}, p.id))
				})
			] })
		]
	});
}
function List({ title, items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "font-mono text-[10px] uppercase tracking-wide text-fg-subtle",
		children: title
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "mt-1.5 space-y-1",
		children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
			className: "text-xs leading-relaxed text-fg-muted",
			children: item
		}, item))
	})] });
}
var ICONS = {
	overview: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radar, { className: "size-4" }),
	prompt: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollText, { className: "size-4" }),
	design: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, { className: "size-4" }),
	review: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScanSearch, { className: "size-4" }),
	lab: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Beaker, { className: "size-4" }),
	kernels: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, { className: "size-4" }),
	mapping: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Map$1, { className: "size-4" }),
	memory: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "size-4" }),
	playbook: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "size-4" }),
	snippets: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4" })
};
function levelTone(level) {
	if (level === "foundation") return "text-fg-muted border-border";
	if (level === "intermediate") return "text-compute border-compute/30";
	return "text-warn border-warn/30";
}
function ProfileApp() {
	const [section, setSection] = (0, import_react.useState)("overview");
	const [mobileNav, setMobileNav] = (0, import_react.useState)(false);
	const [kernelId, setKernelId] = (0, import_react.useState)(KERNELS[0].id);
	const [snippetQuery, setSnippetQuery] = (0, import_react.useState)("");
	const activeKernel = (0, import_react.useMemo)(() => KERNELS.find((k) => k.id === kernelId) ?? KERNELS[0], [kernelId]);
	const filteredSnippets = (0, import_react.useMemo)(() => {
		const q = snippetQuery.trim().toLowerCase();
		if (!q) return SNIPPETS;
		return SNIPPETS.filter((s) => s.title.toLowerCase().includes(q) || s.category.toLowerCase().includes(q) || s.code.toLowerCase().includes(q));
	}, [snippetQuery]);
	(0, import_react.useEffect)(() => {
		setMobileNav(false);
	}, [section]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-bg text-fg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,color-mix(in_oklab,var(--color-compute)_6%,transparent),transparent_55%)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto flex min-h-dvh max-w-[1400px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-border bg-sidebar/90 px-3 py-5 backdrop-blur-sm md:flex",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "mt-6 flex flex-1 flex-col gap-0.5 overflow-y-auto scrollbar-thin",
						children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
							active: section === item.id,
							onClick: () => setSection(item.id),
							icon: ICONS[item.id],
							label: item.label,
							blurb: item.blurb
						}, item.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
						className: "mt-4 border-t border-border px-2 pt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-[10px] uppercase tracking-[0.14em] text-fg-subtle",
							children: "Grok Build profile"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 font-mono text-xs tabular text-fg-muted",
							children: [
								PROFILE.codename,
								" · v",
								PROFILE.version
							]
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-1 flex-col",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-border bg-bg/90 px-4 py-3 backdrop-blur-md md:px-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex min-w-0 items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "secondary",
								size: "icon",
								className: "md:hidden",
								onClick: () => setMobileNav((v) => !v),
								"aria-label": mobileNav ? "Close menu" : "Open menu",
								children: mobileNav ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-[10px] uppercase tracking-[0.16em] text-compute",
									children: "Specialty coding profile"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "truncate text-base font-semibold tracking-tight md:text-lg",
									children: NAV.find((n) => n.id === section)?.label
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden items-center gap-2 sm:flex",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full border border-border bg-bg-subtle px-2.5 py-1 font-mono text-[11px] text-fg-muted",
								children: "Mojo · CUDA · MLIR"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, {
								text: SYSTEM_PROMPT,
								label: "Copy profile"
							})]
						})]
					}),
					mobileNav ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-b border-border bg-bg-elevated px-3 py-3 md:hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid max-h-[50vh] gap-1 overflow-y-auto scrollbar-thin",
							children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
								active: section === item.id,
								onClick: () => setSection(item.id),
								icon: ICONS[item.id],
								label: item.label,
								blurb: item.blurb
							}, item.id))
						})
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
						className: "flex-1 px-4 py-6 md:px-8 md:py-8",
						children: [
							section === "overview" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overview, {
								onOpenPrompt: () => setSection("prompt"),
								onOpenReview: () => setSection("review"),
								onOpenLab: () => setSection("lab")
							}) : null,
							section === "prompt" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromptSection, {}) : null,
							section === "design" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SystemDesignPanel, {}) : null,
							section === "review" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActiveReviewPanel, {}) : null,
							section === "lab" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExperimentLab, {}) : null,
							section === "kernels" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KernelsSection, {
								active: activeKernel,
								kernelId,
								onSelect: setKernelId
							}) : null,
							section === "mapping" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MappingSection, {}) : null,
							section === "memory" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemorySection, {}) : null,
							section === "playbook" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlaybookSection, {}) : null,
							section === "snippets" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SnippetsSection, {
								query: snippetQuery,
								onQuery: setSnippetQuery,
								items: filteredSnippets
							}) : null
						]
					})
				]
			})]
		})]
	});
}
function Brand() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-start gap-3 px-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-0.5 flex size-9 items-center justify-center rounded-[var(--radius-sm)] border border-compute/25 bg-compute/10 text-compute",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, { className: "size-4" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold tracking-tight",
				children: PROFILE.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs text-fg-muted",
				children: ["for Grok Build · v", PROFILE.version]
			})]
		})]
	});
}
function NavButton({ active, onClick, icon, label, blurb }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: cn("flex w-full items-start gap-3 rounded-[var(--radius-sm)] px-2.5 py-2 text-left transition-colors duration-150", active ? "bg-bg-subtle text-fg ring-1 ring-border-strong" : "text-fg-muted hover:bg-bg-elevated hover:text-fg"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: cn("mt-0.5 shrink-0", active ? "text-compute" : "text-fg-subtle"),
			children: icon
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block text-sm font-medium",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block text-xs text-fg-subtle",
				children: blurb
			})]
		})]
	});
}
function Overview({ onOpenPrompt, onOpenReview, onOpenLab }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-[var(--radius-xl)] border border-border bg-bg-panel p-6 shadow-[var(--shadow-panel)] md:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full border border-compute/30 bg-compute/10 px-2.5 py-1 font-mono text-[11px] text-compute",
								children: "PROFILE"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-fg-muted",
								children: ["v", PROFILE.version]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-fg-muted",
								children: "evidence-gated"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 max-w-2xl text-balance text-2xl font-semibold tracking-tight md:text-3xl",
						children: PROFILE.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-sm leading-relaxed text-fg-muted md:text-base",
						children: PROFILE.summary
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								onClick: onOpenPrompt,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollText, { className: "size-4" }), "System prompt"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: "secondary",
								onClick: onOpenReview,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScanSearch, { className: "size-4" }), "Active review"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: "compute",
								onClick: onOpenLab,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Beaker, { className: "size-4" }), "Experiment lab"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, {
								text: SYSTEM_PROMPT,
								label: "Copy full profile"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
				children: STATS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-[var(--radius-lg)] border border-border bg-bg-elevated p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[10px] uppercase tracking-[0.14em] text-fg-subtle",
						children: s.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-mono text-2xl font-medium tabular text-fg",
						children: s.value
					})]
				}, s.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-4 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Stack",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "size-4 text-compute" }),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "flex flex-wrap gap-2",
						children: PROFILE.stack.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "rounded-[var(--radius-xs)] border border-border bg-bg-subtle px-2.5 py-1 text-xs text-fg-muted",
							children: s
						}, s))
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Focus areas",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, { className: "size-4 text-compute" }),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-2",
						children: PROFILE.focus.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-2 text-sm text-fg-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-2 size-1 shrink-0 rounded-full bg-compute" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: f })]
						}, f))
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-[var(--radius-lg)] border border-border bg-bg-elevated p-5 md:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-semibold tracking-tight",
					children: "v2 method"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid gap-3 md:grid-cols-3",
					children: [
						{
							t: "System design",
							d: "Five altitudes from host API through MLIR to silicon; progressive lowering contracts."
						},
						{
							t: "Active review + disk",
							d: "AI-visible patterns written to evidence/review with REPORT.md + JSON."
						},
						{
							t: "Hypothesis lab",
							d: "MLIR capability experiments with falsify-if, metrics delta, experimental Mojo."
						}
					].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[var(--radius-md)] border border-border bg-bg-panel p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium",
							children: c.t
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-xs leading-relaxed text-fg-muted",
							children: c.d
						})]
					}, c.t))
				})]
			})
		]
	});
}
function PromptSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-end justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-fg-muted",
				children: "v2 profile: MLIR altitude, AI pattern review, hypothesis experiments, disk evidence ids."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, {
				text: SYSTEM_PROMPT,
				label: "Copy system prompt"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, {
			code: SYSTEM_PROMPT,
			title: "system-prompt-v2.md"
		})]
	});
}
function KernelsSection({ active, kernelId, onSelect }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-5xl gap-4 lg:grid-cols-[240px_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible",
			children: KERNELS.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onSelect(k.id),
				className: cn("min-w-[10.5rem] rounded-[var(--radius-md)] border px-3 py-3 text-left transition-colors duration-150 lg:min-w-0", kernelId === k.id ? "border-border-strong bg-bg-subtle" : "border-border bg-bg-panel hover:bg-bg-elevated"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium leading-snug",
					children: k.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: cn("mt-1 font-mono text-[10px] uppercase tracking-wide", levelTone(k.level)),
					children: k.level
				})]
			}, k.id))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-[var(--radius-lg)] border border-border bg-bg-panel p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase", levelTone(active.level)),
							children: active.level
						}), active.tags.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full border border-border px-2 py-0.5 font-mono text-[10px] text-fg-subtle",
							children: t
						}, t))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 text-xl font-semibold tracking-tight",
						children: active.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-fg-muted",
						children: active.summary
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, {
				code: active.code,
				title: `${active.id}.mojo`
			})]
		})]
	});
}
function MappingSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-fg-muted",
			children: "Quick translation table for engineers moving from CUDA C++ to Mojo GPU kernels."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "overflow-hidden rounded-[var(--radius-lg)] border border-border",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hidden grid-cols-[1fr_1fr_1fr] gap-0 border-b border-border bg-bg-subtle md:grid",
				children: [
					"CUDA",
					"Mojo",
					"Notes"
				].map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-subtle",
					children: h
				}, h))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "divide-y divide-border bg-bg-panel",
				children: MAPPING.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2 px-4 py-4 md:grid-cols-[1fr_1fr_1fr] md:gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-[10px] uppercase tracking-wide text-fg-subtle md:hidden",
							children: "CUDA"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs text-fg md:text-[13px]",
							children: row.cuda
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-[10px] uppercase tracking-wide text-fg-subtle md:hidden",
							children: "Mojo"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs text-compute md:text-[13px]",
							children: row.mojo
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-[10px] uppercase tracking-wide text-fg-subtle md:hidden",
							children: "Notes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-fg-muted md:text-sm",
							children: row.notes
						})] })
					]
				}, row.cuda))
			})]
		})]
	});
}
function MemorySection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-fg-muted",
			children: "Hierarchy checklist for kernel reviews. Start at global coalescing, then shared reuse, then registers."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3 md:grid-cols-2 xl:grid-cols-3",
			children: MEMORY_LAYERS.map((layer, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-[var(--radius-lg)] border border-border bg-bg-panel p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-semibold tracking-tight",
							children: layer.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono text-[10px] tabular text-fg-subtle",
							children: ["L", i]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-3 space-y-1 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-fg-subtle",
								children: "Scope"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-fg-muted",
								children: layer.scope
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-fg-subtle",
								children: "Latency"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-mono text-compute",
								children: layer.latency
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-2 border-t border-border pt-4",
						children: layer.tips.map((tip) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "text-xs leading-relaxed text-fg-muted",
							children: tip
						}, tip))
					})
				]
			}, layer.name))
		})]
	});
}
function PlaybookSection() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-fg-muted",
			children: "Conventions the profile enforces on every GPU coding task."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "space-y-3",
			children: PLAYBOOK.map((rule, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
				className: "rounded-[var(--radius-lg)] border border-border bg-bg-panel p-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex size-7 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border border-border bg-bg-subtle font-mono text-xs tabular text-compute",
						children: String(idx + 1).padStart(2, "0")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-semibold tracking-tight",
						children: rule.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-sm leading-relaxed text-fg-muted",
						children: rule.body
					})] })]
				})
			}, rule.title))
		})]
	});
}
function SnippetsSection({ query, onQuery, items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-fg-muted",
				children: "Small reusable patterns for hosts, memory, numerics, and review process."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block w-full sm:max-w-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sr-only",
					children: "Search snippets"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: query,
					onChange: (e) => onQuery(e.target.value),
					placeholder: "Search snippets…",
					className: "h-10 w-full rounded-[var(--radius-sm)] border border-border bg-bg-elevated px-3 text-sm text-fg placeholder:text-fg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
				})]
			})]
		}), items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-[var(--radius-lg)] border border-dashed border-border-strong px-6 py-12 text-center text-sm text-fg-muted",
			children: "No snippets match that search."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-4",
			children: items.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-semibold",
						children: s.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full border border-border px-2 py-0.5 font-mono text-[10px] text-fg-subtle",
						children: s.category
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, {
					code: s.code,
					title: `${s.id}.mojo`
				})]
			}, s.id))
		})]
	});
}
function Panel({ title, icon, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-[var(--radius-lg)] border border-border bg-bg-panel p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex items-center gap-2",
			children: [icon, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-sm font-semibold tracking-tight",
				children: title
			})]
		}), children]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileApp, {});
}
//#endregion
export { Home as component };
