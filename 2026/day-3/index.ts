import { readFileSync } from "fs";

const TREE = "#";
const grid = readFileSync("input.txt", "utf-8").trim().split("\n");

let count = 0;

for (let r = 0; r < grid.length; r++) {
  for (let c = 0; c < grid[r].length; c++) {
    if (grid[r][c] !== TREE) continue;

    for (let d = 1; r + d < grid.length && c + d < grid[r].length; d++) {
      if (
        grid[r][c + d] === TREE &&
        grid[r + d][c] === TREE &&
        grid[r + d][c + d] === TREE
      ) {
        count++;
      }
    }
  }
}

console.log(count);
