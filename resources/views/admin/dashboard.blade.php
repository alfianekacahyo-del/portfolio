<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard Admin — Kelola Proyek</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>
<body class="bg-slate-50 min-h-screen">
    <!-- Navbar Atas -->
    <header class="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div class="flex items-center gap-3">
                <span class="font-bold text-slate-800 text-lg">Panel Portofolio</span>
                <span class="bg-indigo-100 text-indigo-700 text-xs px-2 py-0.5 rounded-full font-semibold">Admin</span>
            </div>
            <div class="flex items-center gap-4">
                <span id="admin-greeting" class="text-xs text-slate-600 hidden sm:inline">Halo, Admin</span>
                <button id="btn-logout"
                    class="text-xs px-3 py-1.5 bg-red-50 text-red-600 hover:bg-red-100 font-semibold rounded-lg transition-colors">
                    Keluar (Logout)
                </button>
            </div>
        </div>
    </header>

    <!-- Konten Utama -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
                <h1 class="text-2xl font-bold text-slate-800">Kelola Koleksi Proyek</h1>
                <p class="text-sm text-slate-500">Tambah, ubah, atau hapus proyek yang tampil di website publik.</p>
            </div>
            <button id="btn-open-create-modal"
                class="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-sm transition-colors">
                <span>+ Tambah Proyek Baru</span>
            </button>
        </div>

        <!-- Notifikasi Alert -->
        <div id="dashboard-alert" class="hidden mb-6 p-4 rounded-xl text-sm font-medium"></div>

        <!-- Statistik & Grafik Chart.js -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div class="space-y-4">
                <div class="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
                    <div>
                        <p class="text-xs font-semibold text-slate-500 uppercase">Total Proyek</p>
                        <h3 id="stat-projects" class="text-2xl font-bold text-slate-800 mt-1">-</h3>
                    </div>
                    <span class="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center text-sm font-bold">PRJ</span>
                </div>
                <div class="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
                    <div>
                        <p class="text-xs font-semibold text-slate-500 uppercase">Total Keahlian</p>
                        <h3 id="stat-skills" class="text-2xl font-bold text-slate-800 mt-1">-</h3>
                    </div>
                    <span class="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center text-sm font-bold">SKL</span>
                </div>
                <div class="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
                    <div>
                        <p class="text-xs font-semibold text-slate-500 uppercase">Pesan Masuk</p>
                        <h3 id="stat-messages" class="text-2xl font-bold text-slate-800 mt-1">-</h3>
                    </div>
                    <span class="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center text-sm font-bold">MSG</span>
                </div>
            </div>

            <div class="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <div class="mb-4">
                    <h2 class="text-base font-bold text-slate-800">Distribusi Proyek (Featured vs Regular)</h2>
                    <p class="text-xs text-slate-500">Dihitung langsung lewat SQL GROUP BY agar tetap ringan (Anti-OOM)</p>
                </div>
                <div class="h-56">
                    <canvas id="projects-category-chart"></canvas>
                </div>
            </div>
        </div>

        <!-- Tabel Data Proyek -->
        <div class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse text-sm">
                    <thead>
                        <tr class="bg-slate-50 border-b border-slate-200 text-slate-500 text-xs uppercase tracking-wider">
                            <th class="py-3.5 px-4">Judul Proyek</th>
                            <th class="py-3.5 px-4">Status</th>
                            <th class="py-3.5 px-4">Ringkasan</th>
                            <th class="py-3.5 px-4 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody id="projects-table-body" class="divide-y divide-slate-100">
                        <tr>
                            <td colspan="4" class="text-center py-8 text-slate-400">Memuat data proyek dari server...</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div id="pagination-controls" class="px-4 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600"></div>
        </div>
    </main>

    <!-- MODAL FORM (TAMBAH / EDIT PROYEK) -->
    <div id="project-modal" class="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-30 hidden flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 border border-slate-100 max-h-[90vh] overflow-y-auto">
            <h2 id="modal-title" class="text-xl font-bold text-slate-800 mb-4">Tambah Proyek Baru</h2>
            <form id="form-project" class="space-y-4">
                <input type="hidden" id="project-id">
                <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Judul Proyek *</label>
                    <input type="text" id="title" required
                        class="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                </div>
                <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Ringkasan Singkat *</label>
                    <input type="text" id="summary" required placeholder="Contoh: Website toko online berbasis Laravel & Tailwind"
                        class="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                </div>
                <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Deskripsi Lengkap *</label>
                    <textarea id="description" rows="3" required
                        class="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"></textarea>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">URL Link Demo</label>
                        <input type="url" id="demo_url" placeholder="https://..."
                            class="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">URL Link GitHub</label>
                        <input type="url" id="github_url" placeholder="https://github.com/..."
                            class="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                    </div>
                </div>
                <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">URL Gambar Thumbnail</label>
                    <input type="url" id="thumbnail_url" placeholder="https://placehold.co/640x360"
                        class="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                </div>
                <label class="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                    <input type="checkbox" id="is_featured" class="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500">
                    <span>Tandai sebagai Proyek Unggulan (Featured)</span>
                </label>

                <div class="flex justify-end gap-3 pt-4 border-t border-slate-100">
                    <button type="button" id="btn-close-modal"
                        class="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium">Batal</button>
                    <button type="submit" id="btn-save-project"
                        class="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold shadow-sm">Simpan Proyek</button>
                </div>
            </form>
        </div>
    </div>

    <!-- MODAL KONFIRMASI HAPUS -->
    <div id="delete-modal" class="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 hidden flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 border border-slate-100 text-center">
            <div class="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-xl">
                !
            </div>
            <h3 class="text-lg font-bold text-slate-800 mb-2">Konfirmasi Hapus</h3>
            <p class="text-xs text-slate-500 mb-6">Apakah Anda yakin ingin menghapus proyek ini? Tindakan ini tidak dapat dibatalkan.</p>
            <div class="flex justify-center gap-3">
                <button type="button" id="btn-cancel-delete"
                    class="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-xs font-semibold">Batal</button>
                <button type="button" id="btn-confirm-delete"
                    class="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-semibold shadow-sm">Ya, Hapus Sekarang</button>
            </div>
        </div>
    </div>

    <script src="{{ asset('js/admin.js') }}"></script>
</body>
</html>