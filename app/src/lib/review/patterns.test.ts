import { test } from "node:test";
import assert from "node:assert/strict";
import { MAX_CODE_BYTES, reviewSource } from "./patterns.ts";

const ids = (code: string, target: "sm_86" | "sm_75" | "unspecified" = "unspecified") =>
  reviewSource({ code, target }).map((f) => f.ruleId);

test("documented imports produce no import finding", () => {
  const code = [
    "from max.gpu.host import DeviceContext",
    "from max.gpu import block_idx, thread_idx",
  ].join("\n");
  assert.deepEqual(ids(code), []);
});

test("std.gpu.host and gpu.host imports are flagged with line numbers", () => {
  const r = reviewSource({
    target: "unspecified",
    code: "x = 1\nfrom std.gpu.host import DeviceContext\nfrom gpu.host import DeviceContext",
  });
  assert.equal(r.length, 1);
  assert.deepEqual(r[0]!.hits.map((h) => h.line), [2, 3]);
  assert.equal(r[0]!.confidence, "heuristic");
});

test("@parameter is flagged, comptime if is not", () => {
  assert.deepEqual(ids("@parameter\nif x:"), ["legacy-parameter-decorator"]);
  assert.deepEqual(ids("comptime if has_accelerator():\n    pass"), []);
});

test("UnsafePointer without origin is flagged; with origin is not", () => {
  assert.deepEqual(ids("def k(p: UnsafePointer[Float32]):"), ["bare-unsafepointer-kernel-arg"]);
  assert.deepEqual(ids("def k(p: UnsafePointer[Float32, MutAnyOrigin]):"), []);
});

test("Hopper features are flagged only on Ampere/Turing targets", () => {
  const code = "var op = a_tma_op.async_copy(tile)\nwgmma(a, b)";
  assert.deepEqual(ids(code, "sm_86"), ["hopper-feature-on-ampere-turing"]);
  assert.deepEqual(ids(code, "unspecified"), []);
});

test("bf16 is flagged on sm_75 only", () => {
  assert.deepEqual(ids("var a: BFloat16 = 1", "sm_75"), ["sm80-feature-on-turing"]);
  assert.deepEqual(ids("var a: BFloat16 = 1", "sm_86"), []);
});

test("barrier directly under a conditional is flagged at the barrier line", () => {
  const r = reviewSource({
    target: "unspecified",
    code: "if thread_idx.x < 8:\n    barrier()\n",
  });
  assert.equal(r[0]!.ruleId, "barrier-inside-branch");
  assert.equal(r[0]!.hits[0]!.line, 2);
});

test("empty and oversized input are rejected", () => {
  assert.throws(() => reviewSource({ code: "  \n", target: "unspecified" }), RangeError);
  assert.throws(
    () => reviewSource({ code: "a".repeat(MAX_CODE_BYTES + 1), target: "unspecified" }),
    RangeError,
  );
});
