/**
 * js/pages-dosen.js
 * Template halaman untuk role Dosen
 */

function renderDosenDashboard() {
  return `
    <div class="page-title">Dashboard Dosen</div>
    <div class="page-subtitle">Kelola sidang dan penilaian mahasiswa bimbingan Anda.</div>

    <div class="stat-grid">
      <div class="stat-card">
        <div class="stat-icon" style="background:var(--accent-bg);color:var(--accent)">
          <i class="ti ti-users"></i></div>
        <div class="stat-val">8</div>
        <div class="stat-label">Mhs. Bimbingan Aktif</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:var(--warning-bg);color:var(--warning)">
          <i class="ti ti-clipboard-check"></i></div>
        <div class="stat-val">3</div>
        <div class="stat-label">Menunggu Penilaian</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:var(--success-bg);color:var(--success)">
          <i class="ti ti-calendar-check"></i></div>
        <div class="stat-val">2</div>
        <div class="stat-label">Sidang Minggu Ini</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:var(--purple-bg);color:var(--purple)">
          <i class="ti ti-chart-bar"></i></div>
        <div class="stat-val">82.4</div>
        <div class="stat-label">Rata-rata Nilai</div>
      </div>
    </div>

    <div class="table-card">
      <div class="table-head">
        <div class="table-title">Sidang Mendatang</div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Mahasiswa</th>
            <th>NIM</th>
            <th>Jenis Sidang</th>
            <th>Tanggal</th>
            <th>Status Nilai</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Fauzan Maulana</strong></td>
            <td class="mono">217027001</td>
            <td><span class="badge badge-orange">Meja Hijau</span></td>
            <td>15 Jun 2026</td>
            <td><span class="badge badge-gray">Belum Dinilai</span></td>
            <td>
              <button class="btn btn-primary btn-sm" onclick="showPage('penilaian')">
                Beri Nilai
              </button>
            </td>
          </tr>
          <tr>
            <td><strong>Siti Aisyah Putri</strong></td>
            <td class="mono">217027003</td>
            <td><span class="badge badge-blue">Sidang Terbuka</span></td>
            <td>17 Jun 2026</td>
            <td><span class="badge badge-gray">Belum Dinilai</span></td>
            <td><button class="btn btn-ghost btn-sm">Detail</button></td>
          </tr>
          <tr>
            <td><strong>Reza Hamdani</strong></td>
            <td class="mono">217027009</td>
            <td><span class="badge badge-purple">Sidang Proposal</span></td>
            <td>20 Jun 2026</td>
            <td><span class="badge badge-gray">Belum Dinilai</span></td>
            <td><button class="btn btn-ghost btn-sm">Detail</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

function renderPenilaian() {
  const criteriaRows = CRITERIA_WEIGHTS.map((c, i) => `
    <div class="criteria-row">
      <div>
        <div class="criteria-name">${c.label}</div>
        <div class="criteria-weight">Bobot ${Math.round(c.weight * 100)}%</div>
      </div>
      <input type="range" min="0" max="100" value="${c.default}" step="1"
        id="${c.id}" oninput="updateScores()">
      <div class="score-val" id="v${i + 1}">${c.default}</div>
    </div>
  `).join('');

  return `
    <div class="page-title">Beri Nilai & Komentar</div>
    <div class="page-subtitle">Penilaian untuk Sidang Meja Hijau — Fauzan Maulana (217027001)</div>

    <div class="form-card">
      <div class="form-section-title">Informasi Sidang</div>
      <div class="form-row triple">
        <div>
          <div style="font-size:11px;color:var(--text3)">Mahasiswa</div>
          <strong>Fauzan Maulana</strong>
        </div>
        <div>
          <div style="font-size:11px;color:var(--text3)">Jenis Sidang</div>
          <strong>Sidang Meja Hijau</strong>
        </div>
        <div>
          <div style="font-size:11px;color:var(--text3)">Tanggal</div>
          <strong>15 Juni 2026</strong>
        </div>
      </div>
      <div style="margin-top:12px;font-size:13px;color:var(--text2);line-height:1.6">
        <span style="font-weight:600;color:var(--text)">Judul:</span>
        Deteksi Bias pada Output Hukum yang Dihasilkan Large Language Model:
        Pendekatan Berbasis Analisis Semantik dan Kontekstual
      </div>
    </div>

    <div class="rating-section">
      <div class="rating-header">
        <div>
          <div class="rating-title">Penilaian per Kriteria</div>
          <div style="font-size:12px;color:var(--text3);margin-top:2px">
            Geser slider untuk setiap kriteria (0–100)
          </div>
        </div>
        <div style="text-align:right">
          <div style="font-size:11px;color:var(--text3)">Nilai Akhir Anda</div>
          <div class="score-display" id="totalScore">82</div>
        </div>
      </div>
      ${criteriaRows}
    </div>

    <div class="form-card">
      <div class="form-section-title">Komentar & Catatan</div>
      <div class="form-group" style="margin-bottom:14px">
        <label>Komentar untuk Mahasiswa (ditampilkan ke mahasiswa)</label>
        <textarea rows="5" placeholder="Tuliskan catatan, saran perbaikan, atau apresiasi...">Penelitian ini menunjukkan pemahaman yang solid terhadap permasalahan bias dalam sistem AI berbasis LLM untuk domain hukum. Disarankan memperkuat bagian tinjauan pustaka dengan literatur terbaru (2024–2026) dari jurnal Elsevier dan IEEE. Secara keseluruhan, tesis ini layak untuk dipertahankan dengan revisi minor pada bab metodologi.</textarea>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Keputusan Sidang</label>
          <select>
            <option>Lulus Tanpa Revisi</option>
            <option selected>Lulus dengan Revisi Minor</option>
            <option>Lulus dengan Revisi Mayor</option>
            <option>Tidak Lulus — Perlu Sidang Ulang</option>
          </select>
        </div>
        <div class="form-group">
          <label>Batas Waktu Revisi</label>
          <input type="date" value="2026-07-15">
        </div>
      </div>
    </div>

    <div class="flex-end">
      <button class="btn btn-ghost">Simpan Draft</button>
      <button class="btn btn-primary">
        <i class="ti ti-device-floppy"></i> Kunci & Kirim Nilai
      </button>
    </div>
  `;
}

function renderJadwal() {
  return `
    <div class="page-title">Jadwal Sidang</div>
    <div class="page-subtitle">Daftar sidang yang perlu Anda hadiri atau nilai bulan ini.</div>

    <div class="table-card">
      <div class="table-head">
        <div class="table-title">Juni 2026</div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Tanggal</th>
            <th>Mahasiswa</th>
            <th>Jenis Sidang</th>
            <th>Ruangan</th>
            <th>Peran Anda</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>15 Jun, 09.00</strong></td>
            <td>Fauzan Maulana</td>
            <td><span class="badge badge-orange">Meja Hijau</span></td>
            <td>Ruang Rapat MIK</td>
            <td><span class="badge badge-purple">Pembimbing I</span></td>
            <td><span class="badge badge-orange">Perlu Nilai</span></td>
          </tr>
          <tr>
            <td><strong>17 Jun, 13.00</strong></td>
            <td>Siti Aisyah Putri</td>
            <td><span class="badge badge-blue">Sidang Terbuka</span></td>
            <td>Ruang Seminar Lt.2</td>
            <td><span class="badge badge-blue">Penguji I</span></td>
            <td><span class="badge badge-orange">Perlu Nilai</span></td>
          </tr>
          <tr>
            <td><strong>20 Jun, 10.00</strong></td>
            <td>Reza Hamdani</td>
            <td><span class="badge badge-purple">Sidang Proposal</span></td>
            <td>Online (Zoom)</td>
            <td><span class="badge badge-blue">Penguji II</span></td>
            <td><span class="badge badge-gray">Belum Jadwal</span></td>
          </tr>
          <tr>
            <td><strong>22 Jun, 14.00</strong></td>
            <td>Ahmad Ridho</td>
            <td><span class="badge badge-blue">Sidang Terbuka</span></td>
            <td>Ruang Seminar Lt.2</td>
            <td><span class="badge badge-purple">Pembimbing II</span></td>
            <td><span class="badge badge-gray">Belum Jadwal</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

function renderRiwayat() {
  return `
    <div class="page-title">Riwayat Penilaian</div>
    <div class="page-subtitle">Semua penilaian sidang yang sudah Anda selesaikan.</div>

    <div class="table-card">
      <table>
        <thead>
          <tr>
            <th>Mahasiswa</th>
            <th>Jenis Sidang</th>
            <th>Tanggal</th>
            <th>Nilai Diberikan</th>
            <th>Keputusan</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Fauzan Maulana</strong></td>
            <td><span class="badge badge-blue">Sidang Terbuka</span></td>
            <td>8 Jan 2026</td>
            <td><strong>84</strong></td>
            <td><span class="badge badge-green">Lulus</span></td>
          </tr>
          <tr>
            <td><strong>Budi Santoso</strong></td>
            <td><span class="badge badge-orange">Meja Hijau</span></td>
            <td>20 Nov 2025</td>
            <td><strong>76</strong></td>
            <td><span class="badge badge-orange">Revisi Minor</span></td>
          </tr>
          <tr>
            <td><strong>Dina Pratiwi</strong></td>
            <td><span class="badge badge-purple">Sidang Proposal</span></td>
            <td>5 Sep 2025</td>
            <td><strong>88</strong></td>
            <td><span class="badge badge-green">Lulus</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

/** Hitung dan update nilai akhir dari semua slider */
function updateScores() {
  let total = 0;
  CRITERIA_WEIGHTS.forEach((c, i) => {
    const slider = document.getElementById(c.id);
    const valEl  = document.getElementById('v' + (i + 1));
    if (slider && valEl) {
      valEl.textContent = slider.value;
      total += parseInt(slider.value) * c.weight;
    }
  });
  const display = document.getElementById('totalScore');
  if (display) display.textContent = Math.round(total);
}
