/**
 * ADMIN CRUD ENGINE
 * Operasi RESTful API Terproteksi via Laravel Sanctum Bearer Token
 */
const token = localStorage.getItem('admin_token');
const adminName = localStorage.getItem('admin_name');

// 1. Validasi Token Sesi Admin
if (!token) {
    window.location.href = '/admin/login';
}

if (adminName && document.getElementById('admin-greeting')) {
    document.getElementById('admin-greeting').innerText = `Halo, ${adminName}`;
}

// 2. LOGOUT
document.getElementById('btn-logout').addEventListener('click', async () => {
    try {
        await fetch('/api/logout', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json'
            }
        });
    } catch (e) {
        console.warn('Logout network error');
    } finally {
        localStorage.removeItem('admin_token');
        localStorage.removeItem('admin_name');
        window.location.href = '/admin/login';
    }
});

// Helper Alert Dashboard
function showDashboardAlert(type, message) {
    const alertBox = document.getElementById('dashboard-alert');
    if (!alertBox) return;
    alertBox.className = 'mb-6 p-4 rounded-xl text-sm font-medium block ' +
        (type === 'success'
            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
            : 'bg-red-50 text-red-700 border border-red-200');
    alertBox.innerHTML = message;
    setTimeout(() => {
        alertBox.classList.add('hidden');
    }, 4000);
}

// 3. STATISTIK & GRAFIK CHART.JS
let categoryChartInstance = null;

async function fetchAdminStats() {
    try {
        const response = await fetch('/api/admin/stats', {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json'
            }
        });
        if (response.status === 401) return;
        const resData = await response.json();
        const stats = resData.data;
        if (!stats) return;

        document.getElementById('stat-projects').innerText = stats.summary.total_projects ?? 0;
        document.getElementById('stat-skills').innerText = stats.summary.total_skills ?? 0;
        document.getElementById('stat-messages').innerText = stats.summary.total_messages ?? 0;

        renderCategoryChart(stats.projects_by_category || []);
    } catch (err) {
        console.warn('Gagal memuat statistik dashboard:', err);
    }
}

function renderCategoryChart(rows) {
    const canvas = document.getElementById('projects-category-chart');
    if (!canvas || typeof Chart === 'undefined') return;

    const labels = rows.map(r => r.category);
    const values = rows.map(r => r.total);

    if (categoryChartInstance) {
        categoryChartInstance.destroy();
    }

    categoryChartInstance = new Chart(canvas, {
        type: 'bar',
        data: {
            labels: labels.length ? labels : ['Belum ada data'],
            datasets: [{
                label: 'Jumlah Proyek',
                data: values.length ? values : [0],
                backgroundColor: ['#4f46e5', '#0ea5e9', '#10b981', '#f59e0b'],
                borderRadius: 8,
                maxBarThickness: 48
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { stepSize: 1 }
                }
            }
        }
    });
}

// 4. READ (TABEL PROYEK BER-PAGINATION)
let currentPage = 1;

async function fetchAdminProjects(page = 1) {
    currentPage = page;
    const tableBody = document.getElementById('projects-table-body');
    const paginationBox = document.getElementById('pagination-controls');
    if (!tableBody) return;

    try {
        const response = await fetch(`/api/admin/projects?page=${page}&per_page=10`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json'
            }
        });

        if (response.status === 401) {
            localStorage.clear();
            window.location.href = '/admin/login';
            return;
        }

        const resData = await response.json();
        const projects = resData.data || [];
        const meta = resData.meta || { current_page: 1, last_page: 1, total: projects.length };

        if (projects.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="4" class="text-center py-6 text-slate-400">Belum ada proyek. Klik tombol + Tambah Proyek Baru.</td></tr>';
            if (paginationBox) paginationBox.innerHTML = '';
            return;
        }

        tableBody.innerHTML = projects.map(proj => `
            <tr class="hover:bg-slate-50/80 transition-colors">
                <td class="py-4 px-4 font-semibold text-slate-800">${proj.title}</td>
                <td class="py-4 px-4">
                    <span class="px-2.5 py-1 text-xs rounded-md font-medium ${proj.is_featured ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-700'}">
                        ${proj.is_featured ? 'Featured' : 'Regular'}
                    </span>
                </td>
                <td class="py-4 px-4 text-xs text-slate-500 max-w-xs truncate">${proj.summary || '-'}</td>
                <td class="py-4 px-4 text-right space-x-2 whitespace-nowrap">
                    <button onclick="openEditModal(${proj.id})"
                        class="px-2.5 py-1 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 text-xs font-semibold rounded-md transition-colors">
                        Edit
                    </button>
                    <button onclick="openDeleteModal(${proj.id})"
                        class="px-2.5 py-1 bg-red-50 text-red-600 hover:bg-red-100 text-xs font-semibold rounded-md transition-colors">
                        Hapus
                    </button>
                </td>
            </tr>
        `).join('');

        if (paginationBox) {
            paginationBox.innerHTML = `
                <span>Halaman <strong>${meta.current_page}</strong> dari <strong>${meta.last_page}</strong> (Total: ${meta.total} proyek)</span>
                <div class="flex gap-2">
                    <button onclick="fetchAdminProjects(${meta.current_page - 1})" ${meta.current_page <= 1 ? 'disabled' : ''}
                        class="px-3 py-1 bg-white border border-slate-300 rounded-md hover:bg-slate-100 disabled:opacity-40">
                        ← Sebelumnya
                    </button>
                    <button onclick="fetchAdminProjects(${meta.current_page + 1})" ${meta.current_page >= meta.last_page ? 'disabled' : ''}
                        class="px-3 py-1 bg-white border border-slate-300 rounded-md hover:bg-slate-100 disabled:opacity-40">
                        Berikutnya →
                    </button>
                </div>
            `;
        }
    } catch (err) {
        console.error(err);
        tableBody.innerHTML = '<tr><td colspan="4" class="text-center py-6 text-red-500">Gagal memuat data dari server.</td></tr>';
    }
}

// 5. MODAL TAMBAH / EDIT
const projectModal = document.getElementById('project-modal');
const formProject = document.getElementById('form-project');
const modalTitle = document.getElementById('modal-title');

document.getElementById('btn-open-create-modal').addEventListener('click', () => {
    formProject.reset();
    document.getElementById('project-id').value = '';
    modalTitle.innerText = 'Tambah Proyek Baru';
    projectModal.classList.remove('hidden');
});

document.getElementById('btn-close-modal').addEventListener('click', () => {
    projectModal.classList.add('hidden');
});

window.openEditModal = async function (id) {
    try {
        const response = await fetch(`/api/admin/projects/${id}`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json'
            }
        });
        const res = await response.json();
        const p = res.data;

        document.getElementById('project-id').value = p.id;
        document.getElementById('title').value = p.title || '';
        document.getElementById('summary').value = p.summary || '';
        document.getElementById('description').value = p.description || '';
        document.getElementById('demo_url').value = p.demo_url || '';
        document.getElementById('github_url').value = p.github_url || '';
        document.getElementById('thumbnail_url').value = p.thumbnail_url || '';
        document.getElementById('is_featured').checked = Boolean(p.is_featured);

        modalTitle.innerText = 'Edit Proyek: ' + p.title;
        projectModal.classList.remove('hidden');
    } catch (e) {
        showDashboardAlert('error', 'Gagal memuat detail proyek untuk diedit.');
    }
};

// 6. CREATE / UPDATE SUBMIT
formProject.addEventListener('submit', async (e) => {
    e.preventDefault();
    const projectId = document.getElementById('project-id').value;
    const isEdit = Boolean(projectId);

    const payload = {
        title: document.getElementById('title').value,
        summary: document.getElementById('summary').value,
        description: document.getElementById('description').value,
        demo_url: document.getElementById('demo_url').value || null,
        github_url: document.getElementById('github_url').value || null,
        thumbnail_url: document.getElementById('thumbnail_url').value || null,
        is_featured: document.getElementById('is_featured').checked
    };

    const url = isEdit ? `/api/admin/projects/${projectId}` : '/api/admin/projects';
    const method = isEdit ? 'PUT' : 'POST';

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        const res = await response.json();
        if (response.ok) {
            projectModal.classList.add('hidden');
            showDashboardAlert('success', res.message || 'Data proyek berhasil disimpan!');
            fetchAdminProjects(currentPage);
            fetchAdminStats();
        } else {
            alert(res.message || 'Gagal menyimpan proyek.');
        }
    } catch (e) {
        alert('Terjadi kesalahan jaringan.');
    }
});

// 7. DELETE DENGAN KONFIRMASI MODAL
let targetDeleteId = null;
const deleteModal = document.getElementById('delete-modal');

window.openDeleteModal = function (id) {
    targetDeleteId = id;
    deleteModal.classList.remove('hidden');
};

document.getElementById('btn-cancel-delete').addEventListener('click', () => {
    deleteModal.classList.add('hidden');
    targetDeleteId = null;
});

document.getElementById('btn-confirm-delete').addEventListener('click', async () => {
    if (!targetDeleteId) return;
    try {
        const response = await fetch(`/api/admin/projects/${targetDeleteId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json'
            }
        });

        const res = await response.json();
        if (response.ok) {
            deleteModal.classList.add('hidden');
            showDashboardAlert('success', res.message || 'Proyek berhasil dihapus.');
            fetchAdminProjects(currentPage);
            fetchAdminStats();
        } else {
            alert(res.message || 'Gagal menghapus proyek.');
        }
    } catch (e) {
        alert('Gagal terhubung ke server saat menghapus.');
    } finally {
        targetDeleteId = null;
    }
});

// Inisialisasi
fetchAdminProjects();
fetchAdminStats();