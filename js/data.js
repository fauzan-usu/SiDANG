/**
 * js/data.js
 * Data statis dan konfigurasi role untuk SiDANG
 */

const ROLES = {
  mahasiswa: {
    avatar: 'FM',
    name: 'Fauzan Maulana',
    role: 'Mahasiswa S2 — 217027001',
    nav: [
      { id: 'dashboard', icon: 'ti-layout-dashboard', label: 'Dashboard' },
      { id: 'ajukan',    icon: 'ti-send',             label: 'Ajukan Sidang' },
      { id: 'status',    icon: 'ti-list-check',        label: 'Status Sidang' },
      { id: 'hasil',     icon: 'ti-certificate',       label: 'Hasil & Nilai' },
    ]
  },
  dosen: {
    avatar: 'FN',
    name: 'Dr. Fauzan Nur Ahmadi, S.Kom., M.Cs.',
    role: 'Dosen Pembimbing',
    nav: [
      { id: 'dashboard',  icon: 'ti-layout-dashboard', label: 'Dashboard' },
      { id: 'jadwal',     icon: 'ti-calendar-event',   label: 'Jadwal Sidang' },
      { id: 'penilaian',  icon: 'ti-clipboard-check',  label: 'Beri Nilai & Komentar', badge: 3 },
      { id: 'riwayat',    icon: 'ti-history',           label: 'Riwayat' },
    ]
  },
  admin: {
    avatar: 'AD',
    name: 'Admin Prodi',
    role: 'Administrator',
    nav: [
      { id: 'dashboard',  icon: 'ti-layout-dashboard', label: 'Dashboard' },
      { id: 'verifikasi', icon: 'ti-shield-check',     label: 'Verifikasi Pengajuan', badge: 2 },
      { id: 'kelola',     icon: 'ti-users',             label: 'Kelola Jadwal' },
      { id: 'rekap',      icon: 'ti-report',            label: 'Rekap & Laporan' },
    ]
  }
};

/** Bobot kriteria penilaian sidang */
const CRITERIA_WEIGHTS = [
  { id: 's1', label: 'Penguasaan Materi',          weight: 0.30, default: 85 },
  { id: 's2', label: 'Metodologi Penelitian',       weight: 0.25, default: 80 },
  { id: 's3', label: 'Kualitas Penulisan Tesis',    weight: 0.20, default: 78 },
  { id: 's4', label: 'Kemampuan Presentasi',        weight: 0.15, default: 82 },
  { id: 's5', label: 'Inovasi & Kontribusi Ilmiah', weight: 0.10, default: 84 },
];

/** Dokumen persyaratan sidang meja hijau */
const DOKUMEN_CHECKLIST = [
  { label: 'Draft Tesis (PDF)',                          valid: true  },
  { label: 'Lembar Persetujuan Pembimbing I',            valid: true  },
  { label: 'Lembar Persetujuan Pembimbing II',           valid: true  },
  { label: 'Bukti Submit Jurnal Scopus Q1/Q2',           valid: true  },
  { label: 'Transkrip Nilai (KHS Terakhir)',             valid: true  },
  { label: 'Sertifikat TOEFL min. 500 / IELTS 5.0',    valid: false },
  { label: 'Bukti Bebas Plagiarisme (Turnitin < 20%)',  valid: true  },
];
