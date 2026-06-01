# SiDANG — Sistem Informasi Sidang Akademik

Aplikasi web statis untuk manajemen pengajuan dan penilaian sidang akademik (Sidang Proposal, Sidang Terbuka, dan Sidang Meja Hijau) di lingkungan perguruan tinggi.

Dibangun dengan HTML, CSS, dan JavaScript murni — tidak memerlukan framework atau build tool. Dapat langsung di-host di GitHub Pages.

---

## Fitur Utama

### Mahasiswa
- Dashboard dengan ringkasan status dan timeline sidang
- Form pengajuan sidang multi-langkah dengan upload dokumen persyaratan
- Halaman pelacakan status verifikasi pengajuan secara real-time
- Halaman hasil sidang yang menampilkan nilai per kriteria dan komentar dari setiap dosen penguji

### Dosen
- Dashboard dengan daftar sidang mendatang dan statistik penilaian
- Halaman penilaian interaktif dengan slider per kriteria berbobot (penguasaan materi, metodologi, kualitas penulisan, presentasi, inovasi) dan kalkulasi nilai akhir otomatis
- Form komentar naratif dan penetapan keputusan sidang (lulus / revisi minor / revisi mayor / tidak lulus)
- Riwayat seluruh penilaian yang telah dikunci

### Admin / Staf Prodi
- Dashboard ringkasan pengajuan masuk dan statistik sidang bulanan
- Halaman verifikasi kelengkapan dokumen dengan checklist visual per persyaratan
- Form penjadwalan sidang (tanggal, ruangan, tim penguji, link Zoom)
- Rekap dan laporan statistik per jenis sidang dengan opsi export

---

## Struktur Direktori

```
sidang/
├── index.html              # Halaman utama (entry point)
├── css/
│   └── style.css           # Seluruh styling aplikasi
├── js/
│   ├── data.js             # Data statis dan konfigurasi (role, kriteria, bobot)
│   ├── pages-mahasiswa.js  # Template halaman untuk role Mahasiswa
│   ├── pages-dosen.js      # Template halaman untuk role Dosen
│   ├── pages-admin.js      # Template halaman untuk role Admin
│   └── app.js              # Controller navigasi dan inisialisasi
└── README.md
```

---

## Cara Menjalankan Lokal

Tidak diperlukan instalasi apapun. Cukup buka file `index.html` langsung di browser, atau gunakan ekstensi **Live Server** di VS Code untuk hot-reload selama pengembangan.

---

## Deploy ke GitHub Pages

1. Push seluruh isi folder ini ke repositori GitHub Anda.
2. Buka **Settings → Pages** di repositori tersebut.
3. Pada bagian *Source*, pilih branch `main` dan folder `/ (root)`.
4. Klik **Save**. Aplikasi akan tersedia di:
   ```
   https://<username>.github.io/<nama-repo>/
   ```

---

## Catatan Pengembangan Lanjutan

Aplikasi ini saat ini berjalan sepenuhnya di sisi klien dengan data statis sebagai demo. Untuk pengembangan lebih lanjut dengan data persisten, beberapa opsi backend yang direkomendasikan:

- **Supabase** — PostgreSQL as a service dengan free tier besar, cocok untuk manajemen pengguna dan data sidang
- **Firebase Firestore** — Jika dibutuhkan sinkronisasi data real-time antar dosen selama sidang berlangsung
- **GitHub Actions + JSON** — Untuk kebutuhan yang sangat sederhana, data bisa disimpan sebagai file JSON dan diperbarui via GitHub Actions

---

## Lisensi

MIT License — bebas digunakan dan dimodifikasi untuk keperluan institusi pendidikan.
