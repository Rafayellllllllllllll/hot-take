// Writes one hot take to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "AI coding agents did not replace mid-level engineers; they replaced the hour we used to spend reading the diff, so the mid-level now rubber-stamps a patch they never really saw.");
