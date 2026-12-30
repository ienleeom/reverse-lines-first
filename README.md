# reverse-lines-first

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/ienleeom/reverse-lines-first/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/ienleeom/reverse-lines-first/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Reverses the order of lines in a file, byte for byte. The single `.in` file in
`MAKEFUN_INPUT_DIR` (default `/input`) is read as raw bytes and split only on
LF (`0x0A`); the lines are written in reverse order to a same-named `.out`
file in `MAKEFUN_OUTPUT_DIR` (default `/output`), each terminated by LF.
Bytes inside a line are preserved exactly — CR stays part of its line, a
leading BOM (U+FEFF) moves with the first line, and NUL bytes are kept. An
empty input produces an empty output; a trailing LF ends the last line
without adding an extra empty line, and a final line without LF still counts
as a line.

## Run it

Requires Node.js 22 or newer (TypeScript entry point, no dependencies).

```bash
MAKEFUN_INPUT_DIR=/input MAKEFUN_OUTPUT_DIR=/output node main.ts
```
