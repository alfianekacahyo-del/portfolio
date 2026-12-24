<?php

use App\Http\Controllers\Api\AdminProjectController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PortfolioController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| 1. RUTE PUBLIK (Dapat diakses tanpa token)
|--------------------------------------------------------------------------
*/
Route::prefix('portfolio')->group(function () {
    Route::get('/profile', [PortfolioController::class, 'profile']);
    Route::get('/skills', [PortfolioController::class, 'skills']);
    Route::get('/projects', [PortfolioController::class, 'projects']);
    Route::get('/projects/{slug}', [PortfolioController::class, 'projectDetail']);
    Route::get('/experiences', [PortfolioController::class, 'experiences']);
    Route::get('/certificates', [PortfolioController::class, 'certificates']);

    // Endpoint POST dengan Rate Limiting: maksimal 5 request per 1 menit per IP
    Route::post('/messages', [PortfolioController::class, 'storeMessage'])
        ->middleware('throttle:5,1');
});

// Route Login Admin (diproteksi throttle:5,1 anti brute-force)
Route::post('/login', [AuthController::class, 'login'])
    ->middleware('throttle:5,1');

/*
|--------------------------------------------------------------------------
| 2. RUTE TERPROTEKSI (Wajib Header Authorization: Bearer <token>)
|--------------------------------------------------------------------------
*/
Route::middleware('auth:sanctum')->group(function () {
    // Sesi User
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // Statistik Dashboard & Grafik Chart.js
    Route::get('/admin/stats', [AdminProjectController::class, 'stats']);

    // Operasi CRUD Proyek Admin
    Route::get('/admin/projects', [AdminProjectController::class, 'index']);
    Route::post('/admin/projects', [AdminProjectController::class, 'store']);
    Route::get('/admin/projects/{id}', [AdminProjectController::class, 'show']);
    Route::put('/admin/projects/{id}', [AdminProjectController::class, 'update']);
    Route::delete('/admin/projects/{id}', [AdminProjectController::class, 'destroy']);
});