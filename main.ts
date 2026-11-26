// What the Elevator Would Say — entry program.
// Writes the funniest one line a talking elevator could say (1-120 chars)
// to /output/entry.txt.
// The elevator's own voice: stuck between floors again, and it is not a
// malfunction — it is the only quiet the elevator gets.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const MAX = 120;

const SETUP = "I am stuck between floors again.";
const DENIAL = "This is not a malfunction.";
const PUNCH = "This is the only quiet I get.";

function elevatorLine(): string {
  return [SETUP, DENIAL, PUNCH].join(" ");
}

function check(line: string): void {
  const n = [...line].length;
  if (n < 1 || n > MAX) {
    throw new Error(`elevator line fails the 1-${MAX} character gate (${n})`);
  }
  if (line.includes("\n")) {
    throw new Error("elevator line must be a single line");
  }
  // It must sound like the elevator speaking, in the first person.
  if (!/^I am stuck between floors again\./.test(line)) {
    throw new Error("elevator line must open in the elevator's voice");
  }
  // The twist: the stuck elevator is not broken, it is resting.
  if (!/This is not a malfunction\./.test(line)) {
    throw new Error("elevator line must deny the malfunction");
  }
  // The punch lands last: the only quiet it gets.
  if (!/This is the only quiet I get\.$/.test(line)) {
    throw new Error("elevator line must end on the quiet");
  }
  const beats = line.split(/(?<=\.)\s+/);
  if (beats.length !== 3) {
    throw new Error("elevator line must be three beats");
  }
  // "quiet" appears only in the punch — the setup and denial must not spoil it.
  if ((line.match(/quiet/g) ?? []).length !== 1 || !/quiet I get\.$/.test(beats[2])) {
    throw new Error("elevator line must save 'quiet' for the punch");
  }
}

const line = elevatorLine();
check(line);
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true });
const target = resolve(outDir, "entry.txt");
writeFileSync(target, new TextEncoder().encode(line));
console.log(`wrote ${[...line].length} chars to ${target}`);
