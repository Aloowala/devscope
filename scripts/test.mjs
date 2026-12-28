// Runs Vitest from the real path of the project. VS Code opens Windows terminals in "c:\" with a
// small c, and Vitest then loads itself twice and finds no tests.
import { realpathSync } from "node:fs";
import { pathToFileURL } from "node:url";

process.chdir(realpathSync.native("."));
process.argv.splice(2, 0, "run");
await import(pathToFileURL(realpathSync.native("node_modules/vitest/vitest.mjs")));
