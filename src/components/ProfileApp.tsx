import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  Beaker,
  BookOpen,
  Cpu,
  Layers,
  Map as MapIcon,
  Menu,
  Network,
  Radar,
  ScrollText,
  Sparkles,
  Terminal,
  X,
  Zap,
  ScanSearch,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/CodeBlock";
import { CopyButton } from "@/components/CopyButton";
import { ActiveReviewPanel } from "@/components/ActiveReviewPanel";
import { ExperimentLab } from "@/components/ExperimentLab";
import { SystemDesignPanel } from "@/components/SystemDesignPanel";
import { cn } from "@/lib/utils";
import {
  KERNELS,
  MAPPING,
  MEMORY_LAYERS,
  NAV,
  PLAYBOOK,
  PROFILE,
  SNIPPETS,
  STATS,
  SYSTEM_PROMPT,
  type KernelTemplate,
  type NavId,
  type Snippet,
} from "@/lib/profile/content";

const ICONS: Record<NavId, ReactNode> = {
  overview: <Radar className="size-4" />,
  prompt: <ScrollText className="size-4" />,
  design: <Network className="size-4" />,
  review: <ScanSearch className="size-4" />,
  lab: <Beaker className="size-4" />,
  kernels: <Terminal className="size-4" />,
  mapping: <MapIcon className="size-4" />,
  memory: <Layers className="size-4" />,
  playbook: <BookOpen className="size-4" />,
  snippets: <Sparkles className="size-4" />,
};

function levelTone(level: KernelTemplate["level"]) {
  if (level === "foundation") return "text-fg-muted border-border";
  if (level === "intermediate") return "text-compute border-compute/30";
  return "text-warn border-warn/30";
}

export function ProfileApp() {
  const [section, setSection] = useState<NavId>("overview");
  const [mobileNav, setMobileNav] = useState(false);
  const [kernelId, setKernelId] = useState(KERNELS[0]!.id);
  const [snippetQuery, setSnippetQuery] = useState("");

  const activeKernel = useMemo(
    () => KERNELS.find((k) => k.id === kernelId) ?? KERNELS[0]!,
    [kernelId],
  );

  const filteredSnippets = useMemo(() => {
    const q = snippetQuery.trim().toLowerCase();
    if (!q) return SNIPPETS;
    return SNIPPETS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q),
    );
  }, [snippetQuery]);

  useEffect(() => {
    setMobileNav(false);
  }, [section]);

  return (
    <div className="min-h-dvh bg-bg text-fg">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,color-mix(in_oklab,var(--color-compute)_6%,transparent),transparent_55%)]" />

      <div className="relative mx-auto flex min-h-dvh max-w-[1400px]">
        <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-border bg-sidebar/90 px-3 py-5 backdrop-blur-sm md:flex">
          <Brand />
          <nav className="mt-6 flex flex-1 flex-col gap-0.5 overflow-y-auto scrollbar-thin">
            {NAV.map((item) => (
              <NavButton
                key={item.id}
                active={section === item.id}
                onClick={() => setSection(item.id)}
                icon={ICONS[item.id]}
                label={item.label}
                blurb={item.blurb}
              />
            ))}
          </nav>
          <footer className="mt-4 border-t border-border px-2 pt-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-subtle">
              Grok Build profile
            </p>
            <p className="mt-1 font-mono text-xs tabular text-fg-muted">
              {PROFILE.codename} · v{PROFILE.version}
            </p>
          </footer>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-border bg-bg/90 px-4 py-3 backdrop-blur-md md:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <Button
                type="button"
                variant="secondary"
                size="icon"
                className="md:hidden"
                onClick={() => setMobileNav((v) => !v)}
                aria-label={mobileNav ? "Close menu" : "Open menu"}
              >
                {mobileNav ? <X className="size-4" /> : <Menu className="size-4" />}
              </Button>
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-compute">
                  Specialty coding profile
                </p>
                <h1 className="truncate text-base font-semibold tracking-tight md:text-lg">
                  {NAV.find((n) => n.id === section)?.label}
                </h1>
              </div>
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <span className="rounded-full border border-border bg-bg-subtle px-2.5 py-1 font-mono text-[11px] text-fg-muted">
                Mojo · CUDA · MLIR
              </span>
              <CopyButton text={SYSTEM_PROMPT} label="Copy profile" />
            </div>
          </header>

          {mobileNav ? (
            <div className="border-b border-border bg-bg-elevated px-3 py-3 md:hidden">
              <div className="grid max-h-[50vh] gap-1 overflow-y-auto scrollbar-thin">
                {NAV.map((item) => (
                  <NavButton
                    key={item.id}
                    active={section === item.id}
                    onClick={() => setSection(item.id)}
                    icon={ICONS[item.id]}
                    label={item.label}
                    blurb={item.blurb}
                  />
                ))}
              </div>
            </div>
          ) : null}

          <main className="flex-1 px-4 py-6 md:px-8 md:py-8">
            {section === "overview" ? (
              <Overview
                onOpenPrompt={() => setSection("prompt")}
                onOpenReview={() => setSection("review")}
                onOpenLab={() => setSection("lab")}
              />
            ) : null}
            {section === "prompt" ? <PromptSection /> : null}
            {section === "design" ? <SystemDesignPanel /> : null}
            {section === "review" ? <ActiveReviewPanel /> : null}
            {section === "lab" ? <ExperimentLab /> : null}
            {section === "kernels" ? (
              <KernelsSection
                active={activeKernel}
                kernelId={kernelId}
                onSelect={setKernelId}
              />
            ) : null}
            {section === "mapping" ? <MappingSection /> : null}
            {section === "memory" ? <MemorySection /> : null}
            {section === "playbook" ? <PlaybookSection /> : null}
            {section === "snippets" ? (
              <SnippetsSection
                query={snippetQuery}
                onQuery={setSnippetQuery}
                items={filteredSnippets}
              />
            ) : null}
          </main>
        </div>
      </div>
    </div>
  );
}

function Brand() {
  return (
    <div className="flex items-start gap-3 px-2">
      <div className="mt-0.5 flex size-9 items-center justify-center rounded-[var(--radius-sm)] border border-compute/25 bg-compute/10 text-compute">
        <Cpu className="size-4" />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold tracking-tight">{PROFILE.name}</p>
        <p className="text-xs text-fg-muted">for Grok Build · v{PROFILE.version}</p>
      </div>
    </div>
  );
}

function NavButton({
  active,
  onClick,
  icon,
  label,
  blurb,
}: {
  active: boolean;
  onClick: () => void;
  icon: ReactNode;
  label: string;
  blurb: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-start gap-3 rounded-[var(--radius-sm)] px-2.5 py-2 text-left transition-colors duration-150",
        active
          ? "bg-bg-subtle text-fg ring-1 ring-border-strong"
          : "text-fg-muted hover:bg-bg-elevated hover:text-fg",
      )}
    >
      <span className={cn("mt-0.5 shrink-0", active ? "text-compute" : "text-fg-subtle")}>
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium">{label}</span>
        <span className="block text-xs text-fg-subtle">{blurb}</span>
      </span>
    </button>
  );
}

function Overview({
  onOpenPrompt,
  onOpenReview,
  onOpenLab,
}: {
  onOpenPrompt: () => void;
  onOpenReview: () => void;
  onOpenLab: () => void;
}) {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <section className="rounded-[var(--radius-xl)] border border-border bg-bg-panel p-6 shadow-[var(--shadow-panel)] md:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-compute/30 bg-compute/10 px-2.5 py-1 font-mono text-[11px] text-compute">
            PROFILE
          </span>
          <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-fg-muted">
            v{PROFILE.version}
          </span>
          <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-fg-muted">
            evidence-gated
          </span>
        </div>
        <h2 className="mt-4 max-w-2xl text-balance text-2xl font-semibold tracking-tight md:text-3xl">
          {PROFILE.name}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-fg-muted md:text-base">
          {PROFILE.summary}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Button type="button" onClick={onOpenPrompt}>
            <ScrollText className="size-4" />
            System prompt
          </Button>
          <Button type="button" variant="secondary" onClick={onOpenReview}>
            <ScanSearch className="size-4" />
            Active review
          </Button>
          <Button type="button" variant="compute" onClick={onOpenLab}>
            <Beaker className="size-4" />
            Experiment lab
          </Button>
          <CopyButton text={SYSTEM_PROMPT} label="Copy full profile" />
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="rounded-[var(--radius-lg)] border border-border bg-bg-elevated p-4"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-subtle">
              {s.label}
            </p>
            <p className="mt-2 font-mono text-2xl font-medium tabular text-fg">{s.value}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Panel title="Stack" icon={<Zap className="size-4 text-compute" />}>
          <ul className="flex flex-wrap gap-2">
            {PROFILE.stack.map((s) => (
              <li
                key={s}
                className="rounded-[var(--radius-xs)] border border-border bg-bg-subtle px-2.5 py-1 text-xs text-fg-muted"
              >
                {s}
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Focus areas" icon={<Cpu className="size-4 text-compute" />}>
          <ul className="space-y-2">
            {PROFILE.focus.map((f) => (
              <li key={f} className="flex gap-2 text-sm text-fg-muted">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-compute" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </section>

      <section className="rounded-[var(--radius-lg)] border border-border bg-bg-elevated p-5 md:p-6">
        <h3 className="text-sm font-semibold tracking-tight">v2 method</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {[
            {
              t: "System design",
              d: "Five altitudes from host API through MLIR to silicon; progressive lowering contracts.",
            },
            {
              t: "Active review + disk",
              d: "AI-visible patterns written to evidence/review with REPORT.md + JSON.",
            },
            {
              t: "Hypothesis lab",
              d: "MLIR capability experiments with falsify-if, metrics delta, experimental Mojo.",
            },
          ].map((c) => (
            <div
              key={c.t}
              className="rounded-[var(--radius-md)] border border-border bg-bg-panel p-4"
            >
              <p className="text-sm font-medium">{c.t}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">{c.d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function PromptSection() {
  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <p className="text-sm text-fg-muted">
          v2 profile: MLIR altitude, AI pattern review, hypothesis experiments, disk evidence ids.
        </p>
        <CopyButton text={SYSTEM_PROMPT} label="Copy system prompt" />
      </div>
      <CodeBlock code={SYSTEM_PROMPT} title="system-prompt-v2.md" />
    </div>
  );
}

function KernelsSection({
  active,
  kernelId,
  onSelect,
}: {
  active: KernelTemplate;
  kernelId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="mx-auto grid max-w-5xl gap-4 lg:grid-cols-[240px_1fr]">
      <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
        {KERNELS.map((k) => (
          <button
            key={k.id}
            type="button"
            onClick={() => onSelect(k.id)}
            className={cn(
              "min-w-[10.5rem] rounded-[var(--radius-md)] border px-3 py-3 text-left transition-colors duration-150 lg:min-w-0",
              kernelId === k.id
                ? "border-border-strong bg-bg-subtle"
                : "border-border bg-bg-panel hover:bg-bg-elevated",
            )}
          >
            <p className="text-sm font-medium leading-snug">{k.title}</p>
            <p
              className={cn(
                "mt-1 font-mono text-[10px] uppercase tracking-wide",
                levelTone(k.level),
              )}
            >
              {k.level}
            </p>
          </button>
        ))}
      </div>

      <div className="space-y-4">
        <div className="rounded-[var(--radius-lg)] border border-border bg-bg-panel p-5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase",
                levelTone(active.level),
              )}
            >
              {active.level}
            </span>
            {active.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-border px-2 py-0.5 font-mono text-[10px] text-fg-subtle"
              >
                {t}
              </span>
            ))}
          </div>
          <h2 className="mt-3 text-xl font-semibold tracking-tight">{active.title}</h2>
          <p className="mt-2 text-sm text-fg-muted">{active.summary}</p>
        </div>
        <CodeBlock code={active.code} title={`${active.id}.mojo`} />
      </div>
    </div>
  );
}

function MappingSection() {
  return (
    <div className="mx-auto max-w-5xl space-y-4">
      <p className="text-sm text-fg-muted">
        Quick translation table for engineers moving from CUDA C++ to Mojo GPU kernels.
      </p>
      <div className="overflow-hidden rounded-[var(--radius-lg)] border border-border">
        <div className="hidden grid-cols-[1fr_1fr_1fr] gap-0 border-b border-border bg-bg-subtle md:grid">
          {["CUDA", "Mojo", "Notes"].map((h) => (
            <div
              key={h}
              className="px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-subtle"
            >
              {h}
            </div>
          ))}
        </div>
        <div className="divide-y divide-border bg-bg-panel">
          {MAPPING.map((row) => (
            <div
              key={row.cuda}
              className="grid gap-2 px-4 py-4 md:grid-cols-[1fr_1fr_1fr] md:gap-4"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wide text-fg-subtle md:hidden">
                  CUDA
                </p>
                <p className="font-mono text-xs text-fg md:text-[13px]">{row.cuda}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wide text-fg-subtle md:hidden">
                  Mojo
                </p>
                <p className="font-mono text-xs text-compute md:text-[13px]">{row.mojo}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wide text-fg-subtle md:hidden">
                  Notes
                </p>
                <p className="text-xs text-fg-muted md:text-sm">{row.notes}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MemorySection() {
  return (
    <div className="mx-auto max-w-5xl space-y-4">
      <p className="text-sm text-fg-muted">
        Hierarchy checklist for kernel reviews. Start at global coalescing, then shared reuse, then
        registers.
      </p>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {MEMORY_LAYERS.map((layer, i) => (
          <article
            key={layer.name}
            className="rounded-[var(--radius-lg)] border border-border bg-bg-panel p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold tracking-tight">{layer.name}</h3>
              <span className="font-mono text-[10px] tabular text-fg-subtle">L{i}</span>
            </div>
            <dl className="mt-3 space-y-1 text-xs">
              <div className="flex justify-between gap-3">
                <dt className="text-fg-subtle">Scope</dt>
                <dd className="text-fg-muted">{layer.scope}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-fg-subtle">Latency</dt>
                <dd className="font-mono text-compute">{layer.latency}</dd>
              </div>
            </dl>
            <ul className="mt-4 space-y-2 border-t border-border pt-4">
              {layer.tips.map((tip) => (
                <li key={tip} className="text-xs leading-relaxed text-fg-muted">
                  {tip}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}

function PlaybookSection() {
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      <p className="text-sm text-fg-muted">
        Conventions the profile enforces on every GPU coding task.
      </p>
      <ol className="space-y-3">
        {PLAYBOOK.map((rule, idx) => (
          <li
            key={rule.title}
            className="rounded-[var(--radius-lg)] border border-border bg-bg-panel p-5"
          >
            <div className="flex items-start gap-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border border-border bg-bg-subtle font-mono text-xs tabular text-compute">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-sm font-semibold tracking-tight">{rule.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{rule.body}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function SnippetsSection({
  query,
  onQuery,
  items,
}: {
  query: string;
  onQuery: (v: string) => void;
  items: Snippet[];
}) {
  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-fg-muted">
          Small reusable patterns for hosts, memory, numerics, and review process.
        </p>
        <label className="block w-full sm:max-w-xs">
          <span className="sr-only">Search snippets</span>
          <input
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search snippets…"
            className="h-10 w-full rounded-[var(--radius-sm)] border border-border bg-bg-elevated px-3 text-sm text-fg placeholder:text-fg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          />
        </label>
      </div>

      {items.length === 0 ? (
        <div className="rounded-[var(--radius-lg)] border border-dashed border-border-strong px-6 py-12 text-center text-sm text-fg-muted">
          No snippets match that search.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((s) => (
            <div key={s.id} className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-semibold">{s.title}</h3>
                <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[10px] text-fg-subtle">
                  {s.category}
                </span>
              </div>
              <CodeBlock code={s.code} title={`${s.id}.mojo`} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Panel({
  title,
  icon,
  children,
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="rounded-[var(--radius-lg)] border border-border bg-bg-panel p-5">
      <div className="mb-4 flex items-center gap-2">
        {icon}
        <h3 className="text-sm font-semibold tracking-tight">{title}</h3>
      </div>
      {children}
    </section>
  );
}
