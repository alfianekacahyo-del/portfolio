<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Akun Admin Default untuk Testing & Penilaian
        User::firstOrCreate(
            ['email' => 'admin@demo.com'],
            [
                'name' => 'Administrator Portofolio',
                'password' => Hash::make('password123'),
            ]
        );

        // Seeder Portofolio dari latihan sebelumnya
        $this->call([
            PortfolioSeeder::class,
        ]);
    }
}