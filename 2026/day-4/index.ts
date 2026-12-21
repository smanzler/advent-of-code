import { readFileSync } from "fs";

const barcodes = readFileSync("input.txt", "utf-8").trim().split("\n");
const UNKNOWN = "?"

let count = 0

function fits(p: number, barcode: string): boolean {
  const slots: string[] = new Array(p);
  for (let i = 0; i < barcode.length; i++) {
    const color = barcode[i];
    if (color === UNKNOWN) continue;

    const slot = i % p;
    if (slots[slot] !== undefined && slots[slot] !== color) return false;
    slots[slot] = color;
  }
  return true;
}

function shortestCode(barcode: string): number {
  for (let p = 1; p < barcode.length; p++) {
    if (fits(p, barcode)) return p;
  }
  return barcode.length
}

for (const barcode of barcodes) {
  const shortest = shortestCode(barcode)

  count += shortest
}

console.log(count);
