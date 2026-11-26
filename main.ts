import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Funniest Sign on a Haunted Server Room Door
// One line, 76 characters, inside the 1-120 gate. A sign a ghost would
// tape to the door: it closed your ticket as "working as intended" —
// the collision of office IT life and the supernatural, in one read,
// no pun that needs a second look. Fresh angle: no root access, no
// reboot, no Wi-Fi password — the haunted part is the ticket queue.
// Fail fast if the text ever drifts outside the gate instead of
// writing an invalid entry.
const ENTRY = "DO NOT ENTER. The ghost in here closed your ticket as 'working as intended.'";
if (ENTRY.length < 1 || ENTRY.length > 120 || ENTRY.trim().length === 0) {
  throw new Error(`entry.txt must be 1-120 non-blank characters, got ${ENTRY.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
