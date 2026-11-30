import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { compile } from "json-schema-to-typescript";

const SCHEMA_URL = "https://brainforge-puzzles.fly.dev/scenario.schema.json";
const OUTPUT = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../src/routes/puzzles/scenario.generated.d.ts",
);

const response = await fetch(SCHEMA_URL);
if (!response.ok) {
  throw new Error(
    `Could not fetch ${SCHEMA_URL}: ${response.status} ${response.statusText}`,
  );
}

const schema = (await response.json()) as Parameters<typeof compile>[0];
const types = await compile(schema, "BrainforgePuzzleScenario", {
  bannerComment: [
    "/**",
    ` * Generated from ${SCHEMA_URL}`,
    " * by `pnpm generate:puzzle-schema-types`. Do not edit by hand.",
    " */",
  ].join("\n"),
  // Keep arrays as arrays; the schema's min/maxItems are validation concerns.
  ignoreMinAndMaxItems: true,
});

await mkdir(dirname(OUTPUT), { recursive: true });
await writeFile(OUTPUT, types);
console.log(`Wrote ${OUTPUT}`);
