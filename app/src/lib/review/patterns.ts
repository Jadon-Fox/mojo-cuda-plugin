/**
 * Source checks for Mojo GPU code. Pure: no I/O, no clock, no randomness.
 *
 * Every rule is a line-level text match, so every finding is `heuristic`.
 * There is no score and no "supported/falsified" verdict: those require a
 * compile and a run on the target GPU, which this module never does.
 * `docRef` points at the Modular documentation each rule was checked against
 * (Context7 `/modular/modular`, 2026-12-16).
 */

export type Target = "sm_86" | "sm_75" | "unspecified";

export interface Hit {
  line: number;
  text: string;
}

export interface Finding {
  ruleId: string;
  title: string;
  confidence: "heuristic";
  hits: Hit[];
  why: string;
  docRef: string;
}

export interface ReviewInput {
  target: Target;
  code: string;
}

export const MAX_CODE_BYTES = 64 * 1024;

interface Rule {
  ruleId: string;
  title: string;
  why: string;
  docRef: string;
  /** Only evaluated for these targets. Omitted means every target. */
  targets?: readonly Target[];
  pattern: RegExp;
}

const GPU_DOCS = "max/docs/site/gpu/fundamentals.mdx";

export const RULES: readonly Rule[] = [
  {
    ruleId: "import-gpu-host-path",
    title: "DeviceContext imported from a std/gpu path",
    why: "Current Modular docs import DeviceContext from max.gpu.host.",
    docRef: GPU_DOCS,
    pattern: /^\s*from\s+(?:std\.)?gpu\.host\s+import\b/,
  },
  {
    ruleId: "legacy-parameter-decorator",
    title: "@parameter used where comptime is the documented form",
    why: "Current Modular docs write compile-time branches as `comptime if`.",
    docRef: GPU_DOCS,
    pattern: /^\s*@parameter\b/,
  },
  {
    ruleId: "bare-unsafepointer-kernel-arg",
    title: "UnsafePointer kernel argument without an origin",
    why: "The UnsafePointer v2 proposal requires an explicit origin (for example MutAnyOrigin) in GPU kernels.",
    docRef: "Mojo/proposals/unsafe-pointer-v2.md",
    pattern: /:\s*UnsafePointer\[\s*[A-Za-z0-9_.]+\s*\]/,
  },
  {
    ruleId: "hopper-feature-on-ampere-turing",
    title: "Hopper/Blackwell feature on an sm_86 or sm_75 target",
    why: "TMA and WGMMA are documented for Hopper (sm_90) and Blackwell; the selected target lacks them.",
    docRef: "max/docs/design-docs/wgmma-programming.md",
    targets: ["sm_86", "sm_75"],
    pattern: /\b(?:wgmma|tma_async|TMA|async_copy_tma|SharedMemBarrier)\b/,
  },
  {
    ruleId: "sm80-feature-on-turing",
    title: "cp.async / BF16 MMA on an sm_75 target",
    why: "cp.async and BF16 tensor-core MMA arrive with sm_80; Turing (sm_75) lacks them. Verify on the device before relying on this rule.",
    docRef: "unverified against Modular docs; NVIDIA PTX ISA",
    targets: ["sm_75"],
    pattern: /\b(?:cp\.async|cp_async|BFloat16|bfloat16)\b/,
  },
  {
    ruleId: "barrier-inside-branch",
    title: "barrier() on the line after a conditional",
    why: "A barrier that only some threads reach deadlocks or is undefined. Line-level proxy only: it cannot see real control flow.",
    docRef: "unverified against Modular docs; general GPU barrier semantics",
    pattern: /^\s*(?:if|elif|else)\b.*:\s*$/,
  },
];

function lineNumberOfNextCode(lines: string[], from: number): number {
  for (let i = from + 1; i < lines.length; i++) {
    if (lines[i]!.trim() !== "") return i;
  }
  return -1;
}

/** Reject inputs the checker is not defined for. Throws RangeError. */
export function assertReviewable(input: ReviewInput): void {
  if (input.code.trim() === "") throw new RangeError("code is empty");
  if (new TextEncoder().encode(input.code).length > MAX_CODE_BYTES) {
    throw new RangeError(`code exceeds ${MAX_CODE_BYTES} bytes`);
  }
}

export function reviewSource(input: ReviewInput): Finding[] {
  assertReviewable(input);
  const lines = input.code.split("\n");
  const findings: Finding[] = [];

  for (const rule of RULES) {
    if (rule.targets && !rule.targets.includes(input.target)) continue;
    const hits: Hit[] = [];

    if (rule.ruleId === "barrier-inside-branch") {
      lines.forEach((text, i) => {
        if (!rule.pattern.test(text)) return;
        const next = lineNumberOfNextCode(lines, i);
        if (next >= 0 && /\bbarrier\s*\(/.test(lines[next]!)) {
          hits.push({ line: next + 1, text: lines[next]!.trim() });
        }
      });
    } else {
      lines.forEach((text, i) => {
        if (rule.pattern.test(text)) hits.push({ line: i + 1, text: text.trim() });
      });
    }

    if (hits.length > 0) {
      findings.push({
        ruleId: rule.ruleId,
        title: rule.title,
        confidence: "heuristic",
        hits,
        why: rule.why,
        docRef: rule.docRef,
      });
    }
  }
  return findings;
}
