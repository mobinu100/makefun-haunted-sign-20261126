import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Funniest Sign on a Haunted Server Room Door
// One line, 76 characters, inside the 1-120 gate. A sign a ghost would
// tape to the door: it closed your ticket as "working as intended" —
// the collision of office IT life and the supernatural, in one read,
// no pun that needs a second look. Fresh angle: no root access, no
// reboot, no Wi-Fi password — the haunted part is the ticket queue.
// The gate is the whole game: a sign must fit on one printed sheet.
// Read it aloud: a tired sysadmin at 3am should get it on the first pass.
const ENTRY = "DO NOT ENTER. The ghost in here closed your ticket as 'working as intended.'";
const MIN_CHARS = 1;
const MAX_CHARS = 120;
if (ENTRY.length < MIN_CHARS || ENTRY.length > MAX_CHARS || ENTRY.trim().length === 0) {
  throw new Error(`entry.txt must be ${MIN_CHARS}-${MAX_CHARS} non-blank characters, got ${ENTRY.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
