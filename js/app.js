/**
 * js/app.js
 * Controller utama: navigasi, render nav/sidebar, inisialisasi
 */

let currentRole = 'mahasiswa';
let currentPage = '';

/** Ganti role dan render ulang tampilan */
function setRole(role) {
  currentRole = role;

  // Update tombol role bar
  document.querySelectorAll('.role-btn').forEach((btn, i) => {
    btn.classList.toggle('active', ['mahasiswa', 'dosen', 'admin'][i] === role);
  });

  // Update user pill
  const r = ROLES[role];
  document.getElementById('userAvatar').textContent = r.avatar;
  document.getElementById('userName').textContent   = r.name;
  document.getElementById('userRole').textContent   = r.role;

  // Tampilkan halaman pertama role ini
  showPage(r.nav[0].id);
}

/** Tampilkan halaman berdasarkan id */
function showPage(id) {
  currentPage = id;
  renderNav(currentRole);

  const c = document.getElementById('contentEl');
  let html = '';

  if (currentRole === 'mahasiswa') {
    if      (id === 'dashboard') html = renderMhsDashboard();
    else if (id === 'ajukan')    html = renderAjukanForm();
    else if (id === 'status')    html = renderStatus();
    else if (id === 'hasil')     html = renderHasil();

  } else if (currentRole === 'dosen') {
    if      (id === 'dashboard') html = renderDosenDashboard();
    else if (id === 'jadwal')    html = renderJadwal();
    else if (id === 'penilaian') html = renderPenilaian();
    else if (id === 'riwayat')   html = renderRiwayat();

  } else if (currentRole === 'admin') {
    if      (id === 'dashboard')  html = renderAdminDashboard();
    else if (id === 'verifikasi') html = renderVerifikasi();
    else if (id === 'kelola')     html = renderKelola();
    else if (id === 'rekap')      html = renderRekap();
  }

  c.innerHTML = html;

  // Jalankan updateScores sekali agar nilai awal slider terhitung
  if (id === 'penilaian') updateScores();
}

/** Render top-nav tabs dan sidebar */
function renderNav(role) {
  const nav = ROLES[role].nav;

  // Top tabs
  document.getElementById('navTabs').innerHTML = nav.map(n => `
    <button class="nav-tab ${n.id === currentPage ? 'active' : ''}"
            onclick="showPage('${n.id}')">
      <i class="ti ${n.icon}"></i> ${n.label}
    </button>
  `).join('');

  // Sidebar
  document.getElementById('sidebarEl').innerHTML =
    '<div class="sidebar-section">Menu</div>' +
    nav.map(n => `
      <button class="sidebar-item ${n.id === currentPage ? 'active' : ''}"
              onclick="showPage('${n.id}')">
        <i class="ti ${n.icon}"></i>
        ${n.label}
        ${n.badge ? `<span class="sidebar-badge">${n.badge}</span>` : ''}
      </button>
    `).join('');
}

// Inisialisasi saat halaman pertama kali dimuat
setRole('mahasiswa');
