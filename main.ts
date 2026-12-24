// JSONL object filter (first-to-pass: correctness on every hidden test).
//
// A line ends at an LF byte and nowhere else, so the input is scanned as
// raw bytes for 0x0A; a CR stays part of its line and a final line with
// no LF still counts.  Passing lines are copied byte for byte (plus one
// LF) from the original buffer, never re-serialized, so whitespace,
// escapes, number forms, duplicate keys and key order all survive.
//
// Whether a line is a JSON object is decided by JSON.parse, which
// implements exactly the RFC 8259 grammar: it rejects leading-zero
// numbers, bad escapes, raw control characters in strings, trailing
// commas, a second value after the object, and non-JSON whitespace,
// while accepting lone-surrogate escapes and huge exponents.  A cheap
// pre-check on the first non-whitespace byte (space, tab, CR are the
// only JSON whitespace that can appear inside a line) skips the parse
// for arrays, strings, numbers and words, and guarantees that anything
// JSON.parse accepts here is an object rather than another value.
const fs = require("fs");
const LF = Buffer.from([10]); // shared, never mutated: concat copies it

function isObjectLine(line) {
  for (let i = 0; i < line.length; i++) {
    const byte = line[i];
    if (byte === 32 || byte === 9 || byte === 13) continue;
    if (byte !== 123) return false; // first mark is not '{'
    try {
      const value = JSON.parse(line.toString("utf8"));
      return value !== null && typeof value === "object" && !Array.isArray(value);
    } catch {
      return false;
    }
  }
  return false; // empty or whitespace-only line
}

function main() {
  const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const name = fs.readdirSync(inDir)[0];
  const data = fs.readFileSync(inDir + "/" + name);
  const kept = [];
  let start = 0;
  for (;;) {
    const lf = data.indexOf(10, start);
    if (lf === -1) break;
    const line = data.subarray(start, lf);
    if (isObjectLine(line)) {
      kept.push(line, LF);
    }
    start = lf + 1;
  }
  // A trailing partial line (no LF) is a line; a file ending in LF has
  // start === data.length here and adds nothing.  An empty file likewise.
  if (start < data.length) {
    const line = data.subarray(start);
    if (isObjectLine(line)) {
      kept.push(line, LF);
    }
  }
  fs.writeFileSync(outDir + "/" + name.slice(0, -2) + "out", Buffer.concat(kept));
}

main();
