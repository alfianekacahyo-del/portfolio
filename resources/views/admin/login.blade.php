<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login Administrator — Panel Portofolio</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-100 min-h-screen flex items-center justify-center p-4">
    <div class="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
        <div class="text-center mb-8">
            <div class="w-12 h-12 bg-indigo-600 text-white rounded-xl flex items-center justify-center mx-auto mb-3 font-bold text-xl shadow-md">
                A
            </div>
            <h1 class="text-2xl font-bold text-slate-800">Login Administrator</h1>
            <p class="text-slate-500 text-sm mt-1">Masukkan kredensial admin untuk mengelola portofolio</p>
        </div>

        <div id="login-error" class="hidden mb-4 p-3.5 bg-red-50 border border-red-200 text-red-600 text-xs rounded-lg font-medium"></div>

        <form id="form-login" class="space-y-5">
            <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">Email Administrator</label>
                <input type="email" id="email" required
                    class="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    placeholder="admin@demo.com">
            </div>
            <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1">Kata Sandi</label>
                <input type="password" id="password" required
                    class="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    placeholder="••••••••">
            </div>
            <button type="submit" id="btn-login"
                class="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md transition-all duration-200 text-sm">
                Masuk ke Dashboard
            </button>
        </form>

        <div class="mt-6 text-center">
            <a href="/" class="text-xs text-slate-500 hover:text-indigo-600">← Kembali ke Halaman Utama Portofolio</a>
        </div>
    </div>

    <script>
        if (localStorage.getItem('admin_token')) {
            window.location.href = '/admin/dashboard';
        }

        const formLogin = document.getElementById('form-login');
        const loginError = document.getElementById('login-error');
        const btnLogin = document.getElementById('btn-login');

        formLogin.addEventListener('submit', async (e) => {
            e.preventDefault();
            loginError.classList.add('hidden');
            btnLogin.disabled = true;
            btnLogin.innerText = 'Memverifikasi...';

            try {
                const response = await fetch('/api/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        email: document.getElementById('email').value,
                        password: document.getElementById('password').value
                    })
                });

                const data = await response.json();

                if (response.ok && data.status === 'success') {
                    localStorage.setItem('admin_token', data.data.token);
                    localStorage.setItem('admin_name', data.data.user.name);
                    window.location.href = '/admin/dashboard';
                } else if (response.status === 429) {
                    loginError.innerText = 'Terlalu banyak percobaan login. Silakan tunggu 1 menit demi keamanan akun.';
                    loginError.classList.remove('hidden');
                } else {
                    loginError.innerText = data.message || 'Login gagal. Periksa kembali email dan kata sandi.';
                    loginError.classList.remove('hidden');
                }
            } catch (err) {
                loginError.innerText = 'Gagal terhubung ke server backend.';
                loginError.classList.remove('hidden');
            } finally {
                btnLogin.disabled = false;
                btnLogin.innerText = 'Masuk ke Dashboard';
            }
        });
    </script>
</body>
</html>