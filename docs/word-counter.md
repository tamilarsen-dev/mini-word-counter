# Word Counter — Definition of Done

Tujuan: latihan siklus berpikir (definisi → naif → uji → riset → putuskan).
Bukan produk. Tanpa AI selama pengerjaan.
Batas waktu: maksimal 2 sesi (mulai: 12-12-2926, selesai paling lambat: 19-12-2026)

## 1. Definisi

- Kata = deretan huruf dan/atau angka. Huruf besar dan kecil dianggap sama.
- Pemisah kata = spasi, tab, dan baris baru, berapa pun jumlahnya.
- Tanda baca di awal atau akhir kata dibuang: "halo!" = "halo".
- Apostrof dan tanda hubung di tengah kata dipertahankan: "jum'at", "buku-buku" = 1 kata.
- Di luar scope v1: jumlah karakter, jumlah kalimat, makna kata, emoji (diabaikan).

## 2. Kasus uji

| #   | Input                       | Total | Hasil          |
| --- | --------------------------- | ----- | -------------- |
| 1   | `""`                        | 0     | -              |
| 2   | `"   "`                     | 0     | -              |
| 3   | `"Arsen"`                   | 1     | arsen: 1       |
| 4   | `" Arsen "`                 | 1     | arsen: 1       |
| 5   | `"a  b"`                    | 2     | a: 1, b: 1     |
| 6   | `"a\tb"`                    | 2     | a: 1, b: 1     |
| 7   | `"a\n\nb"`                  | 2     | a: 1, b: 1     |
| 8   | `"Halo, halo. halo!"`       | 3     | halo: 3        |
| 9   | `"10 2 10"`                 | 3     | 10: 2, 2: 1    |
| 10  | `"jum'at"`                  | 1     | jum'at: 1      |
| 11  | `"buku-buku"`               | 1     | buku-buku: 1   |
| 12  | `"a - b"`                   | 2     | a: 1, b: 1     |
| 13  | `"halo 😀"`                 | 1     | halo: 1        |
| 14  | `"constructor constructor"` | 2     | constructor: 2 |

## 3. Selesai jika

- [x] Semua definisi di bagian 1 sudah terisi
- [x] Semua kasus uji punya jawaban pasti
- [ ] Semua kasus uji lolos saat dijalankan
- [x] Logika penghitungan terpisah dari input/output
- [ ] Catatan keputusan & batasan ditulis (3–5 poin)
- [ ] Refleksi ditulis

## 4. Refleksi (diisi di akhir)

- Yang gagal di percobaan pertama: [di versi pertama aku selalu mendapatkan hasil yang salah]
- Yang kupelajari: [ ]
- Yang akan kuubah: [ ]
- Momen ingin bertanya ke AI (dan apa yang kulakukan): [ ]
