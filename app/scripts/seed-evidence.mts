import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { KERNELS } from "../src/lib/profile/content.ts";
import { runAiPatternReview, summarizeFindings } from "../src/lib/profile/ai-patterns.ts";
import { runAllExperiments } from "../src/lib/profile/experiments.ts";

const root = path.join(process.cwd(), "evidence");
const sources = KERNELS.map((k) => ({
  meta: { id: k.id, title: k.title, tags: k.tags },
  code: k.code,
}));
const { findings, irs } = runAiPatternReview(sources);
const summary = summarizeFindings(findings);
const rid = `review-seed-${Date.now()}`;
const rdir = path.join(root, "review", rid);
await mkdir(rdir, { recursive: true });
await writeFile(
  path.join(rdir, "evidence.json"),
  JSON.stringify(
    {
      id: rid,
      kind: "review",
      findings,
      irs,
      summary,
      sourceIds: sources.map((s) => s.meta.id),
      aiVisibleOnly: true,
    },
    null,
    2,
  ),
);
await writeFile(
  path.join(rdir, "REPORT.md"),
  [
    `# Seeded Active Review`,
    ``,
    `- **id:** \`${rid}\``,
    ``,
    `## Summary`,
    "```json",
    JSON.stringify(summary, null, 2),
    "```",
    ``,
    `## Findings (${findings.length})`,
    ...findings.map(
      (f, i) =>
        `### ${i + 1}. ${f.title}\n- severity: ${f.severity}\n- score: ${f.score}\n- ${f.recommendation}\n`,
    ),
    ``,
  ].join("\n"),
);

const experiments = runAllExperiments(KERNELS.map((k) => ({ id: k.id, code: k.code })));
const eid = `experiment-seed-${Date.now()}`;
const edir = path.join(root, "experiment", eid);
await mkdir(path.join(edir, "impl"), { recursive: true });
const aggregate = {
  total: experiments.length,
  supported: experiments.filter((r) => r.status === "supported").length,
  falsified: experiments.filter((r) => r.status === "falsified").length,
  inconclusive: experiments.filter((r) => r.status === "inconclusive").length,
};
await writeFile(
  path.join(edir, "evidence.json"),
  JSON.stringify({ id: eid, kind: "experiment", results: experiments, aggregate, mlirDriven: true }, null, 2),
);
await writeFile(
  path.join(edir, "REPORT.md"),
  [
    `# Seeded MLIR Hypothesis Experiment`,
    ``,
    `- **id:** \`${eid}\``,
    ``,
    "```json",
    JSON.stringify(aggregate, null, 2),
    "```",
    ``,
    ...experiments.map(
      (r) =>
        `### ${r.hypothesisId} — ${r.status}\n${r.hypothesis.claim}\nnotes: ${r.notes.join("; ")}\n`,
    ),
  ].join("\n"),
);
for (const r of experiments) {
  await writeFile(path.join(edir, "impl", `${r.hypothesisId}.mojo.txt`), r.experimentalSource);
}

const index = [
  {
    id: rid,
    kind: "review",
    createdAt: new Date().toISOString(),
    mdPath: `evidence/review/${rid}/REPORT.md`,
    jsonPath: `evidence/review/${rid}/evidence.json`,
  },
  {
    id: eid,
    kind: "experiment",
    createdAt: new Date().toISOString(),
    mdPath: `evidence/experiment/${eid}/REPORT.md`,
    jsonPath: `evidence/experiment/${eid}/evidence.json`,
  },
]
  .map((row) => JSON.stringify(row))
  .join("\n");
await writeFile(path.join(root, "INDEX.jsonl"), index + "\n");
console.log(JSON.stringify({ rid, eid, findings: findings.length, aggregate }, null, 2));
