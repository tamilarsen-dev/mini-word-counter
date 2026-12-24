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

- [✔️] Semua definisi di bagian 1 sudah terisi
- [✔️] Semua kasus uji punya jawaban pasti
- [✔️] Semua kasus uji lolos saat dijalankan
- [✔️] Logika penghitungan terpisah dari input/output
- [✔️] Catatan keputusan & batasan ditulis (3–5 poin)
- [✔️] Refleksi ditulis

## 4. catatan keputusan & batasan

1. Ya aku memutuskan menggunakan regex setelah tau itu lebih baik daripada menggunakan replaceAll
2. ya di function askUserFile ya aku memutuskan pakai callback dari pada promise/async-await, karena aku belum mempelajari async di js
3. dan menggunan array of tuple karena ku lihat lebih sederhana sih daripada opsi lain yang ditawarkan oleh ai
4. aku mau tambah beberapa fitur lagi seperti format file, rename file jika file telah ada gitu gitu, tapi malas karena ya callback hell, jadi nanti ketika udah belajar async aku bakal revisi ini jadi lebih baik

## 5. Refleksi (diisi di akhir)

- Yang gagal di percobaan pertama: [di versi pertama aku selalu mendapatkan hasil yang salah untuk mendapatkan input dari terminal, tidak semudah seperti di bahasa dart/c++/python, dan ya karena ini non blocking dari awal jadi aku harus ada mekanisme yang buat menunggu sampai user memberi inputan baru melakukan serangkaian proses, untuk itu aku memakai callback function. kemudian aku gagal di pengurutan, logic sorting yang dilakukan function sortWords udah pas, tapi yang buat masalah itu Object.entries() yang mana setiap membangun object dari situ, maka object tersebut di urutkan lagi oleh node js dengan ketentuannya node js, jadi perubahan yang ku lakukan di timpanya... jadi aku fix dengan pakai buat object yang nerima array of tuple(string|number). kemudian ya di function process word ini menarik, yang 1 terkait efisiensi antara menggunakan replaceall untuk filtering karakter yang tidak didukung vs menggunakan RegEx, nah aku memutuskan pakai regex karena lebih efisien dari segi memori dan operasi. lalu di kasus "constructor constructor" dihitung 1, padahal seharusnya 2 ini karena kesalahan dalam membuat object di awal daripada {} ini sebenarnya bukan kosong, bagus kasih Object.create(null) ini baru beneran kosong, dan ada bug di file ketika dengan nama yang sama di save kan pesan ke user mengindikasikan gagal, rupanya tetap berhasil kesimpan rupanya ini salah ku ada 2 kali pemganggilan fs.writeFileSync, seharusnya cukup 1 kali saja]
- Yang kupelajari: [ perilaku object.entries, object.create(null) vs {}, sort, object.keys dan object.values, callback, path, fs, readline]
- Yang akan kuubah: [mungkin nanti setelah belajar/terbiasa async programming di js ku hapus semua callback itu biar lebih enak maintance ini source code dan readable dan mulai tambahin fitur yg bersesuaian]
- Momen ingin bertanya ke AI (dan apa yang kulakukan): [ya momen penggunaan regex, aku sempat belajar, tapi makan waktu jadi langsung pakai ai, untuk mengatasi object yang tidak kosong, lalu untuk tuple itu ide ai, kemudian untuk sort juga ide ai, callback juga, aku pakai ai untuk hal hal yang tidak pernah ku sentuh, yang tidak aku ketahui behaviour nya jadi pakai ai, bagaimana mengetahui sesuatu jika tidak mengetahuinya, kalau dulu mungin search, uji, aku ai kan saja biar tidak makan waktu]
