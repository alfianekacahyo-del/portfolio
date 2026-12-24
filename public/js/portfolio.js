/**
 * PORTFOLIO FETCH ENGINE - Latihan 6
 * Terintegrasi penuh dengan API Laravel portofolio-web
 */

const API_BASE_URL = '/api/portfolio';
const GITHUB_USERNAME = 'alfianekacahyo-del';

let allProjectsData = [];
let skillsChartInstance = null;

// --- HELPER: Loading Skeleton ---
function renderSkeleton(containerId, count = 3, cardType = 'project') {
    const container = document.getElementById(containerId);
    if (!container) return;

    let html = '';
    for (let i = 0; i < count; i++) {
        if (cardType === 'skill') {
            html += `
                <div class="animate-pulse bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-3">
                    <div class="rounded-full bg-slate-200 h-10 w-10"></div>
                    <div class="flex-1 space-y-2">
                        <div class="h-4 bg-slate-200 rounded w-3/4"></div>
                        <div class="h-3 bg-slate-100 rounded w-1/2"></div>
                    </div>
                </div>`;
        } else {
            html += `
                <div class="animate-pulse bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                    <div class="bg-slate-200 h-44 w-full"></div>
                    <div class="p-5 space-y-3">
                        <div class="h-5 bg-slate-200 rounded w-2/3"></div>
                        <div class="h-3 bg-slate-100 rounded w-full"></div>
                        <div class="h-3 bg-slate-100 rounded w-4/5"></div>
                        <div class="pt-2 flex gap-2">
                            <div class="h-6 bg-slate-200 rounded-full w-14"></div>
                            <div class="h-6 bg-slate-200 rounded-full w-16"></div>
                        </div>
                    </div>
                </div>`;
        }
    }
    container.innerHTML = html;
}

// --- 1. FETCH SKILLS ---
async function loadSkills() {
    const container = document.getElementById('skills-container');
    if (!container) return;

    renderSkeleton('skills-container', 6, 'skill');

    try {
        const response = await fetch(`${API_BASE_URL}/skills`, {
            headers: { 'Accept': 'application/json' }
        });
        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

        const result = await response.json();
        const skills = result.data || [];

        if (skills.length === 0) {
            container.innerHTML = `<p class="col-span-full text-center text-slate-500 py-6">Belum ada keahlian di database.</p>`;
            return;
        }

        container.innerHTML = skills.map(skill => `
            <div class="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 flex items-center space-x-3 group">
                <div class="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-lg group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    ${skill.name ? skill.name.charAt(0).toUpperCase() : '?'}
                </div>
                <div>
                    <h3 class="font-semibold text-slate-800 text-sm sm:text-base">${skill.name}</h3>
                    <span class="inline-block px-2 py-0.5 text-xs rounded-full font-medium ${
                        skill.level === 'Advanced' ? 'bg-indigo-100 text-indigo-700' : 'bg-blue-100 text-blue-700'
                    }">
                        ${skill.level || 'Intermediate'}
                    </span>
                </div>
            </div>
        `).join('');

        renderSkillsChart(skills);
    } catch (error) {
        console.error('Gagal memuat skills:', error);
        container.innerHTML = `<div class="col-span-full bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg text-center text-sm">Gagal memuat data keahlian. Pastikan server Laravel aktif.</div>`;
    }
}

// --- BONUS: CHART.JS ---
function renderSkillsChart(skills) {
    const canvas = document.getElementById('skills-chart');
    if (!canvas || typeof Chart === 'undefined' || skills.length === 0) return;

    const grouped = {};
    skills.forEach(s => {
        const label = s.category || 'Lainnya';
        grouped[label] = (grouped[label] || 0) + 1;
    });

    if (skillsChartInstance) skillsChartInstance.destroy();

    skillsChartInstance = new Chart(canvas, {
        type: 'doughnut',
        data: {
            labels: Object.keys(grouped),
            datasets: [{
                data: Object.values(grouped),
                backgroundColor: ['#4f46e5', '#0ea5e9', '#10b981', '#f59e0b', '#ec4899'],
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } }
            }
        }
    });
}

// --- 2. FETCH PROJECTS & DEBOUNCED SEARCH ---
async function loadProjects() {
    const container = document.getElementById('projects-container');
    if (!container) return;

    renderSkeleton('projects-container', 3, 'project');

    try {
        const response = await fetch(`${API_BASE_URL}/projects`, {
            headers: { 'Accept': 'application/json' }
        });
        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

        const result = await response.json();
        allProjectsData = result.data || [];
        renderProjectCards(allProjectsData);
    } catch (error) {
        console.error('Gagal memuat projects:', error);
        container.innerHTML = `<div class="col-span-full bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg text-center text-sm">Gagal memuat daftar proyek dari API.</div>`;
    }
}

function renderProjectCards(projects) {
    const container = document.getElementById('projects-container');
    if (!container) return;

    if (projects.length === 0) {
        container.innerHTML = `
            <div class="col-span-full text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
                <p class="text-slate-500 font-medium">Tidak ada proyek yang sesuai dengan kriteria pencarian.</p>
            </div>`;
        return;
    }

    const fallbackImg = 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80';

    container.innerHTML = projects.map(project => {
        const skills = Array.isArray(project.skills) ? project.skills : [];
        const imgUrl = project.thumbnail_url || fallbackImg;

        return `
            <div class="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col group">
                <div class="relative overflow-hidden h-48 bg-slate-100">
                    <img src="${imgUrl}" alt="${project.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onerror="this.src='${fallbackImg}'">
                    ${project.is_featured ? `<div class="absolute top-3 right-3 bg-indigo-600 text-white px-2.5 py-1 rounded-md text-xs font-semibold shadow-sm">Featured</div>` : ''}
                </div>
                <div class="p-6 flex-1 flex flex-col justify-between">
                    <div>
                        <h3 class="text-lg font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">${project.title}</h3>
                        <p class="text-slate-600 text-sm line-clamp-3 mb-4 leading-relaxed">${project.summary || project.description || ''}</p>
                    </div>
                    <div>
                        <div class="flex flex-wrap gap-1.5 mb-5">
                            ${skills.map(s => `<span class="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded-md font-medium">${s.name}</span>`).join('')}
                        </div>
                        <div class="flex items-center gap-3 pt-3 border-t border-slate-100">
                            ${project.demo_url ? `<a href="${project.demo_url}" target="_blank" rel="noopener noreferrer" class="flex-1 text-center py-2 px-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg transition-colors">Lihat Demo</a>` : ''}
                            ${project.github_url ? `<a href="${project.github_url}" target="_blank" rel="noopener noreferrer" class="py-2 px-3 border border-slate-200 hover:border-slate-400 rounded-lg text-slate-600 hover:text-slate-900 transition-colors text-xs font-semibold">GitHub</a>` : ''}
                        </div>
                    </div>
                </div>
            </div>`;
    }).join('');
}

function debounce(func, wait = 350) {
    let timeout;
    return function executedFunction(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
}

// --- 3. FETCH CERTIFICATES ---
async function loadCertificates() {
    const container = document.getElementById('certificates-container');
    if (!container) return;

    renderSkeleton('certificates-container', 3, 'project');

    try {
        const response = await fetch(`${API_BASE_URL}/certificates`, {
            headers: { 'Accept': 'application/json' }
        });
        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

        const result = await response.json();
        const certs = result.data || [];

        if (certs.length === 0) {
            container.innerHTML = `<p class="col-span-full text-center text-slate-500 py-6">Belum ada sertifikat.</p>`;
            return;
        }

        container.innerHTML = certs.map(cert => `
            <div class="bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div class="flex items-start justify-between gap-3 mb-2">
                    <h3 class="font-bold text-slate-800">${cert.title}</h3>
                    <span class="text-xs px-2 py-1 bg-amber-50 text-amber-700 font-semibold rounded whitespace-nowrap">${cert.issued_date || 'Terverifikasi'}</span>
                </div>
                <p class="text-sm text-slate-600 mb-3">${cert.issuer}</p>
                ${cert.credential_url ? `<a href="${cert.credential_url}" target="_blank" rel="noopener noreferrer" class="text-xs text-indigo-600 hover:text-indigo-800 font-semibold inline-flex items-center gap-1">Lihat Kredensial →</a>` : ''}
            </div>
        `).join('');
    } catch (error) {
        console.error('Gagal memuat sertifikat:', error);
        container.innerHTML = `<p class="col-span-full text-center text-red-500 py-4 text-sm">Gagal memuat data sertifikat.</p>`;
    }
}

// --- 4. POST CONTACT FORM ---
function showToast(type, message) {
    const toast = document.getElementById('toast-notification');
    if (!toast) return;

    toast.className = 'mb-6 p-4 rounded-xl text-sm font-medium transition-all duration-300 block';
    if (type === 'success') {
        toast.classList.add('bg-emerald-50', 'text-emerald-700', 'border', 'border-emerald-200');
        toast.innerHTML = `<strong>Berhasil!</strong> ${message}`;
    } else {
        toast.classList.add('bg-rose-50', 'text-rose-700', 'border', 'border-rose-200');
        toast.innerHTML = `<strong>Pemberitahuan:</strong> ${message}`;
    }
    toast.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function displayValidationErrors(errors) {
    for (const [field, messages] of Object.entries(errors)) {
        const errorElement = document.getElementById(`error-${field}`);
        const inputElement = document.getElementById(field);
        if (errorElement) {
            errorElement.innerText = messages[0];
            errorElement.classList.remove('hidden');
        }
        if (inputElement) {
            inputElement.classList.add('border-red-500');
        }
    }
}

function resetFormErrors() {
    document.querySelectorAll('[id^="error-"]').forEach(el => {
        el.innerText = '';
        el.classList.add('hidden');
    });
    document.querySelectorAll('#contact-form input, #contact-form textarea').forEach(input => {
        input.classList.remove('border-red-500');
    });
    const toast = document.getElementById('toast-notification');
    if (toast) toast.classList.add('hidden');
}

function setSubmitLoading(isLoading) {
    const btn = document.getElementById('btn-submit-message');
    const text = document.getElementById('btn-text');
    const spinner = document.getElementById('btn-spinner');
    if (!btn) return;

    btn.disabled = isLoading;
    if (text) text.innerText = isLoading ? 'Mengirim Pesan...' : 'Kirim Pesan Sekarang';
    if (spinner) spinner.classList.toggle('hidden', !isLoading);
}

// --- 5. GITHUB REST API ---
async function loadGitHubStats(username = GITHUB_USERNAME) {
    const container = document.getElementById('github-stats-container');
    if (!container) return;

    try {
        const response = await fetch(`https://api.github.com/users/${username}`);
        if (!response.ok) return;
        const data = await response.json();

        container.innerHTML = `
            <a href="${data.html_url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-3 bg-slate-900 text-white px-4 py-2 rounded-xl hover:bg-slate-800 transition-colors shadow-sm text-xs sm:text-sm">
                <img src="${data.avatar_url}" alt="GitHub Avatar" class="w-6 h-6 rounded-full border border-slate-700">
                <div class="flex items-center gap-2">
                    <span class="font-semibold">@${data.login}</span>
                    <span class="text-slate-400">·</span>
                    <span class="text-slate-300">${data.public_repos} Repositori</span>
                    <span class="text-slate-400">·</span>
                    <span class="text-slate-300">${data.followers} Followers</span>
                </div>
            </a>`;
    } catch (e) {
        console.warn('Gagal memuat GitHub Stats:', e);
    }
}

// --- INISIALISASI ---
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio Fetch Engine Loaded');
    loadSkills();
    loadProjects();
    loadCertificates();
    loadGitHubStats();

    const searchInput = document.getElementById('search-project');
    if (searchInput) {
        searchInput.addEventListener('input', debounce((e) => {
            const keyword = e.target.value.toLowerCase().trim();
            const filtered = allProjectsData.filter(proj => {
                const matchTitle = (proj.title || '').toLowerCase().includes(keyword);
                const matchDesc = (proj.summary || proj.description || '').toLowerCase().includes(keyword);
                const matchSkills = JSON.stringify(proj.skills || []).toLowerCase().includes(keyword);
                return matchTitle || matchDesc || matchSkills;
            });
            renderProjectCards(filtered);
        }, 350));
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async function (e) {
            e.preventDefault();
            resetFormErrors();
            setSubmitLoading(true);

            const payload = {
                sender_name: document.getElementById('sender_name').value.trim(),
                sender_email: document.getElementById('sender_email').value.trim(),
                subject: document.getElementById('subject').value.trim(),
                body: document.getElementById('body').value.trim()
            };

            try {
                const response = await fetch(`${API_BASE_URL}/messages`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });

                const result = await response.json();

                if (response.status === 201 || response.ok) {
                    showToast('success', result.message || 'Pesan Anda berhasil terkirim!');
                    contactForm.reset();
                } else if (response.status === 422) {
                    displayValidationErrors(result.errors || {});
                    showToast('error', 'Mohon periksa kembali kolom formulir yang bertanda merah.');
                } else if (response.status === 429) {
                    showToast('error', 'Terlalu banyak pesan dikirim dalam waktu singkat. Mohon tunggu 1 menit.');
                } else {
                    showToast('error', result.message || 'Terjadi kesalahan pada server.');
                }
            } catch (error) {
                console.error('Fetch error:', error);
                showToast('error', 'Gagal terhubung ke server. Periksa server backend Laravel.');
            } finally {
                setSubmitLoading(false);
            }
        });
    }
});