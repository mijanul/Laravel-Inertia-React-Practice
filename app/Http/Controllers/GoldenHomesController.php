<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\GoldenHomes;

class GoldenHomesController extends Controller
{
    public function index()
    {
        return Inertia::render('GoldenHomes/Index', [
            'goldenHomes' => GoldenHomes::limit(15000)->get()
        ]);
    }

    public function create()
    {
        return Inertia::render('GoldenHomes/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'location' => 'required|string|max:255',
            'price' => 'required|numeric',
        ]);

        GoldenHomes::create($validated);

        return redirect()->route('golden-homes.index');
    }

    public function edit(GoldenHomes $goldenHome)
    {
        return Inertia::render('GoldenHomes/Edit', [
            'goldenHome' => $goldenHome
        ]);
    }

    public function update(Request $request, GoldenHomes $goldenHome)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'location' => 'required|string|max:255',
            'price' => 'required|numeric',
        ]);

        $goldenHome->update($validated);

        return redirect()->route('golden-homes.index');
    }

    public function destroy(GoldenHomes $goldenHome)
    {
        $goldenHome->delete();

        return redirect()->route('golden-homes.index');
    }
}
