import { defineConfig } from "vitest/config";

// VS Code opens Windows terminals in "c:\", other programs in "C:\". If the project folder and
// Vitest's own path differ in that letter, Vitest loads itself twice and finds no tests.
export default defineConfig({ root: process.argv[1][0] + process.cwd().slice(1) });
