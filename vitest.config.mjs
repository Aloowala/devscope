import { realpathSync } from "node:fs";
import { defineConfig } from "vitest/config";

// VS Code opens Windows terminals in "c:\", and Vitest then loads itself twice and finds no tests.
export default defineConfig({ root: realpathSync.native(".") });
