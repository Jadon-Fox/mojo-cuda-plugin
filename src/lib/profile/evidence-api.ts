import { createServerFn } from "@tanstack/react-start";

export type EvidenceKind = "review" | "experiment";

/** Strict JSON-ish values for TanStack server-fn serialization. */
export type Json =
  | string
  | number
  | boolean
  | null
  | Json[]
  | { [key: string]: Json };

export type EvidenceRecord = {
  id: string;
  kind: EvidenceKind;
  createdAt: string;
  title: string;
  path: string;
  persisted: boolean;
  summary: { [key: string]: Json };
};

export type ReviewPersistInput = {
  title: string;
  findings: Json[];
  irs: Json[];
  summary: { [key: string]: Json };
  sourceIds: string[];
};

export type ExperimentPersistInput = {
  title: string;
  results: Json[];
  aggregate: { [key: string]: Json };
};

export type PersistResult = {
  record: EvidenceRecord;
  paths: {
    dir: string;
    jsonPath: string;
    mdPath: string;
    persisted: boolean;
  };
};

function joinPath(...parts: string[]) {
  return parts
    .join("/")
    .replace(/\\/g, "/")
    .replace(/\/+/g, "/");
}

function evidenceRoot() {
  // process.cwd is only read inside handlers (server)
  return joinPath(process.cwd(), "evidence");
}

function safeId(prefix: string) {
  const ts = new Date().toISOString().replace(/[:.]/g, "-");
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${ts}-${rand}`;
}

async function nodeFs() {
  return import("node:fs/promises");
}

async function ensureDir(dir: string) {
  const { mkdir } = await nodeFs();
  await mkdir(dir, { recursive: true });
}

async function writeEvidenceFiles(
  kind: EvidenceKind,
  id: string,
  payload: Json,
  markdown: string,
): Promise<{ dir: string; jsonPath: string; mdPath: string; persisted: boolean }> {
  const root = evidenceRoot();
  const dir = joinPath(root, kind, id);
  try {
    const { writeFile } = await nodeFs();
    await ensureDir(dir);
    const jsonAbs = joinPath(dir, "evidence.json");
    const mdAbs = joinPath(dir, "REPORT.md");
    await writeFile(jsonAbs, JSON.stringify(payload, null, 2), "utf8");
    await writeFile(mdAbs, markdown, "utf8");
    const indexPath = joinPath(root, "INDEX.jsonl");
    await ensureDir(root);
    const jsonPath = joinPath("evidence", kind, id, "evidence.json");
    const mdPath = joinPath("evidence", kind, id, "REPORT.md");
    const line =
      JSON.stringify({
        id,
        kind,
        createdAt: new Date().toISOString(),
        jsonPath,
        mdPath,
      }) + "\n";
    await writeFile(indexPath, line, { encoding: "utf8", flag: "a" });
    return {
      dir: joinPath("evidence", kind, id),
      jsonPath,
      mdPath,
      persisted: true,
    };
  } catch {
    return {
      dir: `(ephemeral)/${kind}/${id}`,
      jsonPath: "",
      mdPath: "",
      persisted: false,
    };
  }
}

export const persistReviewEvidence = createServerFn({ method: "POST" })
  .validator((data: ReviewPersistInput) => data)
  .handler(async ({ data }): Promise<PersistResult> => {
    const id = safeId("review");
    const createdAt = new Date().toISOString();
    const payload: Json = {
      id,
      kind: "review",
      createdAt,
      title: data.title,
      summary: data.summary,
      sourceIds: data.sourceIds,
      findings: data.findings,
      irs: data.irs,
      aiVisibleOnly: true,
    };
    const md = [
      `# Active Review Evidence`,
      ``,
      `- **id:** \`${id}\``,
      `- **created:** ${createdAt}`,
      `- **title:** ${data.title}`,
      `- **sources:** ${data.sourceIds.join(", ")}`,
      ``,
      `## Summary`,
      "```json",
      JSON.stringify(data.summary, null, 2),
      "```",
      ``,
      `## Findings (AI-visible patterns)`,
      ...data.findings.map((f, i) => {
        const row = (typeof f === "object" && f && !Array.isArray(f) ? f : {}) as {
          [key: string]: Json;
        };
        return [
          `### ${i + 1}. ${String(row.title ?? row.patternId ?? "finding")}`,
          `- severity: **${String(row.severity ?? "")}**`,
          `- score: ${String(row.score ?? "")}`,
          `- blind spot: ${String(row.humanBlindSpot ?? "")}`,
          `- MLIR: ${String(row.mlirAngle ?? "")}`,
          `- recommendation: ${String(row.recommendation ?? "")}`,
          "",
        ].join("\n");
      }),
      ``,
      `## Disk contract`,
      `This report is durable evidence for hypothesis-gated optimization. Do not merge structural kernel changes without linking a review id.`,
      ``,
    ].join("\n");

    const written = await writeEvidenceFiles("review", id, payload, md);
    return {
      record: {
        id,
        kind: "review",
        createdAt,
        title: data.title,
        path: written.mdPath || written.dir,
        persisted: written.persisted,
        summary: data.summary,
      },
      paths: written,
    };
  });

export const persistExperimentEvidence = createServerFn({ method: "POST" })
  .validator((data: ExperimentPersistInput) => data)
  .handler(async ({ data }): Promise<PersistResult> => {
    const id = safeId("experiment");
    const createdAt = new Date().toISOString();
    const payload: Json = {
      id,
      kind: "experiment",
      createdAt,
      title: data.title,
      aggregate: data.aggregate,
      results: data.results,
      mlirDriven: true,
    };
    const md = [
      `# MLIR Hypothesis Experiment Evidence`,
      ``,
      `- **id:** \`${id}\``,
      `- **created:** ${createdAt}`,
      `- **title:** ${data.title}`,
      ``,
      `## Aggregate`,
      "```json",
      JSON.stringify(data.aggregate, null, 2),
      "```",
      ``,
      `## Results`,
      ...data.results.map((r, i) => {
        const row = (typeof r === "object" && r && !Array.isArray(r) ? r : {}) as {
          [key: string]: Json;
        };
        const h =
          typeof row.hypothesis === "object" && row.hypothesis && !Array.isArray(row.hypothesis)
            ? (row.hypothesis as { [key: string]: Json })
            : {};
        return [
          `### ${i + 1}. ${String(h.title ?? row.hypothesisId ?? "experiment")}`,
          `- status: **${String(row.status ?? "")}**`,
          `- claim: ${String(h.claim ?? "")}`,
          `- MLIR capability: ${String(h.mlirCapability ?? "")}`,
          `- falsify if: ${String(h.falsifyIf ?? "")}`,
          `- notes: ${JSON.stringify(row.notes ?? [])}`,
          "",
        ].join("\n");
      }),
      ``,
      `## Experimental sources`,
      `Full experimental implementations are embedded in evidence.json under each result's experimentalSource field.`,
      ``,
    ].join("\n");

    const written = await writeEvidenceFiles("experiment", id, payload, md);
    if (written.persisted) {
      const dir = joinPath(evidenceRoot(), "experiment", id, "impl");
      try {
        const { writeFile } = await nodeFs();
        await ensureDir(dir);
        for (const r of data.results) {
          const row = (typeof r === "object" && r && !Array.isArray(r) ? r : {}) as {
            [key: string]: Json;
          };
          const hid = String(row.hypothesisId ?? "H");
          const src = String(row.experimentalSource ?? "");
          await writeFile(joinPath(dir, `${hid}.mojo.txt`), src, "utf8");
        }
      } catch {
        /* ignore partial */
      }
    }

    return {
      record: {
        id,
        kind: "experiment",
        createdAt,
        title: data.title,
        path: written.mdPath || written.dir,
        persisted: written.persisted,
        summary: data.aggregate,
      },
      paths: written,
    };
  });

export const listEvidence = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ entries: EvidenceRecord[]; root: string }> => {
    try {
      const { readFile } = await nodeFs();
      const root = evidenceRoot();
      await ensureDir(root);
      const indexPath = joinPath(root, "INDEX.jsonl");
      let text = "";
      try {
        text = await readFile(indexPath, "utf8");
      } catch {
        return { entries: [], root: "evidence" };
      }
      const entries: EvidenceRecord[] = [];
      for (const line of text.split("\n")) {
        if (!line.trim()) continue;
        try {
          const row = JSON.parse(line) as {
            id: string;
            kind: EvidenceKind;
            createdAt: string;
            mdPath: string;
            jsonPath: string;
          };
          entries.push({
            id: row.id,
            kind: row.kind,
            createdAt: row.createdAt,
            title: row.id,
            path: row.mdPath || row.jsonPath,
            persisted: true,
            summary: {},
          });
        } catch {
          /* skip */
        }
      }
      entries.reverse();
      return { entries, root: "evidence" };
    } catch {
      return { entries: [], root: "evidence" };
    }
  },
);

export const readEvidenceFile = createServerFn({ method: "POST" })
  .validator((data: { relativePath: string }) => data)
  .handler(async ({ data }): Promise<{ path: string; text: string }> => {
    const rel = data.relativePath.replace(/^\/+/, "");
    if (rel.includes("..") || !rel.startsWith("evidence/")) {
      throw new Error("Invalid evidence path");
    }
    const { readFile } = await nodeFs();
    const abs = joinPath(process.cwd(), rel);
    const text = await readFile(abs, "utf8");
    return { path: rel, text };
  });

export const listEvidenceTree = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ files: string[] }> => {
    const { readdir } = await nodeFs();
    async function walk(dir: string, rel: string, depth: number): Promise<string[]> {
      if (depth > 4) return [];
      let names: string[] = [];
      try {
        names = await readdir(dir);
      } catch {
        return [];
      }
      const out: string[] = [];
      for (const name of names.sort()) {
        const abs = joinPath(dir, name);
        const r = joinPath(rel, name);
        out.push(r);
        const nested = await walk(abs, r, depth + 1);
        if (nested.length) out.push(...nested);
      }
      return out;
    }
    try {
      const root = evidenceRoot();
      await ensureDir(root);
      const files = await walk(root, "evidence", 0);
      return { files: files.filter((f) => f.includes(".")).slice(0, 200) };
    } catch {
      return { files: [] };
    }
  },
);
