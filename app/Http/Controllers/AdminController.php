<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Tag;
use App\Models\SiteSetting;
use Inertia\Inertia;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    /**
     * Display the admin dashboard.
     */
    public function index()
    {
        $stats = [
            'total_products' => Product::count(),
            'published_products' => Product::where('status', 'published')->count(),
            'draft_products' => Product::where('status', 'draft')->count(),
            'total_tags' => Tag::count(),
        ];
        
        $recent_products = Product::with('tags')
            ->latest()
            ->limit(5)
            ->get();
        
        return Inertia::render('admin/dashboard', [
            'stats' => $stats,
            'recent_products' => $recent_products
        ]);
    }

    /**
     * Show the settings page.
     */
    public function show()
    {
        $settings = SiteSetting::all()->keyBy('key');
        
        return Inertia::render('admin/settings', [
            'settings' => $settings
        ]);
    }

    /**
     * Update site settings.
     */
    public function update(Request $request)
    {
        $settings = $request->all();
        
        foreach ($settings as $key => $value) {
            SiteSetting::set($key, $value);
        }

        return redirect()->route('admin.show')
            ->with('success', 'Settings updated successfully.');
    }
}