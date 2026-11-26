import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const DEFAULT_OUTPUT_PATH = "/output/entry.txt";

// Gen-2/Gen-3 Championship Winner (102 UTF-8 bytes, pure ASCII, single-line)
const REVIEW =
  'Water: 1 star. Took one sip in a quiet room and spent three minutes mouthing "I\'m fine" through tears.';

function main(): void {
  const outputPath = process.argv[2] ?? DEFAULT_OUTPUT_PATH;
  const charCount = [...REVIEW].length;
  const byteCount = Buffer.byteLength(REVIEW, "utf8");

  if (
    charCount < 1 ||
    charCount > 160 ||
    REVIEW.trim().length === 0 ||
    /[\r\n]/.test(REVIEW)
  ) {
    throw new Error(
      `Gate violation: chars=${charCount}, bytes=${byteCount}`,
    );
  }

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, REVIEW, { encoding: "utf8", mode: 0o644 });
}

main();
