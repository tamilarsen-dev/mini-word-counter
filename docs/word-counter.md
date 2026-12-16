# Word Counter — Definition of Done

Tujuan: latihan siklus berpikir (definisi → naif → uji → riset → putuskan).
Bukan produk. Tanpa AI selama pengerjaan.
Batas waktu: maksimal 2 sesi (mulai: 07-12-2926, selesai paling lambat: 12-12-2026)

## 1. Definisi (ditulis sebelum coding)

- Kata = Kumpulan karakter (dengan fokus abjad dan angka saja) untuk mengekspresikan sesuatu.
- Karakter = simbol atau tanda grafis yang dapat dibaca/dirasakan walaupun tidak terlihat (seperti spasi, walaupun tidak terlihat kita bisa merasakan dengan adanya spasi tulisan jadi rapi, coba tanpa spasi ya susah dibaca sih).
- Kalimat = Kumpulan kata kata yang diakhiri tanda baca titik(.), tanda hubung lainnya seperti ! dan ?
- Di luar scope: makna kata, emoji

## 2. Kasus uji (10–15, semua dengan jawaban pasti)

| Input   | Kata  | Karakter | Kalimat |
| ------- | ----- | -------- | ------- |
| ""      | -     | -        | -       |
| "Arsen" | Arsen |          |         |

"" tidak dihitung ga masuk ke kata, karakter, ataupun kalimat
" " tidak dihitung ga masuk ke kata, karakter, ataupun kalimat
" Arsen " hanya "Arsen" yang dihitung
kosong tidak di hitung,
spasi saja tidak di hitung,
spasi berlebih/tab tidak dihitung
newline tidak dihitung juga, intinya ada kata tanpa karakter aneh aneh
(Wajib ada: kosong, spasi saja, spasi berlebih, newline/tab,
tanda baca, angka, apostrof, tanda hubung, emoji)

## 3. Selesai jika:

- [ ] Semua definisi di bagian 1 sudah terisi
- [ ] Semua kasus uji punya jawaban pasti (tidak ada "tergantung")
- [ ] Semua kasus uji lolos saat dijalankan
- [ ] Logika penghitungan terpisah dari input/output
      (fungsi yang menerima String dan mengembalikan hasil)
- [ ] Catatan keputusan & batasan ditulis (3–5 poin)
- [ ] Refleksi ditulis

## 4. Refleksi (diisi di akhir)

- Yang gagal di percobaan pertama: [ ]
- Yang kupelajari: [ ]
- Yang akan kuubah: [ ]
- Momen ingin bertanya ke AI (dan apa yang kulakukan): [ ]
