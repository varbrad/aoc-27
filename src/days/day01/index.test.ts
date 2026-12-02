import { describe, expect, test } from "bun:test";
import { part1, part2 } from ".";

const example = `
57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`.trim();

describe("day 01", () => {
  test("part 1", () => {
    expect(part1(example)).toBe(186_276);
  });

  test("part 2", () => {
    expect(part2(example)).toBe(193050);
  });
});
