# Colab Pro+ (`$0.00` GCP Spend) Unquantized `BF16` Offload Runbook

Use this runbook whenever confirmatory/shaping probes or pretraining geometry measurements (`VGM`, `SSRL`, `GLINT` tie-aware `BF16` baselines) target models whose unquantized `torch.bfloat16` footprint exceeds local `dl380-gen10` (`8 GiB` `sm_75`, no `BF16` MMA) and `Ms-2080` (`12 GiB` `sm_86`) — e.g., `Qwen/Qwen3.5-9B` (`~21.9 GiB` on `24 GB L4`) or `Qwen/Qwen3.5-35B-A3B` (`~70.9 GiB` on `80–96 GB A100/H100/G4`).

## Non-Negotiable Fidelity & Hygiene Locks

1. **Zero Quantization (`audit_zero_quantization`):** Never substitute 4-bit `NF4`, `fp8`, or `int8` quantization when measuring pretraining geometry, `LEACE`/`Stiefel` subspaces, or `BF16` tie-aware baselines. Assert `100%` of model parameters load in `torch.bfloat16` (`zero_quantization_verified: true`) and promote Gram/Krein/SVD reduction hooks to `torch.float64`.
2. **Zero System-Temp Paths (`Rule 09`):** Stage `.colab_cli_state.json` (`chmod 600`), `TMPDIR`, input packs, and downloaded receipts strictly under `/home/workspace/reports/<run_slug>/` or `/home/workspace/lakes/<run_slug>/`.
3. **Bypass `300s` MCP Stream Limit & Base64 Safety Blocks:** Never paste large base64 archives inline into `colab-mcp:execute_code`, and do not rely on `<300s` hosted MCP streams for multi-gigabyte Hugging Face `BF16` weight fetches. Transfer archives via `colab upload` and execute via `colab exec --timeout 0 -f`.

## Turnkey Failover, Execution & Zero-CCU-Leak Pattern

```bash
set -euo pipefail
OUT="/home/workspace/reports/<run_slug>"
mkdir -p "$OUT/.local_tmp"
export TMPDIR="$OUT/.local_tmp"
CFG="$OUT/.colab_cli_state.json"
printf '{}' > "$CFG" && chmod 600 "$CFG"
SESS="vgm-bf16-$(date -u +%H%M%S)"

cleanup() {
  /home/jfox/.local/bin/colab --config "$CFG" stop -s "$SESS" >/dev/null 2>&1 || true
  /home/jfox/.local/bin/colab --config "$CFG" stop --all >/dev/null 2>&1 || true
  printf '{}' > "$CFG"
}
trap cleanup EXIT

# 1. Regional 503 capacity failover (use L4 A100 for <=24 GB BF16; A100 H100 G4 for 70+ GB BF16)
PROVISIONED=0
for GPU in L4 A100 H100 G4; do
  if timeout 45s /home/jfox/.local/bin/colab --config "$CFG" new -s "$SESS" --gpu "$GPU"; then
    PROVISIONED=1
    break
  fi
  /home/jfox/.local/bin/colab --config "$CFG" stop --all >/dev/null 2>&1 || true
  sleep 8
done
test "$PROVISIONED" -eq 1

# 2. Upload runner bundle & execute single-pass job without stream timeout
/home/jfox/.local/bin/colab --config "$CFG" upload -s "$SESS" "$OUT/input_pack.tar.gz" /content/input_pack.tar.gz
/home/jfox/.local/bin/colab --config "$CFG" exec -s "$SESS" --timeout 0 -f "$OUT/remote_bf16_runner.py"

# 3. Download sealed tarball + REMOTE_SHA256SUMS.txt and verify locally
/home/jfox/.local/bin/colab --config "$CFG" download -s "$SESS" /content/results_pack.tar.gz "$OUT/results_pack.tar.gz"
/home/jfox/.local/bin/colab --config "$CFG" download -s "$SESS" /content/REMOTE_SHA256SUMS.txt "$OUT/REMOTE_SHA256SUMS.txt"
(cd "$OUT" && sha256sum -c REMOTE_SHA256SUMS.txt)
```

## Mandatory Dual Zero-Session Verification (Before Closing Unit)

After `cleanup` runs, verify **`0` active runtimes** across **both** planes so zero Pool-4 CCUs leak:
1. CLI check: `/home/jfox/.local/bin/colab sessions` must print `No active sessions`.
2. MCP check: `colab-mcp:list_runtimes` must return empty (`{}` / zero runtimes).
