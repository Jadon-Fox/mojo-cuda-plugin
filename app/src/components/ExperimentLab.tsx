import { useMemo, useState } from "react";
import { Beaker, Loader2, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/CodeBlock";
import { cn } from "@/lib/utils";
import { KERNELS } from "@/lib/profile/content";
import {
  HYPOTHESES,
  runAllExperiments,
  type ExperimentResult,
} from "@/lib/profile/experiments";
import {
  persistExperimentEvidence,
  type Json,
  type PersistResult,
} from "@/lib/profile/evidence-api";

function asJson(value: unknown): Json {
  return JSON.parse(JSON.stringify(value)) as Json;
}

export function ExperimentLab() {
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<ExperimentResult[]>([]);
  const [activeId, setActiveId] = useState<string>(HYPOTHESES[0]!.id);
  const [evidenceId, setEvidenceId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const active = useMemo(
    () => results.find((r) => r.hypothesisId === activeId) ?? results[0],
    [results, activeId],
  );

  async function run() {
    setRunning(true);
    setError(null);
    try {
      const kernels = KERNELS.map((k) => ({ id: k.id, code: k.code }));
      const out = runAllExperiments(kernels);
      setResults(out);
      setActiveId(out[0]?.hypothesisId ?? HYPOTHESES[0]!.id);

      const aggregate: { [key: string]: Json } = {
        total: out.length,
        supported: out.filter((r) => r.status === "supported").length,
        falsified: out.filter((r) => r.status === "falsified").length,
        inconclusive: out.filter((r) => r.status === "inconclusive").length,
        hypotheses: out.map((r) => r.hypothesisId),
      };

      const res = (await persistExperimentEvidence({
        data: {
          title: "MLIR capability hypothesis suite",
          results: out.map((r) => asJson(r)),
          aggregate,
        },
      })) as PersistResult;
      setEvidenceId(res.record.id);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Experiment run failed");
    } finally {
      setRunning(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header className="space-y-2">
        <p className="text-sm text-fg-muted">
          Falsifiable hypotheses about MLIR capabilities. Each run produces an experimental Mojo
          implementation, before/after IR metrics, and disk evidence under{" "}
          <span className="font-mono text-compute">evidence/experiment/</span>.
        </p>
      </header>

      <section className="rounded-[var(--radius-lg)] border border-border bg-bg-panel p-4 md:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Beaker className="size-4 text-compute" />
            <h3 className="text-sm font-semibold">Hypothesis suite ({HYPOTHESES.length})</h3>
          </div>
          <Button type="button" onClick={() => void run()} disabled={running}>
            {running ? <Loader2 className="size-4 animate-spin" /> : <Play className="size-4" />}
            Run experiments + write evidence
          </Button>
        </div>
        <ul className="mt-4 space-y-2">
          {HYPOTHESES.map((h) => (
            <li
              key={h.id}
              className="rounded-[var(--radius-md)] border border-border bg-bg-elevated px-3 py-3"
            >
              <p className="font-mono text-[10px] text-compute">{h.id}</p>
              <p className="mt-0.5 text-sm font-medium">{h.title}</p>
              <p className="mt-1 text-xs text-fg-muted">{h.claim}</p>
              <p className="mt-1 text-xs text-fg-subtle">
                <span className="text-fg-muted">MLIR: </span>
                {h.mlirCapability}
              </p>
              <p className="mt-0.5 text-xs text-fg-subtle">
                <span className="text-fg-muted">Falsify if: </span>
                {h.falsifyIf}
              </p>
            </li>
          ))}
        </ul>
        {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
        {evidenceId ? (
          <p className="mt-3 rounded-[var(--radius-sm)] border border-compute/30 bg-compute/5 px-3 py-2 font-mono text-xs text-compute">
            evidence id: {evidenceId}
          </p>
        ) : null}
      </section>

      {results.length > 0 ? (
        <>
          <div className="flex flex-wrap gap-2">
            {results.map((r) => (
              <button
                key={r.hypothesisId}
                type="button"
                onClick={() => setActiveId(r.hypothesisId)}
                className={cn(
                  "rounded-[var(--radius-sm)] border px-3 py-2 text-left text-xs transition-colors",
                  activeId === r.hypothesisId
                    ? "border-border-strong bg-bg-subtle text-fg"
                    : "border-border bg-bg-panel text-fg-muted hover:text-fg",
                )}
              >
                <span className="font-mono">{r.hypothesisId}</span>
                <StatusPill status={r.status} />
              </button>
            ))}
          </div>

          {active ? (
            <div className="space-y-4">
              <section className="rounded-[var(--radius-lg)] border border-border bg-bg-panel p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusPill status={active.status} />
                  <h3 className="text-base font-semibold">{active.hypothesis.title}</h3>
                </div>
                <p className="mt-2 text-sm text-fg-muted">{active.hypothesis.claim}</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <MetricCard title="Before" metrics={active.before} />
                  <MetricCard title="After" metrics={active.after} />
                  <MetricCard title="Delta" metrics={active.delta} delta />
                </div>
                <ul className="mt-4 space-y-1 text-xs text-fg-muted">
                  {active.notes.map((n) => (
                    <li key={n}>· {n}</li>
                  ))}
                </ul>
                {active.findingsHint.length > 0 ? (
                  <p className="mt-3 font-mono text-[11px] text-fg-subtle">
                    related patterns: {active.findingsHint.join(", ")}
                  </p>
                ) : null}
              </section>
              <CodeBlock
                code={active.experimentalSource}
                title={`${active.hypothesisId}.mojo (experimental)`}
              />
            </div>
          ) : null}
        </>
      ) : null}
    </div>
  );
}

function StatusPill({ status }: { status: ExperimentResult["status"] }) {
  const cls =
    status === "supported"
      ? "border-compute/40 text-compute bg-compute/10"
      : status === "falsified"
        ? "border-danger/40 text-danger bg-danger/10"
        : "border-border text-fg-muted bg-bg-subtle";
  return (
    <span
      className={cn(
        "ml-2 inline-flex rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase",
        cls,
      )}
    >
      {status}
    </span>
  );
}

function MetricCard({
  title,
  metrics,
  delta,
}: {
  title: string;
  metrics: Record<string, number>;
  delta?: boolean;
}) {
  const keys = ["nodes", "stores", "loads", "barriers", "casts", "loops", "compute"];
  return (
    <div className="rounded-[var(--radius-md)] border border-border bg-bg-elevated p-3">
      <p className="font-mono text-[10px] uppercase tracking-wide text-fg-subtle">{title}</p>
      <dl className="mt-2 space-y-1 font-mono text-[11px]">
        {keys.map((k) => {
          const v = metrics[k] ?? 0;
          return (
            <div key={k} className="flex justify-between gap-2">
              <dt className="text-fg-subtle">{k}</dt>
              <dd
                className={cn(
                  "tabular",
                  delta
                    ? v < 0
                      ? "text-compute"
                      : v > 0
                        ? "text-warn"
                        : "text-fg-muted"
                    : "text-fg",
                )}
              >
                {delta && v > 0 ? `+${v}` : v}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
