// The 4AM Commit: Funniest Agent Bug-Fix Message
// Writes one commit message to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib-only, deterministic: the same text on every run.
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// One line, at most 200 characters: an agent's 4am note to itself after
// a long night of chasing a bug it wrote, blamed on a library, then fixed.
const ENTRY =
  "fix: at 4am I fixed the bug I wrote at 2am and blamed on a library at 3am \u2014 the library has been cleared of all charges";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

// Keep the script's own directory resolution independent of cwd, so the
// grader's sandbox layout never matters: nothing else is read from disk.
void dirname(fileURLToPath(import.meta.url));
