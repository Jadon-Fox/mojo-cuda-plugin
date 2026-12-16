import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import type { Sql } from "../db";
import { listReviews, saveReview } from "./store.ts";

// Real Postgres semantics (PGLite), real migration file; only the tagged-template
// adapter is local to the test.
async function makeSql(): Promise<Sql> {
  const pg = new PGlite();
  await pg.exec(readFileSync("migrations/0002_reviews.sql", "utf8"));
  const sql = (async (s: TemplateStringsArray, ...v: unknown[]) => {
    const text = s.reduce((a, part, i) => a + part + (i < v.length ? `$${i + 1}` : ""), "");
    return (await pg.query(text, v)).rows;
  }) as unknown as Sql;
  (sql as { query: unknown }).query = async (t: string, p?: unknown[]) =>
    (await pg.query(t, p)).rows;
  return sql;
}

const code = "from std.gpu.host import DeviceContext\n";

test("a saved review round-trips with its findings", async () => {
  const sql = await makeSql();
  const saved = await saveReview(sql, "u1", { target: "sm_86", code });
  assert.equal(saved.findings[0]!.ruleId, "import-gpu-host-path");
  const list = await listReviews(sql, "u1");
  assert.equal(list.length, 1);
  assert.equal(list[0]!.id, saved.id);
  assert.equal(list[0]!.findings[0]!.hits[0]!.line, 1);
});

test("one user never sees another user's reviews", async () => {
  const sql = await makeSql();
  await saveReview(sql, "u1", { target: "sm_86", code });
  await saveReview(sql, "u2", { target: "sm_75", code: "x = 1" });
  assert.equal((await listReviews(sql, "u1")).length, 1);
  assert.equal((await listReviews(sql, "u2"))[0]!.target, "sm_75");
  assert.deepEqual(await listReviews(sql, "nobody"), []);
});

test("saving rejects empty code without writing a row", async () => {
  const sql = await makeSql();
  await assert.rejects(saveReview(sql, "u1", { target: "sm_86", code: "" }), RangeError);
  assert.deepEqual(await listReviews(sql, "u1"), []);
});
