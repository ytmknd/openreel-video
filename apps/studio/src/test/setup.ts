// Register jest-dom matchers on the expect of the vitest instance running this
// file. "@testing-library/jest-dom/vitest" resolves its own copy of vitest, and
// pnpm can install more than one (one per peer set), which breaks snapshots.
// Import it for its type augmentation only.
import type {} from "@testing-library/jest-dom/vitest";
import * as jestDomMatchers from "@testing-library/jest-dom/matchers";
import { expect } from "vitest";

expect.extend(jestDomMatchers);

const { loadDictionary } = await import("@openreel/i18n/translate");
await Promise.all((["zh-CN", "ja", "vi", "tr", "fr", "cs"] as const).map(loadDictionary));
