import { readFileSync } from "node:fs";

const day = (process.argv[2] ?? "").padStart(2, "0");
const input = readFileSync(`./src/day${day}/input.txt`, "utf8").trimEnd();
const { part1, part2 } = await import(`./day${day}/day${day}.ts`);

for (const [name, fn] of [["Part 1", part1], ["Part 2", part2]] as const) {
  const start = performance.now();
  const result = await fn?.(input);
  console.log(`${name}: ${result} (${(performance.now() - start).toFixed(1)}ms)`);
}