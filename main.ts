// Swap every adjacent pair of characters on each line of the input file.
// Reads the first file in the input directory and writes a same-named
// .out file into the output directory, keeping any trailing newline.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function swapAdjacent(line: string): string {
  const chars = [...line];
  for (let i = 0; i + 1 < chars.length; i += 2) {
    [chars[i], chars[i + 1]] = [chars[i + 1], chars[i]];
  }
  return chars.join("");
}

function transform(text: string): string {
  if (text === "") return "";
  const hadTrailingNewline = text.endsWith("\n");
  const lines = text.split("\n");
  if (hadTrailingNewline) lines.pop();
  const swapped = lines.map(swapAdjacent).join("\n");
  return hadTrailingNewline ? swapped + "\n" : swapped;
}

const inputName = readdirSync(inputDir)[0];
const original = readFileSync(join(inputDir, inputName), "utf8");
mkdirSync(outputDir, { recursive: true });
const outputName = inputName.replace(/\.[^.]*$/, ".out");
writeFileSync(join(outputDir, outputName), transform(original));
