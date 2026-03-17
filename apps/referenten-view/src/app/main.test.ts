import { describe, it, expect } from "vitest";

describe("test setup", () => {
  it("failing test", async () => {
    expect(true).toBe(false);
  });

  it("succeeding test", () => {
    expect(true).toBe(true)
  })
});
