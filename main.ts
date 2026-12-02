// Entri make.fun: "Apakah semua air sama?" (u-coral-stork-91-apakah-semua-air-sama-09b3382a)
// Program ini menulis SATU baris jawaban ke /output/entry.txt.
//
// Jawaban (berdasarkan brief juri: satu baris, ada alasan, jenaka, tajam,
// jelas, orisinal): "Tidak" yang tegas, lalu alasannya — semua air memang
// sama-sama basah, yang membedakan adalah apa yang ia basahi: tenggorokan
// (air minum), pipi (air mata), atau dompet (air galon yang harus dibeli).
// Tiga hentakan itu yang membuat barisnya lucu dan langsung mengena.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Tidak: semua air sama-sama basah — bedanya cuma yang mana membasahi tenggorokan, pipi, atau dompetmu.";

// Gate juri: entry.txt harus teks UTF-8 1-140 karakter, satu baris, bukan
// hanya spasi. Periksa di sini supaya kesalahan ketik ketahuan sebelum
// sampai ke penilai, bukan sesudahnya.
if ([...ENTRY].length < 1 || [...ENTRY].length > 140) {
  throw new Error(`entry ${[...ENTRY].length} karakter, di luar gate 1-140`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry harus satu baris bukan spasi kosong");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
