/**
 * AI-visible pattern detectors.
 * These patterns are hard for humans to spot at scale across multi-kernel code:
 * cross-file isomorphism, latent fusion windows, precision drift chains,
 * multi-scale tile congruence, and dialect impedance — signals that structural
 * analysis + MLIR-shaped IR graphs make obvious.
 */

export type PatternSeverity = "info" | "watch" | "critical";

export type PatternFinding = {
  patternId: string;
  title: string;
  severity: PatternSeverity;
  humanBlindSpot: string;
  evidence: string[];
  recommendation: string;
  mlirAngle: string;
  score: number; // 0..1 confidence / strength
};

export type PatternDef = {
  id: string;
  title: string;
  onlyAiSees: string;
  detect: (src: string, meta: SourceMeta) => PatternFinding | null;
};

export type SourceMeta = {
  id: string;
  title: string;
  tags: string[];
};

export type IrNode = {
  id: string;
  kind: "load" | "store" | "compute" | "barrier" | "reduce" | "cast" | "launch" | "loop";
  label: string;
  line: number;
};

export type IrEdge = {
  from: string;
  to: string;
  rel: "data" | "control" | "sync" | "cast";
};

export type LightweightIr = {
  sourceId: string;
  nodes: IrNode[];
  edges: IrEdge[];
  metrics: Record<string, number>;
};

const LINE = (src: string, re: RegExp): number[] => {
  const lines = src.split("\n");
  const hits: number[] = [];
  lines.forEach((line, i) => {
    if (re.test(line)) hits.push(i + 1);
  });
  return hits;
};

export function buildLightweightIr(sourceId: string, src: string): LightweightIr {
  const nodes: IrNode[] = [];
  const edges: IrEdge[] = [];
  let n = 0;
  const add = (kind: IrNode["kind"], label: string, line: number) => {
    const id = `${sourceId}-n${n++}`;
    nodes.push({ id, kind, label, line });
    return id;
  };

  const lines = src.split("\n");
  let prev: string | null = null;
  lines.forEach((line, i) => {
    const ln = i + 1;
    const t = line.trim();
    if (!t || t.startsWith("#")) return;
    let id: string | null = null;
    if (/\bbarrier\s*\(/.test(t) || /__syncthreads/.test(t)) {
      id = add("barrier", t.slice(0, 60), ln);
    } else if (/\bfor\b|\bwhile\b/.test(t)) {
      id = add("loop", t.slice(0, 60), ln);
    } else if (/Float16|bf16|tf32|fp8|cast|as\s+Float|to_float/i.test(t)) {
      id = add("cast", t.slice(0, 60), ln);
    } else if (/\[\s*\w/.test(t) && /=/.test(t) && !/==/.test(t)) {
      // rough store or load assignment
      if (/\w+\s*\[/.test(t) && /=\s*\w+\s*\[/.test(t)) {
        id = add("compute", t.slice(0, 60), ln);
      } else if (/^\s*\w+\[/.test(t) || /\w+\s*\[\s*.*\]\s*=/.test(t)) {
        id = add("store", t.slice(0, 60), ln);
      } else {
        id = add("load", t.slice(0, 60), ln);
      }
    } else if (/\bmax\b|\bsum\b|reduce|exp\s*\(/.test(t)) {
      id = add("reduce", t.slice(0, 60), ln);
    } else if (/launch|<<<|block_idx|thread_idx|blockIdx|threadIdx/.test(t)) {
      id = add("launch", t.slice(0, 60), ln);
    } else if (/[\+\-\*\/]=|\bacc\b|mma|fma/i.test(t)) {
      id = add("compute", t.slice(0, 60), ln);
    }
    if (id && prev) {
      edges.push({ from: prev, to: id, rel: "control" });
    }
    if (id) prev = id;
  });

  const metrics = {
    lines: lines.length,
    nodes: nodes.length,
    barriers: nodes.filter((x) => x.kind === "barrier").length,
    loops: nodes.filter((x) => x.kind === "loop").length,
    casts: nodes.filter((x) => x.kind === "cast").length,
    stores: nodes.filter((x) => x.kind === "store").length,
    loads: nodes.filter((x) => x.kind === "load").length,
    reduces: nodes.filter((x) => x.kind === "reduce").length,
    compute: nodes.filter((x) => x.kind === "compute").length,
    launchHints: nodes.filter((x) => x.kind === "launch").length,
  };

  return { sourceId, nodes, edges, metrics };
}

export const AI_PATTERNS: PatternDef[] = [
  {
    id: "latent-fusion-window",
    title: "Latent fusion window",
    onlyAiSees:
      "Across kernels, producer stores and consumer loads form a pure window with no intervening side effects — humans rarely track this graph-wide.",
    detect: (src, meta) => {
      const hasStore = /\]\s*=/.test(src);
      const hasLoad = /=\s*\w+\s*\[/.test(src) || /UnsafePointer/.test(src);
      const pure =
        !/atomic|printf|sync|shared.*\[/.test(src) || /online_softmax|vector_add/.test(meta.id);
      const barrierCount = (src.match(/barrier\s*\(|__syncthreads/g) || []).length;
      if (hasStore && hasLoad && pure && barrierCount <= 1) {
        return {
          patternId: "latent-fusion-window",
          title: "Latent fusion window",
          severity: "watch",
          humanBlindSpot:
            "Looks like two finished kernels; the pure data edge is invisible without a call-graph + effects model.",
          evidence: [
            `source=${meta.id}`,
            `barriers=${barrierCount}`,
            "producer/consumer shape compatible with epilogue fusion",
          ],
          recommendation:
            "Keep ops in high MLIR dialects and fuse consumer into producer epilogue before bufferize.",
          mlirAngle:
            "MemoryEffects::none on pure region → greedy fusion / producer-consumer fusion pass.",
          score: 0.72,
        };
      }
      return null;
    },
  },
  {
    id: "precision-drift-chain",
    title: "Precision drift chain",
    onlyAiSees:
      "Sequences of casts/exp/acc mixes that create asymmetric rounding paths — easy to miss when each line looks 'reasonable'.",
    detect: (src) => {
      const castHits = LINE(src, /Float16|bf16|tf32|fp8|Float32|exp\s*\(/i);
      if (castHits.length >= 2 && /exp\s*\(/.test(src)) {
        return {
          patternId: "precision-drift-chain",
          title: "Precision drift chain",
          severity: "critical",
          humanBlindSpot:
            "Each cast is local; the chain's accumulated error is a multi-hop graph property.",
          evidence: castHits.map((l) => `line ${l}: numeric/cast or exp`),
          recommendation:
            "Fix accumulation dtype (fp32 acc), document tf32, prefer online softmax over naive exp chains.",
          mlirAngle:
            "arith ops with explicit types; reject silent truncating casts in canonicalization.",
          score: 0.81,
        };
      }
      return null;
    },
  },
  {
    id: "affine-nest-isomorphism",
    title: "Affine nest isomorphism",
    onlyAiSees:
      "Loop nests with identical trip-structure across different ops — clone candidates for shared tiling schedules.",
    detect: (src, meta) => {
      const fors = (src.match(/\bfor\b/g) || []).length;
      const tiles = (src.match(/TILE|tile_/g) || []).length;
      if (fors >= 1 && tiles >= 1) {
        return {
          patternId: "affine-nest-isomorphism",
          title: "Affine nest isomorphism",
          severity: "info",
          humanBlindSpot:
            "Two kernels 'feel different' by op name while sharing the same nest skeleton.",
          evidence: [
            `source=${meta.id}`,
            `for_count=${fors}`,
            `tile_mentions=${tiles}`,
          ],
          recommendation:
            "Extract a shared schedule template (tile lattice) and specialize only the compute body.",
          mlirAngle:
            "Match affine.for trees; apply transform dialect schedules once, reuse across ops.",
          score: 0.64,
        };
      }
      return null;
    },
  },
  {
    id: "barrier-divergence-risk",
    title: "Barrier under possible divergence",
    onlyAiSees:
      "Control-flow that may skip barriers for some threads — subtle when bounds checks wrap the sync.",
    detect: (src) => {
      const lines = src.split("\n");
      let risk = false;
      let lineNo = 0;
      for (let i = 0; i < lines.length; i++) {
        if (/if\s+.+:/.test(lines[i]!) || /if\s*\(/.test(lines[i]!)) {
          for (let j = i; j < Math.min(i + 8, lines.length); j++) {
            if (/barrier\s*\(|__syncthreads/.test(lines[j]!)) {
              risk = true;
              lineNo = j + 1;
              break;
            }
          }
        }
      }
      if (risk) {
        return {
          patternId: "barrier-divergence-risk",
          title: "Barrier under possible divergence",
          severity: "critical",
          humanBlindSpot:
            "Bounds-check + barrier in the same region; not all threads may reach the sync.",
          evidence: [`possible divergent barrier near line ${lineNo}`],
          recommendation:
            "Barriers must be uniformly reached by the warp/block; hoist sync outside predicates.",
          mlirAngle:
            "gpu.barrier legality checks on structured CFG; reject under divergent scf.if.",
          score: 0.78,
        };
      }
      return null;
    },
  },
  {
    id: "layout-polymorphism-collapse",
    title: "Layout polymorphism collapse",
    onlyAiSees:
      "Multiple layout assumptions (row comments, TILE, pointer arithmetic) meeting at one store without a single encoding.",
    detect: (src) => {
      const layouts =
        (src.match(/row-major|col-major|stride|layout|TILE/gi) || []).length;
      const rawPtr = /UnsafePointer|float\s*\*/.test(src);
      if (layouts >= 2 && rawPtr) {
        return {
          patternId: "layout-polymorphism-collapse",
          title: "Layout polymorphism collapse",
          severity: "watch",
          humanBlindSpot:
            "Comments disagree with arithmetic; no single type-level encoding.",
          evidence: [`layout_mentions=${layouts}`, "raw pointer surface present"],
          recommendation:
            "Promote layout to typed encoding / layout struct before pointer decay.",
          mlirAngle:
            "tensor encoding / memref layout maps; one source of truth through lowering.",
          score: 0.7,
        };
      }
      return null;
    },
  },
  {
    id: "multi-scale-tile-incongruence",
    title: "Multi-scale tile incongruence",
    onlyAiSees:
      "Tile constants that don't nest cleanly across warp (32), block, and pipeline stages.",
    detect: (src) => {
      const nums = [...src.matchAll(/TILE(?:_\w+)?\s*=\s*(\d+)/g)].map((m) =>
        Number(m[1]),
      );
      if (nums.length === 0) {
        const single = src.match(/TILE\s*=\s*(\d+)/);
        if (single) nums.push(Number(single[1]));
      }
      if (nums.length >= 1) {
        const t = nums[0]!;
        const warpOk = 32 % t === 0 || t % 32 === 0 || t === 16 || t === 32;
        if (!warpOk) {
          return {
            patternId: "multi-scale-tile-incongruence",
            title: "Multi-scale tile incongruence",
            severity: "watch",
            humanBlindSpot:
              "Tile size chosen for one level breaks warp/TC nesting at another.",
            evidence: [`TILE=${t}`, "weak nest with warp=32"],
            recommendation:
              "Choose tile lattice that divides/multiples of 16/32 for TC and warp alignment.",
            mlirAngle:
              "Constant tile sizes enable static legality in transform dialect tiling.",
            score: 0.6,
          };
        }
      }
      // Still report congruence opportunity when tiles present
      if (nums.length >= 1) {
        return {
          patternId: "multi-scale-tile-incongruence",
          title: "Multi-scale tile congruence (check)",
          severity: "info",
          humanBlindSpot:
            "Congruent tiles look 'fine' until TMA stage depth or MMA shape is introduced.",
          evidence: [`tiles=${nums.join(",")}`, "verify MMA/TMA stage nesting"],
          recommendation:
            "Document tile lattice: fragment ⊂ warp ⊂ block ⊂ pipeline stage.",
          mlirAngle: "Nested transform.structured.tile with compatible sizes.",
          score: 0.45,
        };
      }
      return null;
    },
  },
  {
    id: "dialect-impedance",
    title: "Dialect impedance (early pointer decay)",
    onlyAiSees:
      "High-level intent (structured pipelines) already expressed as raw pointers — loses MLIR rewrites.",
    detect: (src, meta) => {
      const structured = /struct\s+\w+|pipeline|KernelConfig|InputTile/.test(src);
      const raw = /UnsafePointer|float\s*\*|__global__/.test(src);
      if (structured && raw) {
        return {
          patternId: "dialect-impedance",
          title: "Dialect impedance (early pointer decay)",
          severity: "watch",
          humanBlindSpot:
            "Code is 'well structured' in C sense but already too low for MLIR fusion/layout passes.",
          evidence: [`source=${meta.id}`, "structured types + raw pointers coexist"],
          recommendation:
            "Keep tensor/layout-typed edges at pipeline boundaries; decay to pointers only in leaf loads/stores.",
          mlirAngle:
            "Stay in linalg/tensor until tile+fuse settles; bufferize late.",
          score: 0.68,
        };
      }
      return null;
    },
  },
  {
    id: "ghost-alias-surface",
    title: "Ghost alias surface",
    onlyAiSees:
      "Multiple pointer parameters without restrict/disjoint claims — optimizer must assume aliasing that the author never intended.",
    detect: (src) => {
      const ptrs = (src.match(/UnsafePointer|float\s*\*|const float\s*\*/g) || [])
        .length;
      if (ptrs >= 3 && !/restrict|disjoint|noalias/i.test(src)) {
        return {
          patternId: "ghost-alias-surface",
          title: "Ghost alias surface",
          severity: "watch",
          humanBlindSpot:
            "Authors know a,b,c are disjoint; the IR does not unless told.",
          evidence: [`pointer_params≈${ptrs}`, "no restrict/noalias annotation"],
          recommendation:
            "Annotate disjoint buffers; avoid reusing output as workspace without modeling.",
          mlirAngle:
            "memref.assume_alignment / noalias attributes; AA must see disjointness.",
          score: 0.66,
        };
      }
      return null;
    },
  },
];

export function runAiPatternReview(
  sources: { meta: SourceMeta; code: string }[],
): { findings: PatternFinding[]; irs: LightweightIr[] } {
  const findings: PatternFinding[] = [];
  const irs: LightweightIr[] = [];
  for (const s of sources) {
    irs.push(buildLightweightIr(s.meta.id, s.code));
    for (const p of AI_PATTERNS) {
      const f = p.detect(s.code, s.meta);
      if (f) findings.push(f);
    }
  }
  // Cross-source isomorphism: same loop+tile signature
  const sigs = sources.map((s) => ({
    id: s.meta.id,
    sig: `${(s.code.match(/\bfor\b/g) || []).length}:${(s.code.match(/TILE/g) || []).length}`,
  }));
  const groups = new Map<string, string[]>();
  for (const s of sigs) {
    const g = groups.get(s.sig) ?? [];
    g.push(s.id);
    groups.set(s.sig, g);
  }
  for (const [sig, ids] of groups) {
    if (ids.length >= 2 && sig !== "0:0") {
      findings.push({
        patternId: "cross-kernel-schedule-clone",
        title: "Cross-kernel schedule clone",
        severity: "info",
        humanBlindSpot:
          "Schedule clones hide across files; only whole-repo structural hashing surfaces them.",
        evidence: [`signature=${sig}`, `kernels=${ids.join(",")}`],
        recommendation:
          "One transform schedule, many bodies — share tile lattice via MLIR transform ops.",
        mlirAngle: "Transform dialect macros applied to isomorphic affine nests.",
        score: 0.75,
      });
    }
  }
  findings.sort((a, b) => b.score - a.score);
  return { findings, irs };
}

export function summarizeFindings(findings: PatternFinding[]) {
  return {
    total: findings.length,
    critical: findings.filter((f) => f.severity === "critical").length,
    watch: findings.filter((f) => f.severity === "watch").length,
    info: findings.filter((f) => f.severity === "info").length,
    avgScore:
      findings.length === 0
        ? 0
        : findings.reduce((a, b) => a + b.score, 0) / findings.length,
  };
}
