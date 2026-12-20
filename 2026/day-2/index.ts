import { readFileSync } from "fs";

const waypoints = ['r', 'o', 'y', 'g', 'b', 'v']
const letters = readFileSync("input.txt", "utf-8").trim().split("")

const order = ["r", "v", "b", "g", "y", "o"];
const sortedLetters = [...letters].sort((a, b) => order.indexOf(a) - order.indexOf(b));

let moves = 0
let current = 0

for (const letter of sortedLetters) {
  const target = waypoints.indexOf(letter)
  const distance = (target - current + waypoints.length) % waypoints.length

  moves += distance || waypoints.length
  current = target
}

console.log(moves)
