import { describe, expect, it } from "vitest";

import { rotate } from "../src/index.js";

describe("rotate", () => {
  it("rotates right for positive offsets", () => {
    expect(rotate([1, 2, 3, 4], 2)).toEqual([3, 4, 1, 2]);
    expect(rotate([1, 2, 3], 4)).toEqual([3, 1, 2]);
  });

  it("rotates left for negative offsets", () => {
    expect(rotate([1, 2, 3, 4], -1)).toEqual([2, 3, 4, 1]);
  });

  it("always returns a new array for neutral and empty rotations", () => {
    const values = [1, 2];
    const result = rotate(values, 0);
    expect(result).toEqual(values);
    expect(result).not.toBe(values);
    expect(rotate([], 3)).toEqual([]);
  });

  it.each([1.5, Number.NaN, Number.POSITIVE_INFINITY])(
    "rejects the invalid offset %s",
    (offset) => {
      expect(() => rotate([], offset)).toThrow("offset must be an integer");
    },
  );
});
