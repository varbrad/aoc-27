const day = Number(process.argv[2]);
if (!Number.isInteger(day) || day < 1) {
  console.error("Usage: bun start <n> [inputFile]");
  process.exit(1);
}

const dayDir = `${import.meta.dir}/../src/days/day${String(day).padStart(2, "0")}`;
if (!(await Bun.file(`${dayDir}/index.ts`).exists())) {
  console.error(`Day ${day} not found — run \`bun scaffold ${day}\``);
  process.exit(1);
}

const inputFile = Bun.file(`${dayDir}/${process.argv[3] ?? "input.txt"}`);
if (!(await inputFile.exists())) {
  console.error(`Missing input: ${inputFile.name}`);
  process.exit(1);
}

const input = (await inputFile.text()).trimEnd();
const solution = await import(`${dayDir}/index.ts`);

const formatTime = (ns: number) => {
  if (ns < 1e3) return `${ns.toFixed(0)}ns`;
  if (ns < 1e6) return `${(ns / 1e3).toFixed(2)}µs`;
  if (ns < 1e9) return `${(ns / 1e6).toFixed(2)}ms`;
  return `${(ns / 1e9).toFixed(2)}s`;
};

console.log(`Day ${day}`);
for (const part of [1, 2]) {
  const fn = solution[`part${part}`];
  if (typeof fn !== "function") continue;

  const start = Bun.nanoseconds();
  const result = await fn(input);
  const elapsed = Bun.nanoseconds() - start;

  console.log(`  Part ${part}: ${result ?? "—"}  (${formatTime(elapsed)})`);
}
