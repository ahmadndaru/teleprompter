# Teleprompter

Aplikasi teleprompter dalam satu file HTML. Teks berjalan dari bawah ke atas seperti credit title, bisa diputar ke arah mana pun dan di-mirror untuk kaca teleprompter. Script disimpan di **folder online** sehingga bisa dibuka dari HP, tablet, atau laptop mana pun.

**Buka aplikasinya:** https://ahmadndaru.github.io/teleprompter/

## Cara pakai

1. Buka aplikasinya, lalu isi **nama folder** dan **PIN** (minimal 4 karakter). Kalau folder belum ada, kamu akan ditawari untuk membuatnya.
2. Tempel script, atau seret file `.docx` / `.txt` ke jendela aplikasi.
3. Tekan **Simpan** atau **Ctrl+S** untuk menyimpan ke folder. Tidak ada simpan otomatis ke folder. Setiap kali menyimpan, muncul notifikasi berhasil atau gagal.
4. Tekan **Mulai**.

Di perangkat lain, buka folder dengan nama dan PIN yang sama, maka script-mu ikut muncul. Huruf besar/kecil dan spasi berlebih pada nama folder diabaikan.

## Penyimpanan & keamanan

- Script disimpan di Cloud Firestore (Firebase).
- Nama folder + PIN diubah menjadi kode rahasia (PBKDF2-SHA256, 120.000 putaran) di perangkatmu. Kode itu yang menjadi alamat folder. **PIN tidak pernah dikirim atau disimpan di server.**
- Aturan database menolak siapa pun yang mencoba melihat daftar folder, jadi folder hanya bisa dibuka oleh orang yang tahu nama folder dan PIN-nya.
- Lupa PIN = folder tidak bisa dibuka. Catat PIN-mu baik-baik.
- Draf yang belum disimpan tetap aman sebagai cadangan di browser perangkat itu (misalnya kalau internet putus). Browser akan memperingatkan kalau kamu menutup halaman sebelum menyimpan.
- Kalau script yang sama diubah dari dua perangkat, kamu akan ditanya sebelum versi di server ditimpa.

## Fitur

- Teks berjalan dengan mulai dan berhenti yang halus, plus hitung mundur.
- Rotasi bebas 0–359° (tombol cepat 90/180/270°), mirror kiri–kanan dan atas–bawah.
- **Ikuti suara**: teks bergeser per kata mengikuti ucapan (Chrome/Edge, butuh mikrofon dan internet), dan bisa berjalan pelan sendiri kalau suara tidak cocok.
- Penanda di dalam script:
  - `# Judul bab` di awal baris → judul bab, bisa dilompati dari daftar bab.
  - `[catatan]` → catatan kecil yang tidak dibaca.
  - `//` (dipisah spasi) → prompter berhenti otomatis.
- Penanda posisi: tekan **B** untuk menandai baris, **1–9** untuk melompat ke sana.
- Sorot baris aktif, baris lain diredupkan (bisa diatur).
- Rapi di HP dan tablet: daftar script dan pengaturan jadi laci, tombol Mulai mengambang, geser jari untuk menggulir prompter, ketuk untuk jeda.
- Tampilan kaca (glassmorphism), mode terang/gelap otomatis, animasi klik.
- Tempat sampah per perangkat (30 hari), ekspor/impor cadangan `.json`.

## Pintasan

| Tombol | Fungsi |
|---|---|
| Ctrl+S | Simpan script ke folder |
| Ctrl+Shift+S | Simpan semua script |
| Spasi / klik / ketuk | Jeda / lanjut |
| ↑ ↓ | Kecepatan |
| ← → | Mundur / maju 1 baris |
| PgUp PgDn | Setengah layar |
| B | Pasang / lepas penanda |
| 1–9 | Lompat ke penanda |
| N / P | Bab berikut / sebelumnya |
| D | Daftar bab & penanda |
| + − | Ukuran huruf |
| R | Putar 90° |
| M / F | Mirror kiri–kanan / atas–bawah |
| V | Ikuti suara on/off |
| Home | Ke awal |
| Q / Esc | Keluar |
