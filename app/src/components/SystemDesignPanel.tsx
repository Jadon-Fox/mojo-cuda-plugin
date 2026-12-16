import {
  DESIGN_LAYERS,
  DESIGN_PRINCIPLES,
  MLIR_PIPELINE,
} from "@/lib/profile/system-design";
import { AI_PATTERNS } from "@/lib/profile/ai-patterns";

export function SystemDesignPanel() {
  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <p className="text-sm text-fg-muted">
        Multi-altitude system design for Mojo/CUDA stacks that compile through MLIR. Optimizations
        declare which altitude they target; AI review and experiments operate on structural signals
        at schedule and dialect layers.
      </p>

      <section>
        <h3 className="text-sm font-semibold tracking-tight">Altitude stack</h3>
        <div className="mt-3 space-y-3">
          {DESIGN_LAYERS.map((layer) => (
            <article
              key={layer.id}
              className="rounded-[var(--radius-lg)] border border-border bg-bg-panel p-4 md:p-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="text-base font-semibold">{layer.name}</h4>
                <span className="font-mono text-[10px] uppercase tracking-wide text-compute">
                  {layer.altitude}
                </span>
              </div>
              <div className="mt-3 grid gap-3 md:grid-cols-3">
                <List title="Owns" items={layer.owns} />
                <List title="Contracts" items={layer.contracts} />
                <List title="Failure modes" items={layer.failureModes} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-sm font-semibold tracking-tight">MLIR progressive lowering</h3>
        <ol className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {MLIR_PIPELINE.map((s, i) => (
            <li
              key={s.stage}
              className="rounded-[var(--radius-md)] border border-border bg-bg-elevated p-3"
            >
              <p className="font-mono text-[10px] text-fg-subtle">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="mt-1 text-sm font-medium">{s.stage}</p>
              <p className="mt-1 text-xs text-fg-muted">{s.goal}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h3 className="text-sm font-semibold tracking-tight">Design principles</h3>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {DESIGN_PRINCIPLES.map((p) => (
            <article
              key={p.id}
              className="rounded-[var(--radius-lg)] border border-border bg-bg-panel p-4"
            >
              <h4 className="text-sm font-semibold">{p.title}</h4>
              <p className="mt-2 text-xs leading-relaxed text-fg-muted">{p.body}</p>
              <p className="mt-2 font-mono text-[11px] text-compute">{p.mlirHook}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-sm font-semibold tracking-tight">
          Patterns only AI-scale analysis reliably sees
        </h3>
        <p className="mt-1 text-xs text-fg-muted">
          These are multi-hop / cross-kernel / effects-model properties — not single-line lints.
        </p>
        <div className="mt-3 space-y-2">
          {AI_PATTERNS.map((p) => (
            <div
              key={p.id}
              className="rounded-[var(--radius-md)] border border-border bg-bg-elevated px-4 py-3"
            >
              <p className="font-mono text-[10px] text-compute">{p.id}</p>
              <p className="mt-0.5 text-sm font-medium">{p.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-fg-muted">{p.onlyAiSees}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-wide text-fg-subtle">{title}</p>
      <ul className="mt-1.5 space-y-1">
        {items.map((item) => (
          <li key={item} className="text-xs leading-relaxed text-fg-muted">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
