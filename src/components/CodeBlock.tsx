import { CopyButton } from "@/components/CopyButton";
import { cn } from "@/lib/utils";

export function CodeBlock({
  code,
  title,
  className,
}: {
  code: string;
  title?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[var(--radius-md)] border border-code-border bg-code-bg shadow-[var(--shadow-panel)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-code-border px-3 py-2">
        <span className="truncate font-mono text-xs text-fg-subtle">
          {title ?? "mojo"}
        </span>
        <CopyButton text={code} />
      </div>
      <pre className="scrollbar-thin max-h-[min(28rem,55vh)] overflow-auto p-4 text-[12.5px] leading-relaxed text-fg-muted">
        <code className="font-mono whitespace-pre">{code}</code>
      </pre>
    </div>
  );
}
