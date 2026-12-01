# Teleprompter

Aplikasi teleprompter dalam satu file HTML. Tempel script, dan teks berjalan dari bawah ke atas seperti credit title. Bisa diputar ke arah mana pun dan di-mirror untuk kaca teleprompter.

## Cara pakai

1. Unduh `index.html`, lalu buka dengan dobel-klik di Chrome atau Edge. Tidak perlu instalasi.
2. Tempel script, atau seret file `.docx` / `.txt` ke jendela aplikasi.
3. Tekan **Mulai dari awal**.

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
- Project tersimpan otomatis di browser, bisa dilanjutkan dari posisi terakhir.
- Tempat sampah (30 hari), ekspor/impor cadangan `.json`.
- Mode terang dan gelap otomatis mengikuti sistem.

## Pintasan saat berjalan

| Tombol | Fungsi |
|---|---|
| Spasi / klik | Jeda / lanjut |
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

Project tersimpan di penyimpanan browser (localStorage). Ekspor cadangan secara berkala supaya tidak hilang saat data browser dihapus.
