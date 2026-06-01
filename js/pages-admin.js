/**
 * js/pages-admin.js
 * Template halaman untuk role Admin
 */

function renderAdminDashboard() {
  return `
    <div class="page-title">Dashboard Admin</div>
    <div class="page-subtitle">Kelola seluruh pengajuan dan jadwal sidang program studi.</div>

    <div class="stat-grid">
      <div class="stat-card">
        <div class="stat-icon" style="background:var(--warning-bg);color:var(--warning)">
          <i class="ti ti-hourglass"></i></div>
        <div class="stat-val">7</div>
        <div class="stat-label">Pengajuan Masuk</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:var(--danger-bg);color:var(--danger)">
          <i class="ti ti-alert-circle"></i></div>
        <div class="stat-val">2</div>
        <div class="stat-label">Perlu Verifikasi Segera</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:var(--success-bg);color:var(--success)">
          <i class="ti ti-calendar"></i></div>
        <div class="stat-val">12</div>
        <div class="stat-label">Sidang Bulan Ini</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:var(--accent-bg);color:var(--accent)">
          <i class="ti ti-users"></i></div>
        <div class="stat-val">34</div>
        <div class="stat-label">Mahasiswa Aktif</div>
      </div>
    </div>

    <div class="table-card">
      <div class="table-head">
        <div class="table-title">Pengajuan Terbaru</div>
      </div>
      <table>
        <thead>
          <tr>
            <th>ID Pengajuan</th>
            <th>Mahasiswa</th>
            <th>Jenis</th>
            <th>Tanggal Masuk</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="mono">#SDG-2026-0047</td>
            <td>Fauzan Maulana</td>
            <td><span class="badge badge-orange">Meja Hijau</span></td>
            <td>28 Mei 2026</td>
            <td><span class="badge badge-orange">Menunggu Persetujuan Pembimbing</span></td>
            <td><button class="btn btn-ghost btn-sm" onclick="showPage('verifikasi')">Detail</button></td>
          </tr>
          <tr>
            <td class="mono">#SDG-2026-0046</td>
            <td>Siti Aisyah Putri</td>
            <td><span class="badge badge-blue">Sidang Terbuka</span></td>
            <td>27 Mei 2026</td>
            <td><span class="badge badge-red">Dokumen Tidak Lengkap</span></td>
            <td><button class="btn btn-danger btn-sm">Kembalikan</button></td>
          </tr>
          <tr>
            <td class="mono">#SDG-2026-0045</td>
            <td>Reza Hamdani</td>
            <td><span class="badge badge-purple">Sidang Proposal</span></td>
            <td>25 Mei 2026</td>
            <td><span class="badge badge-blue">Siap Dijadwalkan</span></td>
            <td><button class="btn btn-primary btn-sm" onclick="showPage('kelola')">Jadwalkan</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

function renderVerifikasi() {
  const checklistRows = DOKUMEN_CHECKLIST.map(doc => `
    <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border)">
      <div style="width:24px;height:24px;border-radius:50%;display:flex;align-items:center;
        justify-content:center;flex-shrink:0;
        background:${doc.valid ? 'var(--success-bg)' : 'var(--danger-bg)'};
        color:${doc.valid ? 'var(--success)' : 'var(--danger)'}">
        <i class="ti ti-${doc.valid ? 'check' : 'x'}" style="font-size:14px"></i>
      </div>
      <span style="font-size:13px;flex:1">${doc.label}</span>
      <span class="badge ${doc.valid ? 'badge-green' : 'badge-red'}">
        ${doc.valid ? 'Valid' : 'Tidak Ada'}
      </span>
      ${!doc.valid ? '<button class="btn btn-ghost btn-sm">Kirim Notifikasi</button>' : ''}
    </div>
  `).join('');

  const allValid = DOKUMEN_CHECKLIST.every(d => d.valid);

  return `
    <div class="page-title">Verifikasi Pengajuan</div>
    <div class="page-subtitle">Periksa kelengkapan dokumen sebelum penjadwalan.</div>

    <div class="form-card">
      <div class="rating-header">
        <div>
          <div class="table-title">Fauzan Maulana — Sidang Meja Hijau</div>
          <div style="font-size:12px;color:var(--text3);margin-top:2px">
            #SDG-2026-0047 · Masuk: 28 Mei 2026
          </div>
        </div>
        <span class="badge badge-orange">Menunggu Verifikasi</span>
      </div>
      <div class="divider"></div>
      <div style="font-size:11px;font-weight:700;color:var(--text2);letter-spacing:0.6px;
        text-transform:uppercase;margin-bottom:14px">
        Checklist Dokumen
      </div>
      ${checklistRows}
      <div class="flex-end" style="margin-top:20px">
        <button class="btn btn-danger">
          <i class="ti ti-arrow-back"></i> Kembalikan ke Mahasiswa
        </button>
        <button class="btn btn-primary" ${allValid ? '' : 'disabled'}>
          <i class="ti ti-calendar-plus"></i> Jadwalkan Sidang
        </button>
      </div>
      <p class="hint">Tombol jadwalkan aktif jika semua dokumen valid.</p>
    </div>
  `;
}

function renderKelola() {
  return `
    <div class="page-title">Kelola Jadwal</div>
    <div class="page-subtitle">Tetapkan tanggal, ruangan, dan tim penguji untuk setiap sidang.</div>

    <div class="info-box">
      <i class="ti ti-calendar-event"></i>
      Sistem akan mengirim undangan otomatis ke seluruh dosen penguji setelah jadwal dikunci.
    </div>

    <div class="form-card">
      <div class="form-section-title">Tetapkan Jadwal — Reza Hamdani (Sidang Proposal)</div>
      <div class="form-row triple">
        <div class="form-group">
          <label>Tanggal Sidang</label>
          <input type="date" value="2026-06-20">
        </div>
        <div class="form-group">
          <label>Jam Mulai</label>
          <input type="time" value="10:00">
        </div>
        <div class="form-group">
          <label>Estimasi Durasi</label>
          <select>
            <option>60 menit</option>
            <option selected>90 menit</option>
            <option>120 menit</option>
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Ruangan</label>
          <select>
            <option>Ruang Seminar Lt. 2</option>
            <option selected>Online (Zoom)</option>
            <option>Ruang Rapat MIK</option>
          </select>
        </div>
        <div class="form-group">
          <label>Link Zoom (jika online)</label>
          <input type="url" placeholder="https://zoom.us/j/...">
        </div>
      </div>
      <div class="form-row triple">
        <div class="form-group">
          <label>Ketua Penguji</label>
          <select>
            <option selected>Dr. Fauzan Nur Ahmadi, S.Kom., M.Cs.</option>
            <option>Prof. Dr. Muhammad Zarlis, M.Sc.</option>
          </select>
        </div>
        <div class="form-group">
          <label>Penguji I</label>
          <select>
            <option>Dr. Romi Fadillah Rahmat</option>
            <option selected>Prof. Dr. Muhammad Zarlis, M.Sc.</option>
          </select>
        </div>
        <div class="form-group">
          <label>Penguji II</label>
          <select>
            <option selected>Dr. Andysah Putera Utama Siahaan, S.Kom., M.Kom.</option>
            <option>Dr. Syahril Efendi, S.Si., M.IT.</option>
          </select>
        </div>
      </div>
      <div class="flex-end">
        <button class="btn btn-ghost">Batal</button>
        <button class="btn btn-primary">
          <i class="ti ti-lock"></i> Kunci & Kirim Undangan
        </button>
      </div>
    </div>
  `;
}

function renderRekap() {
  return `
    <div class="page-title">Rekap & Laporan</div>
    <div class="page-subtitle">Statistik sidang semester ini — Genap 2025/2026.</div>

    <div class="stat-grid">
      <div class="stat-card">
        <div class="stat-icon" style="background:var(--success-bg);color:var(--success)">
          <i class="ti ti-circle-check"></i></div>
        <div class="stat-val">18</div>
        <div class="stat-label">Lulus</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:var(--warning-bg);color:var(--warning)">
          <i class="ti ti-rotate-clockwise"></i></div>
        <div class="stat-val">4</div>
        <div class="stat-label">Revisi</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:var(--danger-bg);color:var(--danger)">
          <i class="ti ti-x"></i></div>
        <div class="stat-val">1</div>
        <div class="stat-label">Tidak Lulus</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:var(--accent-bg);color:var(--accent)">
          <i class="ti ti-chart-bar"></i></div>
        <div class="stat-val">81.3</div>
        <div class="stat-label">Rata-rata Nilai</div>
      </div>
    </div>

    <div class="table-card">
      <div class="table-head">
        <div class="table-title">Rekap per Jenis Sidang</div>
        <button class="btn btn-ghost btn-sm">
          <i class="ti ti-download"></i> Export Excel
        </button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Jenis Sidang</th>
            <th>Total</th>
            <th>Lulus</th>
            <th>Revisi</th>
            <th>Tidak Lulus</th>
            <th>Rata-rata Nilai</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="badge badge-purple">Sidang Proposal</span></td>
            <td>9</td>
            <td style="color:var(--success);font-weight:700">8</td>
            <td>1</td>
            <td>0</td>
            <td>83.1</td>
          </tr>
          <tr>
            <td><span class="badge badge-blue">Sidang Terbuka</span></td>
            <td>8</td>
            <td style="color:var(--success);font-weight:700">7</td>
            <td>1</td>
            <td>0</td>
            <td>80.5</td>
          </tr>
          <tr>
            <td><span class="badge badge-orange">Sidang Meja Hijau</span></td>
            <td>6</td>
            <td style="color:var(--success);font-weight:700">3</td>
            <td>2</td>
            <td>1</td>
            <td>79.2</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}
