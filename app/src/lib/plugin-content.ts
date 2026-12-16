/**
 * The plugin's Markdown is the only source of skill text. This module imports
 * it; it contains no skill prose of its own. See docs/design/ARCHITECTURE.md.
 */
import plugin from "../../../plugin.json";
import skill from "../../../skills/mojo-cuda/SKILL.md?raw";

const refs = import.meta.glob("../../../skills/mojo-cuda/references/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const agentFiles = import.meta.glob("../../../agents/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export interface Doc {
  name: string;
  text: string;
}

function toDocs(files: Record<string, string>): Doc[] {
  return Object.entries(files)
    .map(([path, text]) => ({ name: path.split("/").pop()!, text }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export const PLUGIN = {
  name: plugin.name,
  version: plugin.version,
  description: plugin.description,
  homepage: plugin.homepage,
} as const;

export const SKILL: Doc = { name: "SKILL.md", text: skill };
export const REFERENCES: Doc[] = toDocs(refs);
export const AGENTS: Doc[] = toDocs(agentFiles);
export const INSTALL_COMMAND =
  "grok plugin install /home/workspace/fractal-deployment/mojo-cuda-plugin --trust";
