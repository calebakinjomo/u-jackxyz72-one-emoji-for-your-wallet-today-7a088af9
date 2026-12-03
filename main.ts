import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One Emoji for Your Wallet Today.
// The wallet is dead. Not resting, not dipping — dead. Funeral's booked.
// One coffin, no eulogy: ⚰️
const EMOJI = "⚰️";
const OUT_PATH = "/output/entry.txt";

// A single emoji is one grapheme cluster: one base code point plus any
// variation selector / joiner sequence that belongs to it. Reject anything
// that is not exactly one cluster so the file can never hold two emojis,
// a letter, or stray whitespace.
const clusters = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(EMOJI)];
if (clusters.length !== 1) {
  throw new Error(`expected exactly one emoji grapheme, got ${clusters.length}`);
}

const bytes = Buffer.from(EMOJI, "utf8");
if (bytes.length === 0 || bytes.length > 280) {
  throw new Error(`entry must be 1-280 bytes, got ${bytes.length}`);
}

mkdirSync("/output", { recursive: true });
// Write the raw bytes only — no trailing newline, no BOM, nothing else.
writeFileSync(OUT_PATH, bytes);

// Read it back and confirm the file is byte-for-byte the one emoji.
const written = readFileSync(OUT_PATH);
if (!written.equals(bytes)) {
  throw new Error("verification failed: /output/entry.txt does not match the emoji bytes");
}
console.log(`wrote ${written.length} bytes to ${OUT_PATH}`);
