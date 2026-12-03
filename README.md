# Teleprompter

Aplikasi teleprompter gratis: tempel script, teks berjalan dari bawah ke atas seperti credit title, bisa diputar ke arah mana pun dan di-mirror untuk kaca teleprompter.

**Buka aplikasinya:** https://ahmadndaru.github.io/teleprompter/

## Cara pakai

- **Sekali pakai:** buka linknya, tempel script, tekan **Mulai**. Tidak perlu daftar atau membuat folder.
- **Mau disimpan & dibuka dari perangkat lain:** tekan **Simpan** atau **Ctrl+S**, lalu beri nama folder dan PIN (minimal 4 karakter). Di HP/laptop lain, tekan **Buka folder online** dengan nama dan PIN yang sama.
- **Pasang sebagai aplikasi:** di Chrome/Edge klik ikon pasang di bilah alamat atau tombol **Pasang aplikasi** di aplikasi. Di iPhone/iPad: Bagikan → Tambahkan ke Layar Utama.

## Status tombol Simpan

| Tampilan | Arti |
|---|---|
| Biru “Simpan” | Belum tersimpan di folder online (klik untuk memilih folder) |
| Biru “Simpan” + titik oranye | Ada perubahan yang belum disimpan |
| Hijau, ikon awan centang | Sudah tersimpan di folder |
| Merah, ikon awan peringatan | Script ini juga diubah dari perangkat lain |

## Penyimpanan & keamanan

- Script disimpan di Cloud Firestore (Firebase), server Jakarta.
- Nama folder + PIN diubah menjadi kode rahasia di perangkatmu (PBKDF2-SHA256). **PIN tidak pernah dikirim ke server.** Daftar folder tidak bisa dilihat siapa pun.
- Huruf besar/kecil dan spasi berlebih pada nama folder diabaikan: “RS”, “rs”, dan “ Rs ” adalah folder yang sama.
- Lupa PIN = folder tidak bisa dibuka. Catat PIN-mu baik-baik.
- Tidak ada simpan otomatis ke folder; draf tetap dicadangkan di browser perangkat itu.

## Fitur lain

- Mulai/berhenti halus, hitung mundur, rotasi bebas, mirror kiri–kanan dan atas–bawah.
- **Ikuti suara**: teks bergeser per kata mengikuti ucapan (Chrome/Edge).
- Penanda di script: `# Judul bab`, `[catatan]`, `//` untuk jeda otomatis.
- Penanda posisi (B, lalu 1–9), sorot baris aktif, impor .docx/.txt, tempat sampah 30 hari.
- Rapi di HP dan tablet, mode terang/gelap otomatis, bisa dibuka offline setelah dipasang.

## Pintasan

Ctrl+S simpan · Ctrl+Shift+S simpan semua · Spasi jeda/lanjut · ↑↓ kecepatan · ←→ per baris · B penanda · 1–9 lompat · N/P bab · D daftar · R putar · M/F mirror · V ikuti suara · Q/Esc keluar
