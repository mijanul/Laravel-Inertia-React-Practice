<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\GoldenHomes;
use Termwind\Components\Li;

class GoldenHomesController extends Controller
{
    public function index(Request $request)
    {

        $limit = $request->get('limit', 10);
        $search = $request->get('search', '');
        $sortBy = $request->get('sortBy', 'id');
        $sortOrder = $request->get('sortOrder', 'desc');
        $page = $request->get('page', 1);

        $query = GoldenHomes::query();

        if (!empty($search)) {
            $query->where(function ($q) use ($search) {
                $q->where('ghc_name', 'like', "%{$search}%")
                    ->orWhere('ghc_mobile', 'like', "%{$search}%");
            });
        }

        $query->orderBy($sortBy, $sortOrder);

        $totalCount = $query->count();

        $offset = ($page - 1) * $limit;

        $data = $query->offset($offset)->limit($limit)->get();

        return Inertia::render('GoldenHomes/Index', [
            'data' => $data,
            'totalCount' => $totalCount,
            'filters' => [
                'search' => $search,
                'limit' => $limit,
                'sortBy' => $sortBy,
                'sortOrder' => $sortOrder,
                'page' => $page,
            ],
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
