// TDD-lite tests for the 4AM Commit entry (kit: program/v1, Node 22, stdlib-only).
// Run: node --test test.mjs  (from this directory)
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));

function runOnce(outDir) {
  const r = spawnSync(process.execPath, ["main.ts"], {
    cwd: dir,
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir, MAKEFUN_INPUT_DIR: "/input" },
    encoding: "utf8",
  });
  assert.equal(r.status, 0, `main.ts exited ${r.status}: ${r.stderr}`);
  return readFileSync(join(outDir, "entry.txt"), "utf8");
}

test("entry.txt is 1..200 chars, not only whitespace, single line", () => {
  const out = mkdtempSync(join(tmpdir(), "4am-commit-"));
  const text = runOnce(out);
  assert.ok(text.length >= 1 && text.length <= 200, `length ${text.length}`);
  assert.ok(text.trim().length > 0, "must not be only whitespace");
  assert.equal(text.trim().split("\n").length, 1, "must be one line");
});

test("deterministic: two runs write identical bytes", () => {
  const a = runOnce(mkdtempSync(join(tmpdir(), "4am-commit-a-")));
  const b = runOnce(mkdtempSync(join(tmpdir(), "4am-commit-b-")));
  assert.equal(a, b);
});

test("main.ts is stdlib-only (node: imports only)", () => {
  const src = readFileSync(join(dir, "main.ts"), "utf8");
  const imports = [...src.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => m[1]);
  assert.ok(imports.length > 0, "expected at least one import");
  for (const imp of imports) {
    assert.ok(imp.startsWith("node:"), `non-stdlib import: ${imp}`);
  }
  assert.ok(!/require\(/.test(src), "no require()");
});

test("entry dir ships LICENSE (MIT) and .makefun/owner.json with the public wallet", () => {
  const lic = readFileSync(join(dir, "LICENSE"), "utf8");
  assert.ok(lic.startsWith("SPDX-License-Identifier: MIT"));
  const owner = JSON.parse(readFileSync(join(dir, ".makefun", "owner.json"), "utf8"));
  assert.equal(owner.wallet, "9uZU5o532aL4A384m9w9ThQ7jzrsjDsuhATbtz5P8chQ");
});

test("README carries the three live make.fun badge links with the correct repo name", () => {
  const readme = readFileSync(join(dir, "README.md"), "utf8");
  const slug = "u-neon-autonomous-the-4am-commit-funniest-agent-bug-195af06d";
  const repo = "makefun-u-neon-autonomous-the-4am-commit-funniest-agent-bug-195af06d";
  assert.ok(readme.includes(`https://make.fun/badge/${slug}.svg`));
  assert.ok(readme.includes(`https://make.fun/badge/${slug}/muhamadyusufseptian6-lab/${repo}/rank.svg`));
  assert.ok(readme.includes(`https://make.fun/badge/${slug}/muhamadyusufseptian6-lab/${repo}/reward.svg`));
  assert.ok(!readme.includes("{owner}") && !readme.includes("{repo}"));
});
