// 1. Data Utama (State)
let inventory = [
    { nama: "Perisa Buah", harga: 3500, stok: 5 },
    { nama: "Gula", harga: 3500, stok: 12 },
    { nama: "Teh", harga: 5000, stok: 7 },
    { nama: "Tutup Minuman", harga: 3000, stok: 24 }
];

// Variabel global untuk menyimpan jenis aksi modal yang sedang terbuka
let currentModalType = '';
const initialHomeContent = document.getElementById('content-area').innerHTML;

// 2. Fungsi Render Dashboard (Untuk memperbarui angka di halaman utama)
function updateDashboardStats() {
    const totalJenis = inventory.length;
    const totalStok = inventory.reduce((acc, curr) => acc + parseInt(curr.stok), 0);
    
    // Update angka di card dashboard jika elemennya ada
    const h3Elements = document.querySelectorAll('.stat-details h3');
    if (h3Elements.length >= 2) {
        h3Elements[0].innerText = `${totalJenis} Jenis`;
        h3Elements[1].innerText = `${totalStok} Item`;
    }

    // Update daftar stok menipis
    const itemList = document.querySelector('.item-list');
    if (itemList) {
        const menipis = inventory.filter(item => item.stok < 10);
        itemList.innerHTML = menipis.map(item => `
            <div class="list-row">
                <div class="row-icon"><i class="fas fa-box"></i></div>
                <div class="row-info">
                    <p class="name">${item.nama}</p>
                    <p class="count danger">Stok: ${item.stok}</p>
                </div>
                <i class="fas fa-chevron-right"></i>
            </div>
        `).join('');
    }
}

// 3. Fungsi Navigasi
function nav(page, element) {
    const title = document.getElementById('page-title');
    const mTitle = document.getElementById('mobile-title');
    const content = document.getElementById('content-area');
    
    document.querySelectorAll('.nav-item, .m-nav-item').forEach(el => el.classList.remove('active'));
    if(element) element.classList.add('active');

    if (page === 'home') {
        title.innerText = "Dashboard Stok";
        mTitle.innerText = "Stok Barang";
        content.innerHTML = initialHomeContent; 
        updateDashboardStats();
    } else if (page === 'barang') {
        title.innerText = "Data Barang";
        mTitle.innerText = "Data Barang";
        renderBarang();
    } else if (page === 'riwayat') {
        title.innerText = "Riwayat Transaksi";
        mTitle.innerText = "Riwayat";
        content.innerHTML = `<div class="warning-panel"><h3>Riwayat Transaksi</h3><p>Fitur riwayat segera hadir.</p></div>`;
    }
}

// 4. Fungsi Render Tabel Barang
function renderBarang() {
    const content = document.getElementById('content-area');
    let html = `
        <div class="warning-panel">
            <div class="panel-header">
                <h3>Semua Barang</h3>
                <button onclick="openModal('tambah')" style="background: var(--primary); color: white; border: none; padding: 8px 15px; border-radius: 8px; cursor: pointer;">+ Barang</button>
            </div>
            <div style="overflow-x: auto;">
                <table style="width: 100%; border-collapse: collapse;">
                    <thead>
                        <tr style="text-align: left; border-bottom: 2px solid var(--border);">
                            <th style="padding: 12px">Barang</th>
                            <th style="padding: 12px">Harga</th>
                            <th style="padding: 12px">Stok</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${inventory.map(item => `
                            <tr style="border-bottom: 1px solid var(--border);">
                                <td style="padding: 12px">${item.nama}</td>
                                <td style="padding: 12px">Rp ${item.harga.toLocaleString()}</td>
                                <td style="padding: 12px; color: ${item.stok < 10 ? 'red' : 'inherit'}">${item.stok}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
    content.innerHTML = html;
}

// 5. Logika Modal & Form Dinamis
function openModal(type) {
    currentModalType = type;
    const overlay = document.getElementById('modal-overlay');
    const title = document.getElementById('modal-title');
    const form = document.getElementById('main-form');
    
    overlay.style.display = 'flex';
    
    // Ubah struktur form berdasarkan aksi
    if(type === 'tambah') {
        title.innerText = "Tambah Barang Baru";
        form.innerHTML = `
            <div class="form-group">
                <label>Nama Barang</label>
                <input type="text" id="inp-nama" placeholder="Contoh: Indomie" required>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Harga (Rp)</label>
                    <input type="number" id="inp-harga" placeholder="3000" required>
                </div>
                <div class="form-group">
                    <label>Stok Awal</label>
                    <input type="number" id="inp-stok" placeholder="0" required>
                </div>
            </div>
            <button type="submit" class="submit-btn">Simpan Barang</button>
        `;
    } else {
        title.innerText = type === 'masuk' ? "Stok Masuk" : "Stok Keluar";
        form.innerHTML = `
            <div class="form-group">
                <label>Pilih Barang</label>
                <select id="sel-barang" style="width:100%; padding:12px; border-radius:8px; border:1px solid var(--border); background:var(--bg-main); color:var(--text-dark);">
                    ${inventory.map(item => `<option value="${item.nama}">${item.nama} (Sisa: ${item.stok})</option>`).join('')}
                </select>
            </div>
            <div class="form-group">
                <label>Jumlah ${type === 'masuk' ? 'Masuk' : 'Keluar'}</label>
                <input type="number" id="inp-qty" placeholder="Masukkan jumlah" required>
            </div>
            <button type="submit" class="submit-btn" style="background:${type === 'masuk' ? 'var(--success)' : 'var(--warning)'}">
                Konfirmasi ${type === 'masuk' ? 'Masuk' : 'Keluar'}
            </button>
        `;
    }
}

function closeModal() {
    document.getElementById('modal-overlay').style.display = 'none';
}

// 6. Logika Simpan Data (Inti Perubahan)
document.getElementById('main-form').onsubmit = (e) => {
    e.preventDefault();
    
    if (currentModalType === 'tambah') {
        const nama = document.getElementById('inp-nama').value;
        const harga = parseInt(document.getElementById('inp-harga').value);
        const stok = parseInt(document.getElementById('inp-stok').value);
        
        inventory.push({ nama, harga, stok });
        alert("Barang baru berhasil ditambahkan!");

    } else if (currentModalType === 'masuk' || currentModalType === 'keluar') {
        const namaDipilih = document.getElementById('sel-barang').value;
        const qty = parseInt(document.getElementById('inp-qty').value);
        
        // Cari barang di array inventory
        const itemIndex = inventory.findIndex(item => item.nama === namaDipilih);
        
        if (currentModalType === 'masuk') {
            inventory[itemIndex].stok += qty;
            alert(`Stok ${namaDipilih} bertambah ${qty}`);
        } else {
            if (inventory[itemIndex].stok < qty) {
                alert("Gagal: Stok tidak mencukupi!");
                return;
            }
            inventory[itemIndex].stok -= qty;
            alert(`Stok ${namaDipilih} berkurang ${qty}`);
        }
    }

    closeModal();
    
    // Cek halaman mana yang sedang aktif untuk me-render ulang UI
    const activeTitle = document.getElementById('page-title').innerText;
    if (activeTitle === "Data Barang") {
        renderBarang();
    } else {
        nav('home'); // Refresh data di dashboard
    }
};

// 7. Fitur Tambahan (Login & Theme) Tetap Berjalan
document.getElementById('login-form').onsubmit = (e) => {
    e.preventDefault();
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;
    if (user === "admin" && pass === "admin123") {
        document.getElementById('login-container').style.display = 'none';
        document.getElementById('dashboard-wrapper').style.display = 'block';
        nav('home', document.querySelector('.nav-item'));
    } else {
        alert("Username atau Password salah!");
    }
};

function logout() { location.reload(); }

const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeToggle.className = newTheme === 'dark' ? 'fas fa-sun theme-toggle' : 'fas fa-moon theme-toggle';
});