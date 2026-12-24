<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Alfian Eka Cahyo — Website Portofolio</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-50 text-slate-800 antialiased">

    <!-- Hero -->
    <header class="bg-white border-b border-slate-200 py-14">
        <div class="max-w-5xl mx-auto px-4 text-center">
            <span class="inline-block bg-indigo-50 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                Latihan 6 · Integrasi Asynchronous Fetch API
            </span>
            <h1 class="text-4xl font-extrabold text-slate-900 mb-2">Alfian Eka Cahyo</h1>
            <p class="text-slate-600 text-base">Informatics Student | Aspiring Web Developer · NPM 24312006</p>
            <div id="github-stats-container" class="mt-6 flex items-center justify-center gap-4"></div>
        </div>
    </header>

    <!-- Skills + Chart.js -->
    <section id="skills" class="py-14">
        <div class="max-w-6xl mx-auto px-4">
            <h2 class="text-2xl font-bold text-slate-800 text-center mb-8">Keahlian & Teknologi</h2>
            <div id="skills-container" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"></div>

            <div class="max-w-xs mx-auto mt-10 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                <h3 class="text-sm font-bold text-slate-700 text-center mb-3">Sebaran Bidang Keahlian</h3>
                <canvas id="skills-chart"></canvas>
            </div>
        </div>
    </section>

    <!-- Projects + Search -->
    <section id="projects" class="py-14 bg-white border-y border-slate-200">
        <div class="max-w-6xl mx-auto px-4">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
                <h2 class="text-2xl font-bold text-slate-800">Koleksi Proyek</h2>
                <input type="text" id="search-project" placeholder="Cari nama proyek atau teknologi..."
                    class="px-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none w-full sm:w-72">
            </div>
            <div id="projects-container" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"></div>
        </div>
    </section>

    <!-- Certificates -->
    <section id="certificates" class="py-14">
        <div class="max-w-6xl mx-auto px-4">
            <h2 class="text-2xl font-bold text-slate-800 text-center mb-8">Sertifikasi & Penghargaan</h2>
            <div id="certificates-container" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"></div>
        </div>
    </section>

    <!-- Contact Form -->
    <section id="contact" class="py-14 bg-white border-t border-slate-200">
        <div class="max-w-xl mx-auto px-4">
            <h2 class="text-2xl font-bold text-slate-800 text-center mb-2">Hubungi Saya</h2>
            <p class="text-slate-600 text-center text-sm mb-8">Punya tawaran proyek atau ingin berdiskusi? Tinggalkan pesan di bawah ini.</p>

            <div id="toast-notification" class="hidden mb-6 p-4 rounded-xl text-sm font-medium transition-all duration-300"></div>

            <form id="contact-form" class="space-y-5">
                <div>
                    <label for="sender_name" class="block text-sm font-semibold text-slate-700 mb-1">Nama Lengkap *</label>
                    <input type="text" id="sender_name" name="sender_name" placeholder="Contoh: Budi Pratama"
                        class="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                    <p id="error-sender_name" class="text-xs text-red-500 mt-1 hidden"></p>
                </div>

                <div>
                    <label for="sender_email" class="block text-sm font-semibold text-slate-700 mb-1">Alamat Email *</label>
                    <input type="email" id="sender_email" name="sender_email" placeholder="budi@example.com"
                        class="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                    <p id="error-sender_email" class="text-xs text-red-500 mt-1 hidden"></p>
                </div>

                <div>
                    <label for="subject" class="block text-sm font-semibold text-slate-700 mb-1">Subjek / Topik *</label>
                    <input type="text" id="subject" name="subject" placeholder="Contoh: Tawaran Proyek Web Freelance"
                        class="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                    <p id="error-subject" class="text-xs text-red-500 mt-1 hidden"></p>
                </div>

                <div>
                    <label for="body" class="block text-sm font-semibold text-slate-700 mb-1">Isi Pesan *</label>
                    <textarea id="body" name="body" rows="4" placeholder="Tuliskan detail pesan atau pertanyaanmu di sini..."
                        class="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"></textarea>
                    <p id="error-body" class="text-xs text-red-500 mt-1 hidden"></p>
                </div>

                <button type="submit" id="btn-submit-message"
                    class="w-full py-3 px-6 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 disabled:bg-indigo-400 disabled:cursor-not-allowed">
                    <span id="btn-text">Kirim Pesan Sekarang</span>
                    <svg id="btn-spinner" class="animate-spin h-5 w-5 text-white hidden" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                    </svg>
                </button>
            </form>
        </div>
    </section>

    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script src="{{ asset('js/portfolio.js') }}"></script>
</body>
</html>