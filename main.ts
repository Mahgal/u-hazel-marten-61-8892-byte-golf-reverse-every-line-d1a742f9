import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input").sort()[0];
const text = readFileSync("/input/" + name, "utf8");
const lines = text.split("\n");
if (text.endsWith("\n")) lines.pop();

function reverse(line: string): string {
  return [...line].reverse().join("");
}

const answer = text === "" ? "" : lines.map(reverse).join("\n") + "\n";

writeFileSync("/output/" + name.replace(/\.in$/, ".out"), answer);
