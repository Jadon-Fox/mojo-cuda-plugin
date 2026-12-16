#!/usr/bin/env python3
"""Deterministic regression tests for mojo-cuda-plugin host runtime & path hygiene (H-06 / DISC-006)."""

from __future__ import annotations

import json
from pathlib import Path
import re
import unittest

REPO_ROOT = Path(__file__).resolve().parents[1]


def _iter_repo_files() -> list[Path]:
    files: list[Path] = []
    for path in sorted(REPO_ROOT.rglob("*")):
        rel_parts = path.relative_to(REPO_ROOT).parts
        skipped = {".git", "__pycache__", ".pytest_cache", "node_modules", ".vercel", ".output", ".nitro", ".tanstack"}
        if skipped.intersection(rel_parts):
            continue
        if path.is_file():
            files.append(path)
    return files


class HostRuntimeHygieneTests(unittest.TestCase):
    def test_host_runtime_md_canonical_paths(self) -> None:
        host_runtime = (REPO_ROOT / "skills" / "mojo-cuda" / "references" / "host-runtime.md").read_text(
            encoding="utf-8"
        )
        self.assertRegex(host_runtime, r"\|\s*`?MODULAR_HOME`?\s*\|\s*`/opt/generations/workshop-generation`")
        self.assertIn(
            "| Product kernels | `/home/workspace/fractal-deployment/training_orchestrator/mojo-kernels/` |",
            host_runtime,
        )

    def test_readme_and_marketplace_entry_canonical_paths(self) -> None:
        readme = (REPO_ROOT / "README.md").read_text(encoding="utf-8")
        self.assertIn(
            "grok plugin install /home/workspace/fractal-deployment/mojo-cuda-plugin --trust",
            readme,
        )
        self.assertIn(
            "cd /home/workspace/fractal-deployment/training_orchestrator",
            readme,
        )

        entry = json.loads((REPO_ROOT / "marketplace.entry.json").read_text(encoding="utf-8"))
        self.assertEqual(entry.get("name"), "mojo-cuda")
        self.assertEqual(
            entry.get("source", {}).get("path"),
            "/home/workspace/fractal-deployment/mojo-cuda-plugin",
        )

        plugin_manifest = json.loads((REPO_ROOT / "plugin.json").read_text(encoding="utf-8"))
        self.assertEqual(plugin_manifest.get("name"), "mojo-cuda")

    def test_zero_retired_paths_tmp_or_banned_models_across_repo(self) -> None:
        retired_modular = "/" + "root/" + ".pixi/envs/modular/share/max"
        retired_pixi_prefix = "/" + "root/" + ".pixi"
        bare_orch_re = re.compile(
            re.escape("/" + "home/workspace/" + "training_orchestrator") + r"(?:/|$|\s|`|\"|')"
        )
        jfox_src = "/" + "home/jfox/" + "src"
        home_env_src = "$" + "HOME/" + "src"
        tilde_src = "~" + "/src"
        tmp_re = re.compile(r"(?<![A-Za-z0-9_-])" + re.escape("/" + "tmp") + r"(?:/|\b)")
        banned_gemini_re = re.compile(
            "gemini" + r"[-_ `']*?(?:1\.5|2\.[05]|3\.[0-9])",
            re.IGNORECASE,
        )
        us_east = "us-" + "east1"
        gcp_region_var = "$" + "GCP_REGION"
        banned_morph = "grok-" + "morph-skills"
        banned_dr = "deep-" + "research"

        files = _iter_repo_files()
        self.assertGreaterEqual(len(files), 19)

        for file_path in files:
            content = file_path.read_text(encoding="utf-8")
            rel = str(file_path.relative_to(REPO_ROOT))
            self.assertNotIn(retired_modular, content, f"retired MODULAR_HOME found in {rel}")
            self.assertNotIn(retired_pixi_prefix, content, f"retired pixi path found in {rel}")
            self.assertIsNone(bare_orch_re.search(content), f"bare training_orchestrator path in {rel}")
            self.assertNotIn(jfox_src, content, f"retired operator src path in {rel}")
            self.assertNotIn(home_env_src, content, f"forbidden HOME src path in {rel}")
            self.assertNotIn(tilde_src, content, f"forbidden tilde src path in {rel}")
            self.assertIsNone(tmp_re.search(content), f"forbidden tmp path in {rel}")
            self.assertIsNone(banned_gemini_re.search(content), f"banned pre-Gemini-4 model string in {rel}")
            self.assertNotIn(us_east, content, f"regional drift in {rel}")
            self.assertNotIn(gcp_region_var, content, f"unreplaced region placeholder in {rel}")
            self.assertNotIn(banned_morph, content, f"banned morph reference in {rel}")
            self.assertNotIn(banned_dr, content, f"banned skill redirect in {rel}")


if __name__ == "__main__":
    unittest.main()
