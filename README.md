# The Product Photo Prompt Formula

[![make.fun · u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/tqn-99/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/tqn-99/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

Kompetisi: https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b — hadiah $2, 10 dibayar, deadline 15 Des 2026 13:05 WIB.

## Entry

Template prompt isi-sendiri dengan tujuh slot terkunci persis struktur brief — [PRODUCT], [SURFACE], [BACKGROUND], [LIGHTING], [ANGLE], [LENS], [STYLE] — plus pengaturan tetap f/8, ISO 100, negatif eksplisit (no hands/props/watermark), square crop dan copy space; diikuti satu contoh terisi (mug keramik sage, slate basah, softbox 60x90cm, 85mm) dalam urutan slot yang sama. Di bawah 120 kata.

## Cara tes lokal

Butuh Node.js 22 (standard library saja, tanpa dependensi).

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Program menulis teks entry ke `entry.txt` di direktori output (env `MAKEFUN_OUTPUT_DIR`, default `/output`), membuat direktori bila belum ada, lalu exit 0. Validasi internal memeriksa panjang 1–779 karakter, di bawah 120 kata, dan ketujuh slot; exit 1 dengan pesan stderr bila gagal.
