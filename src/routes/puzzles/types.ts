// Puzzle scenario consumed by the play app (https://brainforge-puzzles.fly.dev).
// The scenario shape is generated from its JSON schema by
// `pnpm generate:puzzle-schema-types` — see scripts/generate-puzzle-schema-types.ts.
// Serialized as base64 JSON in the `code` query param — see encode.ts.

import type { BrainforgePuzzleScenario } from "./scenario.generated";

export type PuzzleSpec = BrainforgePuzzleScenario & {
  /** Optional in the schema, but required here: our pages display these. */
  title: string;
  description: string;
};

export type KeyforgePuzzle = {
  publishedAt: string; // YYYY-MM-DD
  difficulty: "Easy" | "Medium" | "Hard" | "Expert";
  author?: string;
  hints?: string[];
  solution?: {
    steps: string[];
    /** Optional. Only for when the steps alone don’t explain the puzzle. */
    commentary?: string;
  };
  spec: PuzzleSpec;
};
