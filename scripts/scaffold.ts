const YEAR = 2027;

const day = Number(process.argv[2]);
if (!Number.isInteger(day) || day < 1) {
  console.error("Usage: bun scaffold <n>");
  process.exit(1);
}

const padded = String(day).padStart(2, "0");
const dayDir = `${import.meta.dir}/../src/days/day${padded}`;

const templates: Record<string, string> = {
  "index.ts": `import { lines } from "../../utils";

export function part1(input: string) {
  return lines(input).length;
}

export function part2(input: string) {
  return undefined;
}
`,
  "index.test.ts": `import { describe, expect, test } from "bun:test";
import { part1, part2 } from ".";

const example = \`
\`.trim();

describe("day ${padded}", () => {
  test("part 1", () => {
    expect(part1(example)).toBe(0);
  });

  test.todo("part 2", () => {
    expect(part2(example)).toBe(0);
  });
});
`,
};

for (const [name, content] of Object.entries(templates)) {
  const path = `${dayDir}/${name}`;
  if (await Bun.file(path).exists()) continue;
  await Bun.write(path, content);
  console.log(`Created ${name}`);
}

const inputPath = `${dayDir}/input.txt`;
if (!(await Bun.file(inputPath).exists())) {
  const session = process.env.AOC_SESSION;
  if (!session) {
    await Bun.write(inputPath, "");
    console.log("Created empty input.txt (set AOC_SESSION in .env to auto-download)");
  } else {
    const res = await fetch(`https://adventofcode.com/${YEAR}/day/${day}/input`, {
      headers: { Cookie: `session=${session}`, "User-Agent": "aoc-27 bun scaffold" },
    });
    if (!res.ok) {
      console.error(`Failed to download input: ${res.status} ${res.statusText}`);
      process.exit(1);
    }
    await Bun.write(inputPath, await res.text());
    console.log("Downloaded input.txt");
  }
}
