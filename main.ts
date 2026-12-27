// Byte Golf: reverse every line in Node 22.
//
// Read the single input file, reverse the characters of
// each line in place order, and write the result with
// one line feed after every line. Empty input stays
// empty. Reversal is by code point, so surrogate pairs
// survive intact instead of being torn in half.

import {
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";

const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function reverseLine(line: string): string {
  return [...line].reverse().join("");
}

function transform(source: string): string {
  if (source === "") {
    return "";
  }
  const lines = source.split("\n");
  if (source.endsWith("\n")) {
    lines.pop();
  }
  return lines.map(reverseLine).join("\n") + "\n";
}

if (process.argv.includes("--selftest")) {
  const cases: Array<[string, string]> = [
    ["", ""],
    ["abc\n", "cba\n"],
    ["abc", "cba\n"],
    ["ab\ncd\n", "ba\ndc\n"],
    ["\n", "\n"],
    ["a\n\nb\n", "a\n\nb\n"],
    ["hello world\n", "dlrow olleh\n"],
  ];
  for (const [given, want] of cases) {
    const got = transform(given);
    if (got !== want) {
      throw new Error(
        "selftest: " +
          JSON.stringify(given) +
          " -> " +
          JSON.stringify(got) +
          ", want " +
          JSON.stringify(want),
      );
    }
  }
  console.log("selftest ok (" + cases.length + " cases)");
} else {
  const name = readdirSync(inDir).sort()[0];
  const text = readFileSync(inDir + "/" + name, "utf8");
  const stem = name.replace(/\.in$/, ".out");
  writeFileSync(outDir + "/" + stem, transform(text));
}
