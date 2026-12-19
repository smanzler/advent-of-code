import { readFileSync } from "fs";

const numbers = readFileSync("input.txt", "utf-8").trim().split("\n").map(Number)

const counts = new Map<number, number>()
for (const n of numbers) {
  counts.set(n, (counts.get(n) ?? 0) + 1)
}

const sorted = [...counts].sort((a, b) => b[1] - a[1])

const val = sorted.slice(0, 3).reduce((acc, [n]) => acc * n, 1)

console.log(val)
