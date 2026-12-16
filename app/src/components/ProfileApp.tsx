import { useCallback, useEffect, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { Button } from "@/components/ui/button";
import { SignedIn, SignedOut, UserButton } from "@/lib/auth/gates";
import { signIn, GROK_PROVIDERS } from "@/lib/auth/client";
import { AGENTS, INSTALL_COMMAND, PLUGIN, REFERENCES, SKILL, type Doc } from "@/lib/plugin-content";
import type { Finding, Target } from "@/lib/review/patterns";
import type { SavedReview } from "@/lib/review/store";
import { listReviews, saveReview } from "@/server/reviews";

type Tab = "overview" | "skill" | "references" | "agents" | "review";
const TABS: { id: Tab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "skill", label: "Skill" },
  { id: "references", label: "References" },
  { id: "agents", label: "Agents" },
  { id: "review", label: "Review" },
];

export function ProfileApp() {
  const [tab, setTab] = useState<Tab>("overview");
  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">
            {PLUGIN.name} <span className="font-mono text-sm text-fg-muted">v{PLUGIN.version}</span>
          </h1>
          <p className="text-sm text-fg-muted">
            Viewer for the plugin&apos;s own files. The Markdown in the plugin is the source of truth.
          </p>
        </div>
        <UserButton />
      </header>
      <nav className="mb-6 flex flex-wrap gap-1" aria-label="Sections">
        {TABS.map((t) => (
          <Button
            key={t.id}
            variant={tab === t.id ? "default" : "ghost"}
            size="sm"
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </Button>
        ))}
      </nav>
      {tab === "overview" ? <Overview /> : null}
      {tab === "skill" ? <DocView docs={[SKILL]} /> : null}
      {tab === "references" ? <DocView docs={REFERENCES} /> : null}
      {tab === "agents" ? <DocView docs={AGENTS} /> : null}
      {tab === "review" ? <ReviewTab /> : null}
    </div>
  );
}

function Overview() {
  return (
    <section className="space-y-4">
      <p className="text-sm">{PLUGIN.description}</p>
      <div>
        <p className="mb-1 text-xs uppercase text-fg-subtle">Install</p>
        <pre className="overflow-x-auto rounded-md border border-border bg-code-bg p-3 font-mono text-xs">
          {INSTALL_COMMAND}
        </pre>
        <CopyButton text={INSTALL_COMMAND} label="Copy install command" />
      </div>
      <p className="text-xs text-fg-muted">
        Nothing here measures a kernel. Review findings are text matches; real evidence comes from a
        run on the target GPU.
      </p>
    </section>
  );
}

function DocView({ docs }: { docs: Doc[] }) {
  const [name, setName] = useState(docs[0]?.name ?? "");
  const doc = docs.find((d) => d.name === name) ?? docs[0];
  if (!doc) return <p className="text-sm text-fg-muted">No files.</p>;
  return (
    <section className="space-y-3">
      {docs.length > 1 ? (
        <select
          aria-label="File"
          className="rounded-md border border-border bg-bg-subtle p-2 text-sm"
          value={doc.name}
          onChange={(e) => setName(e.target.value)}
        >
          {docs.map((d) => (
            <option key={d.name} value={d.name}>
              {d.name}
            </option>
          ))}
        </select>
      ) : null}
      <CopyButton text={doc.text} label={`Copy ${doc.name}`} />
      <pre className="max-h-[70vh] overflow-auto whitespace-pre-wrap rounded-md border border-border bg-code-bg p-4 font-mono text-xs leading-relaxed">
        {doc.text}
      </pre>
    </section>
  );
}

function ReviewTab() {
  return (
    <>
      <SignedOut>
        <section className="space-y-3">
          <p className="text-sm">Sign in to run and save reviews.</p>
          <div className="flex gap-2">
            {GROK_PROVIDERS.map((p) => (
              <Button key={p.providerId} size="sm" onClick={() => void signIn(p.providerId)}>
                Sign in with {p.label}
              </Button>
            ))}
          </div>
        </section>
      </SignedOut>
      <SignedIn>
        <ReviewForm />
      </SignedIn>
    </>
  );
}

function ReviewForm() {
  const [target, setTarget] = useState<Target>("unspecified");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<SavedReview[]>([]);
  const [shown, setShown] = useState<Finding[] | null>(null);

  const refresh = useCallback(async () => {
    try {
      setHistory(await listReviews());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load history");
    }
  }, []);
  useEffect(() => {
    void refresh();
  }, [refresh]);

  async function run() {
    setBusy(true);
    setError(null);
    try {
      const saved = await saveReview({ data: { target, code } });
      setShown(saved.findings);
      await refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Review failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="space-y-4">
      <p className="text-xs text-fg-muted">
        Line-level text checks, all labelled heuristic. No score. A clean result means no rule
        matched, not that the kernel is correct.
      </p>
      <label className="block text-sm">
        Target
        <select
          className="ml-2 rounded-md border border-border bg-bg-subtle p-1"
          value={target}
          onChange={(e) => setTarget(e.target.value as Target)}
        >
          <option value="unspecified">unspecified</option>
          <option value="sm_86">sm_86 (RTX 3060)</option>
          <option value="sm_75">sm_75 (RTX 2080)</option>
        </select>
      </label>
      <textarea
        aria-label="Mojo source"
        className="h-56 w-full rounded-md border border-border bg-code-bg p-3 font-mono text-xs"
        placeholder="Paste Mojo kernel source"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />
      <Button onClick={() => void run()} disabled={busy || code.trim() === ""}>
        {busy ? "Reviewing…" : "Review and save"}
      </Button>
      {error ? (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      ) : null}
      {shown ? <Findings findings={shown} /> : null}
      <h2 className="pt-4 text-sm font-semibold">History</h2>
      {history.length === 0 ? (
        <p className="text-sm text-fg-muted">No saved reviews.</p>
      ) : (
        <ul className="space-y-1 text-sm">
          {history.map((r) => (
            <li key={r.id}>
              <button
                type="button"
                className="underline-offset-4 hover:underline"
                onClick={() => setShown(r.findings)}
              >
                {r.createdAt} · {r.target} · {r.findings.length} finding(s)
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Findings({ findings }: { findings: Finding[] }) {
  if (findings.length === 0) return <p className="text-sm">No rule matched.</p>;
  return (
    <ul className="space-y-3">
      {findings.map((f) => (
        <li key={f.ruleId} className="rounded-md border border-border p-3 text-sm">
          <p className="font-medium">
            {f.title} <span className="font-mono text-xs text-warn">{f.confidence}</span>
          </p>
          <p className="text-fg-muted">{f.why}</p>
          <p className="font-mono text-xs text-fg-subtle">doc: {f.docRef}</p>
          <ul className="mt-2 font-mono text-xs">
            {f.hits.map((h) => (
              <li key={`${h.line}:${h.text}`}>
                {h.line}: {h.text}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
