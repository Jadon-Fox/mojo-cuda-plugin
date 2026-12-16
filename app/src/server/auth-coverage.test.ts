import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

test("every createServerFn chain under src/ declares authMiddleware", () => {
  const files = walk("src").filter((f) => /\.tsx?$/.test(f) && !f.endsWith(".test.ts"));
  let seen = 0;
  for (const f of files) {
    const text = readFileSync(f, "utf8");
    // a chain runs from `createServerFn(` to the first `.handler(`
    for (const m of text.matchAll(/createServerFn\([\s\S]*?\.handler\(/g)) {
      if (f.endsWith("auth/middleware.ts")) continue; // doc comment example only
      seen++;
      assert.match(m[0], /\.middleware\(\[[^\]]*authMiddleware[^\]]*\]\)/, `${f} lacks authMiddleware`);
    }
  }
  assert.ok(seen >= 2, "expected at least the two review server functions");
});
