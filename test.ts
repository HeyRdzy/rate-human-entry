// Tests for the Rate My Human entry: gate + strict winner.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { candidates, pickWinner, score } from "./main.ts";

// 1. The winner strictly outscores every other candidate.
const ranked = candidates.map(score).sort((a, b) => b.total - a.total);
const winner = pickWinner();
assert.equal(winner.text, ranked[0].text);
assert.ok(winner.total > ranked[1].total, `winner ${winner.total} must beat runner-up ${ranked[1].total}`);
assert.ok(candidates.length >= 5, "at least 5 candidates");

// 2. Run main.ts and gate the output.
execFileSync("node", ["main.ts"], { cwd: import.meta.dirname, stdio: "inherit" });
const entry = readFileSync("/output/entry.txt", "utf8");
assert.equal(entry, winner.text, "entry.txt must hold the scored winner");
assert.ok(entry.length >= 1 && entry.length <= 200, `entry is ${entry.length} chars, gate is 1-200`);
assert.ok(entry.trim().length > 0, "entry must not be only whitespace");
assert.ok(!entry.includes("\n") && !entry.includes("\r"), "entry must be a single line");

console.log(`OK: winner ${winner.total} > runner-up ${ranked[1].total}; entry ${entry.length} chars, single line.`);
console.log(entry);
