<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Message;
use App\Models\Project;
use App\Models\Skill;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;

class AdminProjectController extends Controller
{
    public function index(Request $request)
    {
        $perPage = min((int) $request->get('per_page', 10), 20);
        $projects = Project::select(['id', 'title', 'summary', 'is_featured', 'demo_url', 'github_url', 'created_at'])
            ->orderBy('created_at', 'desc')
            ->paginate($perPage);

        return response()->json([
            'status' => 'success',
            'data' => $projects->items(),
            'meta' => [
                'current_page' => $projects->currentPage(),
                'last_page' => $projects->lastPage(),
                'per_page' => $projects->perPage(),
                'total' => $projects->total(),
            ]
        ], 200);
    }

    public function stats()
    {
        // SQL Agregasi langsung di database (Anti-OOM)
        $byStatus = Project::selectRaw("CASE WHEN is_featured = 1 THEN 'Featured' ELSE 'Regular' END as category, COUNT(*) as total")
            ->groupBy('is_featured')
            ->orderByDesc('total')
            ->get();

        return response()->json([
            'status' => 'success',
            'data' => [
                'summary' => [
                    'total_projects' => Project::count(),
                    'total_skills' => Skill::count(),
                    'total_messages' => Message::count(),
                ],
                'projects_by_category' => $byStatus,
            ]
        ], 200);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:150',
            'summary' => 'required|string|max:255',
            'description' => 'required|string|min:10',
            'is_featured' => 'boolean',
            'thumbnail_url' => 'nullable|url',
            'demo_url' => 'nullable|url',
            'github_url' => 'nullable|url',
        ]);

        $validated['slug'] = Str::slug($validated['title']) . '-' . time();
        $validated['is_featured'] = $request->boolean('is_featured');

        $project = Project::create($validated);
        Cache::forget('portfolio_projects_public');

        return response()->json([
            'status' => 'success',
            'message' => 'Proyek baru berhasil ditambahkan ke portofolio!',
            'data' => $project,
        ], 201);
    }

    public function show($id)
    {
        $project = Project::find($id);
        if (!$project) {
            return response()->json(['status' => 'error', 'message' => 'Data proyek tidak ditemukan.'], 404);
        }
        return response()->json(['status' => 'success', 'data' => $project], 200);
    }

    public function update(Request $request, $id)
    {
        $project = Project::find($id);
        if (!$project) {
            return response()->json(['status' => 'error', 'message' => 'Data proyek tidak ditemukan.'], 404);
        }

        $validated = $request->validate([
            'title' => 'required|string|max:150',
            'summary' => 'required|string|max:255',
            'description' => 'required|string|min:10',
            'is_featured' => 'boolean',
            'thumbnail_url' => 'nullable|url',
            'demo_url' => 'nullable|url',
            'github_url' => 'nullable|url',
        ]);

        $validated['is_featured'] = $request->boolean('is_featured');
        $project->update($validated);
        Cache::forget('portfolio_projects_public');

        return response()->json([
            'status' => 'success',
            'message' => 'Data proyek berhasil diperbarui!',
            'data' => $project,
        ], 200);
    }

    public function destroy($id)
    {
        $project = Project::find($id);
        if (!$project) {
            return response()->json(['status' => 'error', 'message' => 'Data proyek tidak ditemukan.'], 404);
        }

        $title = $project->title;
        $project->delete();
        Cache::forget('portfolio_projects_public');

        return response()->json([
            'status' => 'success',
            'message' => "Proyek '{$title}' berhasil dihapus dari sistem."
        ], 200);
    }
}