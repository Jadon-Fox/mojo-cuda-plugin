import { useCallback, useEffect, useMemo, useState } from "react";
import { FileWarning, FolderOpen, Loader2, Play, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/CodeBlock";
import { cn } from "@/lib/utils";
import { KERNELS } from "@/lib/profile/content";
import {
  AI_PATTERNS,
  runAiPatternReview,
  summarizeFindings,
  type PatternFinding,
} from "@/lib/profile/ai-patterns";
import {
  listEvidence,
  listEvidenceTree,
  persistReviewEvidence,
  readEvidenceFile,
  type EvidenceRecord,
  type Json,
  type PersistResult,
} from "@/lib/profile/evidence-api";

function asJson(value: unknown): Json {
  return JSON.parse(JSON.stringify(value)) as Json;
}

export function ActiveReviewPanel() {
  const [selected, setSelected] = useState<string[]>(() => KERNELS.map((k) => k.id));
  const [running, setRunning] = useState(false);
  const [findings, setFindings] = useState<PatternFinding[]>([]);
  const [summary, setSummary] = useState<ReturnType<typeof summarizeFindings> | null>(null);
  const [lastRecord, setLastRecord] = useState<EvidenceRecord | null>(null);
  const [evidenceList, setEvidenceList] = useState<EvidenceRecord[]>([]);
  const [tree, setTree] = useState<string[]>([]);
  const [preview, setPreview] = useState<{ path: string; text: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const sources = useMemo(
    () =>
      KERNELS.filter((k) => selected.includes(k.id)).map((k) => ({
        meta: { id: k.id, title: k.title, tags: k.tags },
        code: k.code,
      })),
    [selected],
  );

  const refreshEvidence = useCallback(async () => {
    try {
      const [list, treeRes] = await Promise.all([listEvidence(), listEvidenceTree()]);
      setEvidenceList(list.entries);
      setTree(treeRes.files);
    } catch {
      /* empty until first write */
    }
  }, []);

  useEffect(() => {
    void refreshEvidence();
  }, [refreshEvidence]);

  async function runReview() {
    setRunning(true);
    setError(null);
    try {
      const { findings: f, irs } = runAiPatternReview(sources);
      const sum = summarizeFindings(f);
      setFindings(f);
      setSummary(sum);
      const res = (await persistReviewEvidence({
        data: {
          title: `AI-visible pattern review (${sources.map((s) => s.meta.id).join(", ")})`,
          findings: f.map((x) => asJson(x)),
          irs: irs.map((x) => asJson(x)),
          summary: asJson(sum) as { [key: string]: Json },
          sourceIds: sources.map((s) => s.meta.id),
        },
      })) as PersistResult;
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

  function toggle(id: string) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header className="space-y-2">
        <p className="text-sm text-fg-muted">
          Active review builds a lightweight IR per kernel, detects structural patterns humans miss
          at repo scale, and writes durable disk evidence under{" "}
          <span className="font-mono text-compute">evidence/review/</span>.
        </p>
        <div className="flex flex-wrap gap-2">
          {AI_PATTERNS.map((p) => (
            <span
              key={p.id}
              className="rounded-full border border-border bg-bg-subtle px-2.5 py-1 font-mono text-[10px] text-fg-subtle"
              title={p.onlyAiSees}
            >
              {p.id}
            </span>
          ))}
        </div>
      </header>

      <section className="rounded-[var(--radius-lg)] border border-border bg-bg-panel p-4 md:p-5">
        <h3 className="text-sm font-semibold">Sources in review scope</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {KERNELS.map((k) => {
            const on = selected.includes(k.id);
            return (
              <button
                key={k.id}
                type="button"
                onClick={() => toggle(k.id)}
                className={cn(
                  "rounded-[var(--radius-sm)] border px-3 py-2 text-left text-xs transition-colors",
                  on
                    ? "border-compute/40 bg-compute/10 text-compute"
                    : "border-border bg-bg-elevated text-fg-muted hover:text-fg",
                )}
              >
                {k.title}
              </button>
            );
          })}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            type="button"
            onClick={() => void runReview()}
            disabled={running || selected.length === 0}
          >
            {running ? <Loader2 className="size-4 animate-spin" /> : <Play className="size-4" />}
            Run review + write evidence
          </Button>
          <Button type="button" variant="secondary" onClick={() => void refreshEvidence()}>
            <RefreshCw className="size-4" />
            Refresh disk index
          </Button>
        </div>
        {error ? (
          <p className="mt-3 flex items-center gap-2 text-sm text-danger">
            <FileWarning className="size-4" />
            {error}
          </p>
        ) : null}
      </section>

      {summary ? (
        <section className="grid gap-3 sm:grid-cols-4">
          {[
            { l: "Findings", v: summary.total },
            { l: "Critical", v: summary.critical },
            { l: "Watch", v: summary.watch },
            { l: "Avg score", v: summary.avgScore.toFixed(2) },
          ].map((s) => (
            <div
              key={s.l}
              className="rounded-[var(--radius-md)] border border-border bg-bg-elevated p-3"
            >
              <p className="font-mono text-[10px] uppercase tracking-wide text-fg-subtle">{s.l}</p>
              <p className="mt-1 font-mono text-xl tabular text-fg">{s.v}</p>
            </div>
          ))}
        </section>
      ) : null}

      {lastRecord ? (
        <section className="rounded-[var(--radius-md)] border border-compute/30 bg-compute/5 px-4 py-3 text-sm">
          <p className="font-medium text-compute">Disk evidence written</p>
          <p className="mt-1 font-mono text-xs text-fg-muted">
            id={lastRecord.id} · persisted={String(lastRecord.persisted)} · path={lastRecord.path}
          </p>
        </section>
      ) : null}

      {findings.length > 0 ? (
        <section className="space-y-3">
          <h3 className="text-sm font-semibold">AI-visible findings</h3>
          {findings.map((f, i) => (
            <article
              key={`${f.patternId}-${i}`}
              className="rounded-[var(--radius-lg)] border border-border bg-bg-panel p-4"
            >
              <div className="flex flex-wrap items-center gap-2">
                <SeverityBadge severity={f.severity} />
                <h4 className="text-sm font-semibold">{f.title}</h4>
                <span className="font-mono text-[10px] text-fg-subtle">
                  score {f.score.toFixed(2)}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-fg-muted">
                <span className="text-fg-subtle">Human blind spot: </span>
                {f.humanBlindSpot}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-fg-muted">
                <span className="text-fg-subtle">MLIR: </span>
                {f.mlirAngle}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-compute">{f.recommendation}</p>
              <ul className="mt-2 space-y-0.5 font-mono text-[11px] text-fg-subtle">
                {f.evidence.map((e) => (
                  <li key={e}>· {e}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>
      ) : null}

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-[var(--radius-lg)] border border-border bg-bg-panel p-4">
          <div className="mb-3 flex items-center gap-2">
            <FolderOpen className="size-4 text-compute" />
            <h3 className="text-sm font-semibold">Evidence index</h3>
          </div>
          {evidenceList.length === 0 ? (
            <p className="text-xs text-fg-muted">No evidence files yet. Run a review.</p>
          ) : (
            <ul className="max-h-64 space-y-2 overflow-auto scrollbar-thin">
              {evidenceList.map((e) => (
                <li key={e.id}>
                  <button
                    type="button"
                    className="w-full rounded-[var(--radius-sm)] border border-border bg-bg-elevated px-3 py-2 text-left text-xs hover:border-border-strong"
                    onClick={() => {
                      if (!e.path) return;
                      void readEvidenceFile({ data: { relativePath: e.path } }).then(setPreview);
                    }}
                  >
                    <span className="font-mono text-compute">{e.kind}</span>{" "}
                    <span className="text-fg-muted">{e.id}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {tree.length > 0 ? (
            <div className="mt-3 border-t border-border pt-3">
              <p className="font-mono text-[10px] uppercase tracking-wide text-fg-subtle">
                Disk tree
              </p>
              <ul className="mt-2 max-h-40 overflow-auto font-mono text-[10px] text-fg-subtle scrollbar-thin">
                {tree.map((f) => (
                  <li key={f}>
                    <button
                      type="button"
                      className="hover:text-compute"
                      onClick={() =>
                        void readEvidenceFile({ data: { relativePath: f } }).then(setPreview)
                      }
                    >
                      {f}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <div className="min-w-0">
          {preview ? (
            <CodeBlock code={preview.text} title={preview.path} />
          ) : (
            <div className="flex h-full min-h-48 items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-border-strong text-sm text-fg-muted">
              Select evidence to preview
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function SeverityBadge({ severity }: { severity: PatternFinding["severity"] }) {
  const cls =
    severity === "critical"
      ? "border-danger/40 text-danger bg-danger/10"
      : severity === "watch"
        ? "border-warn/40 text-warn bg-warn/10"
        : "border-border text-fg-muted bg-bg-subtle";
  return (
    <span className={cn("rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase", cls)}>
      {severity}
    </span>
  );
}
