// One-Line Language Roast — make.fun entry (program/v1).
// Writes the single locked roast line to <output>/entry.txt.
// Output dir: $OUTPUT_DIR when it is an absolute path, else the
// absolute /output. No cwd reads, no CLI args, no network, no deletion:
// the same 122 bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Fortran still runs the weather, reactor codes, and stellar models — and still thinks column 72 is where the future ends.";

// Gate from RULES.txt: 1-160 UTF-8 characters, one line, not only whitespace.
const chars = [...TEXT].length;
if (chars < 1 || chars > 160 || TEXT.trim().length === 0) {
  throw new Error(`entry fails gate: ${chars} chars`);
}

const envDir = process.env.OUTPUT_DIR ?? "";
const outDir = envDir.startsWith("/") ? envDir : "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
