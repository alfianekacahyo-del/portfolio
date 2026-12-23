<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>{{ config('app.name', 'Portofolio Web') }} - Laravel</title>

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600,700" rel="stylesheet" />

        <style>
            * {
                box-sizing: border-box;
                margin: 0;
                padding: 0;
            }
            body {
                font-family: 'Instrument Sans', sans-serif;
                background-color: #f8fafc;
                color: #0f172a;
                min-height: 100vh;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 24px;
            }
            .card {
                background: #ffffff;
                max-width: 680px;
                width: 100%;
                padding: 40px;
                border-radius: 16px;
                box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
                border: 1px solid #e2e8f0;
            }
            .badge {
                display: inline-block;
                background: #dbeafe;
                color: #1e40af;
                font-size: 13px;
                font-weight: 600;
                padding: 6px 12px;
                border-radius: 9999px;
                margin-bottom: 16px;
            }
            h1 {
                font-size: 28px;
                font-weight: 700;
                color: #0f172a;
                margin-bottom: 12px;
            }
            p {
                color: #475569;
                line-height: 1.6;
                margin-bottom: 24px;
            }
            .info-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
                gap: 16px;
                margin-bottom: 24px;
            }
            .info-box {
                background: #f1f5f9;
                padding: 16px;
                border-radius: 10px;
            }
            .info-box span {
                display: block;
                font-size: 12px;
                color: #64748b;
                margin-bottom: 4px;
            }
            .info-box strong {
                font-size: 15px;
                color: #0f172a;
            }
            .links a {
                display: inline-block;
                margin-right: 12px;
                color: #1e40af;
                font-weight: 600;
                font-size: 14px;
                text-decoration: none;
            }
            .links a:hover {
                text-decoration: underline;
            }
        </style>
    </head>
    <body>
        <main class="card">
            <div class="badge">Latihan 5a · RESTful API GET Endpoints</div>
            <h1>Backend Laravel Berhasil Berjalan</h1>
            <p>
                Halaman ini menandakan bahwa proyek Laravel pada studi kasus
                <strong>Website Portofolio Mahasiswa</strong> telah aktif dan siap
                dikembangkan ke tahap integrasi Frontend.
            </p>

            <div class="info-grid">
                <div class="info-box">
                    <span>Versi Laravel</span>
                    <strong>{{ app()->version() }}</strong>
                </div>
                <div class="info-box">
                    <span>Versi PHP</span>
                    <strong>{{ PHP_VERSION }}</strong>
                </div>
                <div class="info-box">
                    <span>Database Aktif</span>
                    <strong>{{ DB::connection()->getDatabaseName() }}</strong>
                </div>
            </div>

            <div class="links">
                <a href="https://laravel.com/docs" target="_blank">Dokumentasi Laravel →</a>
                <a href="http://localhost/phpmyadmin" target="_blank">Buka phpMyAdmin →</a>
            </div>
        </main>

        <!-- Panel Status API Bukti Pengerjaan Latihan 5a -->
        <div style="position:fixed; bottom:20px; right:20px; background:#0f172a; color:#f1f5f9; padding:20px 24px; border-radius:12px; font-family:monospace; box-shadow:0 4px 24px rgba(0,0,0,0.4); max-width:340px; font-size:13px; line-height:1.7; z-index:9999;">
            <div style="color:#38bdf8; font-weight:bold; font-size:14px; margin-bottom:8px;">
                API Status — Latihan 5a
            </div>
            <div><strong>Alfian Eka Cahyo</strong></div>
            <div>NPM: <strong>24312006</strong></div>
            <div>Laravel: <strong>{{ app()->version() }}</strong></div>
            <hr style="border-color:#334155; margin:10px 0;">
            <div style="color:#86efac; font-size:12px; font-weight:bold; margin-bottom:4px;">ENDPOINT AKTIF:</div>
            @foreach([
                '/api/portfolio/profile',
                '/api/portfolio/skills',
                '/api/portfolio/projects',
                '/api/portfolio/experiences',
                '/api/portfolio/certificates',
            ] as $endpoint)
                <div>
                    <span style="color:#fbbf24;">GET</span>
                    <a href="{{ url($endpoint) }}" target="_blank" style="color:#93c5fd; text-decoration:none;">{{ $endpoint }}</a>
                </div>
            @endforeach
        </div>
    </body>
</html>