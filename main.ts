// Late Line, Big Laugh — writes one funny excuse for being late to work.
// The line is a single straight-faced excuse with a surprise twist at the
// end: a normal GPS detour that escalates through a parade, a market, and
// finally one goose with right of way. Worded tight ("sent me", "one
// goose") so the punch lands in a single read.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late \u2014 my GPS sent me through a parade, a farmers' market, and one goose with right of way.";

const outDir = process.argv[2] ?? "/output";

mkdirSync(outDir, { recursive: true });
// Never remove the output directory itself: the grader mounts it as a
// volume, so deleting it throws EBUSY. Clear only its children.
for (const child of readdirSync(outDir)) {
  rmSync(join(outDir, child), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
