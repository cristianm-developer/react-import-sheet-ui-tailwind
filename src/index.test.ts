import { describe, it, expect } from "vitest";
import * as lib from "./index";

describe("index", () => {
  it("exports a module", () => {
    expect(lib).toBeDefined();
  });
});
