/**
 * js/pages-mahasiswa.js
 * Template halaman untuk role Mahasiswa
 */

function renderMhsDashboard() {
  return `
    <div class="page-title">Selamat Datang, Fauzan 👋</div>
    <div class="page-subtitle">Pantau progress sidang Anda dari sini.</div>

    <div class="stat-grid">
      <div class="stat-card">
        <div class="stat-icon" style="background:var(--accent-bg);color:var(--accent)">
          <i class="ti ti-file-description"></i></div>
        <div class="stat-val">1</div>
        <div class="stat-label">Pengajuan Aktif</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:var(--success-bg);color:var(--success)">
          <i class="ti ti-circle-check"></i></div>
        <div class="stat-val">1</div>
        <div class="stat-label">Sidang Selesai</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:var(--warning-bg);color:var(--warning)">
          <i class="ti ti-clock-hour-4"></i></div>
        <div class="stat-val">2</div>
        <div class="stat-label">Menunggu Jadwal</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:var(--purple-bg);color:var(--purple)">
          <i class="ti ti-certificate"></i></div>
        <div class="stat-val">B+</div>
        <div class="stat-label">Nilai Terakhir</div>
      </div>
    </div>

    <div class="two-col">
      <div class="table-card">
        <div class="table-head">
          <div>
            <div class="table-title">Riwayat Pengajuan</div>
            <div class="table-sub">Semua pengajuan sidang Anda</div>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Jenis Sidang</th>
              <th>Tanggal</th>
              <th>Status</th>
              <th>Nilai</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="badge badge-purple">Sidang Proposal</span></td>
              <td>12 Mar 2025</td>
              <td><span class="badge badge-green">Lulus</span></td>
              <td>A-</td>
            </tr>
            <tr>
              <td><span class="badge badge-blue">Sidang Terbuka</span></td>
              <td>08 Jan 2026</td>
              <td><span class="badge badge-green">Lulus</span></td>
              <td>B+</td>
            </tr>
            <tr>
              <td><span class="badge badge-orange">Sidang Meja Hijau</span></td>
              <td>—</td>
              <td><span class="badge badge-orange">Menunggu</span></td>
              <td>—</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="rating-section">
        <div style="font-size:14px;font-weight:700;margin-bottom:12px">Timeline Sidang</div>
        <div class="timeline">
          <div class="tl-item">
            <div class="tl-dot" style="background:var(--success-bg);color:var(--success)">
              <i class="ti ti-check"></i></div>
            <div class="tl-body">
              <div class="tl-title">Sidang Proposal</div>
              <div class="tl-meta">12 Maret 2025 · Nilai: A-</div>
            </div>
          </div>
          <div class="tl-item">
            <div class="tl-dot" style="background:var(--success-bg);color:var(--success)">
              <i class="ti ti-check"></i></div>
            <div class="tl-body">
              <div class="tl-title">Sidang Terbuka</div>
              <div class="tl-meta">8 Januari 2026 · Nilai: B+</div>
            </div>
          </div>
          <div class="tl-item">
            <div class="tl-dot" style="background:var(--warning-bg);color:var(--warning)">
              <i class="ti ti-clock"></i></div>
            <div class="tl-body">
              <div class="tl-title">Sidang Meja Hijau</div>
              <div class="tl-meta">Menunggu persetujuan admin</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderAjukanForm() {
  return `
    <div class="page-title">Ajukan Sidang</div>
    <div class="page-subtitle">Isi formulir di bawah untuk mengajukan jadwal sidang.</div>

    <div class="stepper">
      <div class="step-item">
        <div class="step-circle done"><i class="ti ti-check" style="font-size:14px"></i></div>
        <span class="step-label done">Data Diri</span>
      </div>
      <div class="step-line done"></div>
      <div class="step-item">
        <div class="step-circle active">2</div>
        <span class="step-label active">Detail Sidang</span>
      </div>
      <div class="step-line"></div>
      <div class="step-item">
        <div class="step-circle">3</div>
        <span class="step-label">Dokumen</span>
      </div>
      <div class="step-line"></div>
      <div class="step-item">
        <div class="step-circle">4</div>
        <span class="step-label">Konfirmasi</span>
      </div>
    </div>

    <div class="info-box">
      <i class="ti ti-info-circle"></i>
      <span>Pastikan seluruh dokumen persyaratan telah disiapkan sebelum mengajukan.
        Pengajuan yang tidak lengkap akan dikembalikan oleh admin.</span>
    </div>

    <div class="form-card">
      <div class="form-section-title">Informasi Mahasiswa</div>
      <div class="form-row">
        <div class="form-group">
          <label>Nama Lengkap</label>
          <input type="text" value="Fauzan Maulana" readonly>
        </div>
        <div class="form-group">
          <label>NIM</label>
          <input type="text" value="217027001" readonly>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Program Studi</label>
          <input type="text" value="Magister Ilmu Komputer" readonly>
        </div>
        <div class="form-group">
          <label>Angkatan</label>
          <input type="text" value="2021" readonly>
        </div>
      </div>
    </div>

    <div class="form-card">
      <div class="form-section-title">Detail Sidang</div>
      <div class="form-row">
        <div class="form-group">
          <label>Jenis Sidang</label>
          <select>
            <option>Sidang Proposal</option>
            <option>Sidang Terbuka (Seminar Hasil)</option>
            <option selected>Sidang Meja Hijau (Komprehensif)</option>
          </select>
        </div>
        <div class="form-group">
          <label>Tanggal Preferensi</label>
          <input type="date" value="2026-06-15">
        </div>
      </div>
      <div class="form-row single">
        <div class="form-group">
          <label>Judul Penelitian / Tesis</label>
          <textarea>Deteksi Bias pada Output Hukum yang Dihasilkan Large Language Model: Pendekatan Berbasis Analisis Semantik dan Kontekstual</textarea>
        </div>
      </div>
      <div class="form-row triple">
        <div class="form-group">
          <label>Pembimbing I</label>
          <select>
            <option selected>Dr. Fauzan Nur Ahmadi, S.Kom., M.Cs.</option>
            <option>Prof. Dr. Muhammad Zarlis, M.Sc.</option>
          </select>
        </div>
        <div class="form-group">
          <label>Pembimbing II</label>
          <select>
            <option>— Pilih —</option>
            <option selected>Dr. Romi Fadillah Rahmat, B.Comp.Sc., M.Sc.</option>
          </select>
        </div>
        <div class="form-group">
          <label>Ruangan Sidang</label>
          <select>
            <option>Ruang Seminar Lt. 2</option>
            <option selected>Ruang Rapat Prodi MIK</option>
            <option>Online (Zoom)</option>
          </select>
        </div>
      </div>
    </div>

    <div class="form-card">
      <div class="form-section-title">Upload Dokumen Persyaratan</div>
      <div class="form-row triple">
        <div class="form-group">
          <label>Draft Tesis (PDF)</label>
          <input type="file" accept=".pdf">
        </div>
        <div class="form-group">
          <label>Lembar Persetujuan Pembimbing</label>
          <input type="file" accept=".pdf">
        </div>
        <div class="form-group">
          <label>Bukti Submit Jurnal Scopus</label>
          <input type="file" accept=".pdf,.jpg,.png">
        </div>
      </div>
      <div class="form-row triple">
        <div class="form-group">
          <label>Transkrip Nilai (KHS)</label>
          <input type="file" accept=".pdf">
        </div>
        <div class="form-group">
          <label>Sertifikat TOEFL / IELTS</label>
          <input type="file" accept=".pdf,.jpg">
        </div>
        <div class="form-group">
          <label>Bukti Bebas Plagiarisme</label>
          <input type="file" accept=".pdf">
        </div>
      </div>
    </div>

    <div class="flex-end">
      <button class="btn btn-ghost">Simpan Draft</button>
      <button class="btn btn-primary">
        <i class="ti ti-send"></i> Kirim Pengajuan
      </button>
    </div>
  `;
}

function renderStatus() {
  return `
    <div class="page-title">Status Sidang</div>
    <div class="page-subtitle">Pantau status pengajuan sidang Anda secara real-time.</div>

    <div class="table-card">
      <div class="table-head">
        <div>
          <div class="table-title">Pengajuan Aktif</div>
        </div>
        <span class="badge badge-orange">
          <i class="ti ti-clock" style="font-size:13px"></i> Menunggu Verifikasi
        </span>
      </div>
      <div style="padding:20px 24px">
        <div class="form-row triple" style="margin-bottom:8px">
          <div>
            <div style="font-size:11px;color:var(--text3);margin-bottom:2px">Jenis Sidang</div>
            <strong>Sidang Meja Hijau</strong>
          </div>
          <div>
            <div style="font-size:11px;color:var(--text3);margin-bottom:2px">Tanggal Preferensi</div>
            <strong>15 Juni 2026</strong>
          </div>
          <div>
            <div style="font-size:11px;color:var(--text3);margin-bottom:2px">ID Pengajuan</div>
            <strong class="mono">#SDG-2026-0047</strong>
          </div>
        </div>
        <div class="divider"></div>
        <div style="font-size:11px;font-weight:700;color:var(--text2);letter-spacing:0.6px;text-transform:uppercase;margin-bottom:16px">
          Progress Verifikasi
        </div>
        <div class="timeline">
          <div class="tl-item">
            <div class="tl-dot" style="background:var(--success-bg);color:var(--success)">
              <i class="ti ti-check"></i></div>
            <div class="tl-body">
              <div class="tl-title">Pengajuan Diterima Sistem</div>
              <div class="tl-meta">28 Mei 2026, 09.14 WIB</div>
            </div>
          </div>
          <div class="tl-item">
            <div class="tl-dot" style="background:var(--success-bg);color:var(--success)">
              <i class="ti ti-check"></i></div>
            <div class="tl-body">
              <div class="tl-title">Dokumen Lengkap</div>
              <div class="tl-meta">28 Mei 2026, 10.02 WIB · 6/6 dokumen valid</div>
            </div>
          </div>
          <div class="tl-item">
            <div class="tl-dot" style="background:var(--warning-bg);color:var(--warning)">
              <i class="ti ti-clock"></i></div>
            <div class="tl-body">
              <div class="tl-title">Persetujuan Pembimbing I</div>
              <div class="tl-meta">Menunggu konfirmasi Dr. Fauzan Nur Ahmadi</div>
            </div>
          </div>
          <div class="tl-item">
            <div class="tl-dot" style="background:var(--bg);color:var(--text3);border:2px solid var(--border2)">
              <i class="ti ti-dots" style="font-size:14px"></i></div>
            <div class="tl-body">
              <div class="tl-title" style="color:var(--text3)">Penetapan Jadwal oleh Admin</div>
              <div class="tl-meta">Menunggu</div>
            </div>
          </div>
          <div class="tl-item">
            <div class="tl-dot" style="background:var(--bg);color:var(--text3);border:2px solid var(--border2)">
              <i class="ti ti-dots" style="font-size:14px"></i></div>
            <div class="tl-body">
              <div class="tl-title" style="color:var(--text3)">Undangan Sidang Dikirim</div>
              <div class="tl-meta">Menunggu</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderHasil() {
  return `
    <div class="page-title">Hasil & Nilai Sidang</div>
    <div class="page-subtitle">Rekapitulasi nilai dari seluruh sidang yang telah selesai.</div>

    <div class="table-card">
      <div class="table-head">
        <div>
          <div class="table-title">Sidang Terbuka — 8 Januari 2026</div>
          <div class="table-sub">Hasil akhir telah dikunci oleh Ketua Penguji</div>
        </div>
        <span class="badge badge-green">
          <i class="ti ti-circle-check" style="font-size:13px"></i> LULUS
        </span>
      </div>
      <div style="padding:20px 24px">
        <div class="score-summary">
          <div class="score-mini">
            <div class="score-mini-val">84</div>
            <div class="score-mini-label">Penguji 1</div>
          </div>
          <div class="score-mini">
            <div class="score-mini-val">78</div>
            <div class="score-mini-label">Penguji 2</div>
          </div>
          <div class="score-mini">
            <div class="score-mini-val">80</div>
            <div class="score-mini-label">Pembimbing</div>
          </div>
          <div class="final-grade">
            <div class="final-grade-val">80.7 / B+</div>
            <div class="final-grade-label">Nilai Akhir (Rata-rata)</div>
          </div>
        </div>
        <div class="divider"></div>
        <div style="font-size:11px;font-weight:700;color:var(--text2);letter-spacing:0.6px;text-transform:uppercase;margin-bottom:14px">
          Komentar Dosen Penguji
        </div>
        <div class="dosen-row">
          <div class="dosen-avatar" style="background:#2D5BE3">MZ</div>
          <div class="dosen-info">
            <div class="dosen-name">Prof. Dr. Muhammad Zarlis, M.Sc.</div>
            <div class="dosen-role">Penguji I · Nilai: 84</div>
          </div>
        </div>
        <div class="comment-box">Penelitian ini menunjukkan pemahaman yang baik terhadap arsitektur LLM modern. Disarankan untuk memperkuat analisis komparatif dengan baseline model yang lebih variatif. Metodologi evaluasi bias perlu diperjelas pada bab 3, terutama pada pemilihan dataset hukum yang digunakan.</div>
        <div class="dosen-row" style="margin-top:12px">
          <div class="dosen-avatar" style="background:#6B3FA0">RF</div>
          <div class="dosen-info">
            <div class="dosen-name">Dr. Romi Fadillah Rahmat, B.Comp.Sc., M.Sc.</div>
            <div class="dosen-role">Penguji II · Nilai: 78</div>
          </div>
        </div>
        <div class="comment-box">Presentasi cukup baik namun perlu diperbaiki pada bagian visualisasi hasil eksperimen. Tabel perbandingan antar model sebaiknya menggunakan statistical significance testing. Penjelasan mengenai keterbatasan penelitian juga perlu diperkuat sebelum sidang meja hijau.</div>
      </div>
    </div>
  `;
}
