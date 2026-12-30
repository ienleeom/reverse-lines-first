import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const inputFiles = readdirSync(inputDir).filter((name) => name.endsWith(".in"));
if (inputFiles.length !== 1) {
  throw new Error(`expected exactly one .in file in ${inputDir}, found ${inputFiles.length}`);
}

const inputName = inputFiles[0];
const data: Buffer = readFileSync(join(inputDir, inputName));

const LF = 0x0a;
let output: Buffer;
if (data.length === 0) {
  output = Buffer.alloc(0);
} else {
  // Record [start, end) byte ranges for each line, splitting only on LF.
  // A trailing LF terminates the last line and adds no extra empty line;
  // a final line without LF still counts. All other bytes (CR, BOM, NUL,
  // any encoding) stay inside their line untouched.
  const starts: number[] = [];
  const ends: number[] = [];
  let start = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === LF) {
      starts.push(start);
      ends.push(i);
      start = i + 1;
    }
  }
  if (start < data.length) {
    starts.push(start);
    ends.push(data.length);
  }

  // Output is the same size as the input when it ends with LF, otherwise
  // one byte larger for the LF appended after the final line.
  output = Buffer.alloc(data[data.length - 1] === LF ? data.length : data.length + 1);
  let pos = 0;
  for (let i = starts.length - 1; i >= 0; i--) {
    const len = ends[i] - starts[i];
    data.copy(output, pos, starts[i], ends[i]);
    pos += len;
    output[pos++] = LF;
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, inputName.slice(0, -3) + ".out"), output);
