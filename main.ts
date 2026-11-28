// Household Ledger — a household budget site, handed in as a program/v1 entry.
// The site itself is plain static files under app/: an index.html shell, ES modules
// and one stylesheet, no build step and nothing loaded from the network. This program
// copies app/ and screenshots/ from beside this file into /output (or
// MAKEFUN_OUTPUT_DIR outside the grader) and writes /output/dossier.json with the
// kit's vendored library, which is the summary the judge reads: the screenshots, the
// first load's files and bytes, and the site's source. vendor/makefun-frontend.ts is
// the kit's copy, unchanged — the scorer rebuilds the dossier with its own copy and
// the two must match byte for byte.
//
// Run it locally the same way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's own caps, as the kit's starter states them: the text cap shapes the
// dossier's bytes; the others refuse an entry the scorer would refuse — more than
// 4 screenshots or one over 256 KiB, more than 993 files and directories in app/
// or 16 MiB of app files. app/ counts beside /output's own 1,000-entry cap, its
// screenshots/ and dossier.json, so this entry stays far inside all of them.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
