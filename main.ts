// Product-photo prompt formula: one reusable template line plus one filled
// example, so a seller can swap the bracketed slots and keep the same look.
// Fixed settings (f/8, ISO 100, square crop, copy space) stay constant so
// every product in a catalogue matches; only the seven slots change.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula =
  "FORMULA: Studio e-commerce photo of [PRODUCT: material+colour], centred on [SURFACE], seamless [BACKGROUND] backdrop, [LIGHTING: direction+softbox size], camera at [ANGLE], [LENS]mm lens, f/8, ISO 100, [STYLE: mood], sharp label text, soft contact shadow, no hands, no props, no watermark, square crop, copy space above.";
const example =
  "EXAMPLE: Studio e-commerce photo of a matte sage ceramic mug, centred on wet slate, seamless warm-grey backdrop, window light from camera-left through a 60x90cm softbox, camera at 45 degrees, 85mm lens, f/8, ISO 100, calm morning mood, sharp label text, soft contact shadow, no hands, no props, no watermark, square crop, copy space above.";

const text = formula + "\n" + example + "\n";

// Guardrails: keep the entry inside the brief's size limits and make sure
// every fill-in slot survived, otherwise fail loudly instead of shipping.
const slots = ["[PRODUCT", "[SURFACE]", "[BACKGROUND]", "[LIGHTING", "[ANGLE]", "[LENS]", "[STYLE"];
const words = text.trim().split(/\s+/).length;
if (text.length > 779) {
  console.error(`entry too long: ${text.length} chars (max 779)`);
  process.exit(1);
}
if (words >= 120) {
  console.error(`entry too wordy: ${words} words (must be < 120)`);
  process.exit(1);
}
for (const slot of slots) {
  if (!formula.includes(slot)) {
    console.error(`missing slot: ${slot}`);
    process.exit(1);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text);
console.log(`wrote entry.txt (${text.length} chars, ${words} words)`);
