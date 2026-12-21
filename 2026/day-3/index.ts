import { readFileSync } from "fs";

const TREE = "#";
const grid = readFileSync("input.txt", "utf-8").trim().split("\n");

let count = 0;

for (let r = 0; r < grid.length; r++) {
  for (let c = 0; c < grid[r].length; c++) {
    if (grid[r][c] !== TREE) continue;

    for (let d = 1; d < grid.length && d < grid[r].length; d++) {
      for (let ro = 0; ro < d; ro++) {
        if (
          grid[r + ro]?.[c + d - ro] === TREE &&
          grid[r + d]?.[c + d - 2 * ro] === TREE &&
          grid[r + d - ro]?.[c - ro] === TREE
        ) {
          count++;
        }
      }
    }
  }
}

console.log(count);
