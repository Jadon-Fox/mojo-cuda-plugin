/** Advanced system design knowledge for Mojo / CUDA / MLIR GPU stacks. */

export type DesignLayer = {
  id: string;
  name: string;
  altitude: string;
  owns: string[];
  contracts: string[];
  failureModes: string[];
};

export const DESIGN_LAYERS: DesignLayer[] = [
  {
    id: "product-api",
    name: "Product / host API",
    altitude: "L0 · user-facing",
    owns: [
      "Shape & dtype contracts",
      "Error surfaces",
      "Python / MAX entrypoints",
    ],
    contracts: [
      "Validate shapes before device work",
      "Document numerics (acc dtype, tf32)",
      "Own buffer lifetime on all paths",
    ],
    failureModes: [
      "Silent shape mismatch → memory corruption",
      "Leaky device pointers after exceptions",
    ],
  },
  {
    id: "graph-schedule",
    name: "Graph schedule & fusion",
    altitude: "L1 · whole-program",
    owns: [
      "Op fusion windows",
      "Producer–consumer locality",
      "Workspace / scratch reuse",
    ],
    contracts: [
      "Side-effect free pure ops are fusion candidates",
      "Fusion must preserve numerics policy",
      "Live ranges of intermediates must fit memory budget",
    ],
    failureModes: [
      "Fusing across opaque custom ops with hidden aliasing",
      "Blowing shared-memory budget after fusion",
    ],
  },
  {
    id: "mlir-high",
    name: "MLIR high dialects",
    altitude: "L2 · structured IR",
    owns: [
      "linalg / tensor / tosa-like ops",
      "Affine / scf loop nests",
      "Layout & encoding attributes",
    ],
    contracts: [
      "Keep ops structured until tiling decisions land",
      "Attach layout / encoding early enough to guide lowering",
      "Prefer progressive lowering over early bufferization",
    ],
    failureModes: [
      "Early bufferize → loses fusion & layout rewrites",
      "Dialect boundary impedance (tensor↔memref mismatch)",
    ],
  },
  {
    id: "mlir-gpu",
    name: "MLIR GPU / NVVM / LLVM",
    altitude: "L3 · target IR",
    owns: [
      "gpu.launch / nvvm / llvm dialects",
      "Address spaces & barriers",
      "MMA / TC intrinsic shapes",
    ],
    contracts: [
      "Thread/block mapping explicit before codegen",
      "Shared memory aspace consistent",
      "TC fragment shapes match hardware",
    ],
    failureModes: [
      "Wrong address space → silent host/device confusion",
      "Barrier under divergent control flow",
    ],
  },
  {
    id: "microarch",
    name: "Microarchitecture reality",
    altitude: "L4 · silicon",
    owns: [
      "SM occupancy & register file",
      "L2 / HBM bandwidth",
      "Tensor Core pipes",
    ],
    contracts: [
      "Roofline before micro-opts",
      "Tile sizes justified against reuse & occupancy",
      "Measure, don't invent counters",
    ],
    failureModes: [
      "Register-pressure thrash after 'clever' unrolls",
      "Uncoalesced global as primary bandwidth killer",
    ],
  },
];

export type DesignPrinciple = {
  id: string;
  title: string;
  body: string;
  mlirHook: string;
};

export const DESIGN_PRINCIPLES: DesignPrinciple[] = [
  {
    id: "progressive-lowering",
    title: "Progressive lowering, not early collapse",
    body: "Keep high-level structure (tiled loops, named ops, layouts) as long as profitable rewrites remain. Collapse to pointers only when the schedule is decided.",
    mlirHook:
      "Delay bufferization; use tensor/linalg → tiled loops → memref → gpu → llvm.",
  },
  {
    id: "layout-as-api",
    title: "Layout is part of the API",
    body: "Row-major vs col-major vs blocked encodings change coalescing and TC eligibility. Treat layout like dtype: documented, validated, versioned.",
    mlirHook:
      "Encoding attributes on tensor/memref types; refuse silent relayouts at dialect edges.",
  },
  {
    id: "side-effect-honesty",
    title: "Side-effect honesty enables AI fusion",
    body: "Pure compute regions are machine-readable fusion candidates. Hidden writes (workspace reuse, atomics) must be modeled or fusion will be wrong.",
    mlirHook:
      "MemoryEffects on ops; no 'unknown' effects on hot paths if you want automatic fusion.",
  },
  {
    id: "multi-scale-tiles",
    title: "Multi-scale tiles (warp · block · TMA)",
    body: "One tile size rarely optimizes all levels. Design congruent tile lattices so warp fragments nest in block tiles nest in pipeline stages.",
    mlirHook:
      "Nested `scf.for` / affine.for with known trip bounds; tile sizes as constants for folding.",
  },
  {
    id: "evidence-gated-opts",
    title: "Evidence-gated optimization",
    body: "Every structural change names bottleneck class, predicted gain band, and leaves a review artifact. No silent 'should be faster' merges.",
    mlirHook:
      "Pass statistics + transformation remarks become the disk evidence trail.",
  },
  {
    id: "hypothesis-first",
    title: "Hypothesis-first experiments",
    body: "When MLIR capability is the lever (new dialect rewrite, fusion across boundary), state a falsifiable hypothesis, implement the minimal experiment, and record before/after IR metrics to disk.",
    mlirHook:
      "Compare op counts, bufferize sites, and barrier density pre/post pass pipeline.",
  },
];

export const MLIR_PIPELINE = [
  { stage: "Parse / Mojo AST", goal: "Typed, structured source" },
  { stage: "High dialects", goal: "Named compute + layout attrs" },
  { stage: "Tile & fuse", goal: "Multi-scale loop nests, fusion windows" },
  { stage: "Bufferize", goal: "Memref + alias sets (late)" },
  { stage: "GPU map", goal: "Grid/block/warp mapping, shared" },
  { stage: "NVVM / LLVM", goal: "Target intrinsics, TC shapes" },
  { stage: "Object / cubin", goal: "Loadable device image" },
];
