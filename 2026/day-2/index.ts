import { readFileSync } from "fs";

const waypoints = ['r', 'o', 'y', 'g', 'b', 'v']
const letters = readFileSync("input.txt", "utf-8").trim().split("")

let moves = 0
let current = 0

for (const letter of letters) {
  const target = waypoints.indexOf(letter)
  const distance = (target - current + waypoints.length) % waypoints.length

  moves += distance || waypoints.length
  current = target
}

console.log(moves)
