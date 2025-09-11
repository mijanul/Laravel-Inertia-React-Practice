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
        $sortOrder = $request->get('sortOrder', 'asc');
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
            'ghc_name' => 'required|string|max:100',
            'ghc_mobile' => 'required|digits:10',
            'distributor_name' => 'required|string',
            'distributor_id' => 'required|string',
            'mapped_aso_name' => 'nullable|string',
            'mapped_aso_mobile' => 'nullable|string',
            'ghc_state' => 'required|string',
            'ghc_district' => 'required|string',
            'ghc_taluka' => 'required|string',
            'ghc_address' => 'required|string',
            'ghc_pincode' => 'required|digits:6',
            'dealer_name' => 'required|string',
            'dealer_id' => 'required|string',
            'dealer_mobile' => 'required|string',
            'ghc_creation_month' => 'required|string',
            'ghc_date' => 'required|string',
            'quantity_in_mt' => 'nullable|string',
            'ghc_quantity' => 'nullable|string',
            'expected_felicitation_date' => 'required|string',
            'actual_felicitation_date' => 'required|string',
            'image_url' => 'nullable|string',
            'zone' => 'required|string',
            'status' => 'required|string',
            'created' => 'required|string',
            'updated' => 'nullable|string',
            'first_purchase_date' => 'required|string',
            'created_date_time' => 'nullable|string',
            'updated_date_time' => 'nullable|string',
        ]);

        // Set timestamps if not provided
        if (!isset($validated['created_date_time'])) {
            $validated['created_date_time'] = now();
        }
        if (!isset($validated['updated_date_time'])) {
            $validated['updated_date_time'] = now();
        }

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
            'ghc_name' => 'required|string|max:100',
            'ghc_mobile' => 'required|digits:10',
            'distributor_name' => 'required|string',
            'distributor_id' => 'required|string',
            'mapped_aso_name' => 'nullable|string',
            'mapped_aso_mobile' => 'nullable|string',
            'ghc_state' => 'required|string',
            'ghc_district' => 'required|string',
            'ghc_taluka' => 'required|string',
            'ghc_address' => 'required|string',
            'ghc_pincode' => 'required|digits:6',
            'dealer_name' => 'required|string',
            'dealer_id' => 'required|string',
            'dealer_mobile' => 'required|string',
            'ghc_creation_month' => 'required|string',
            'ghc_date' => 'required|string',
            'quantity_in_mt' => 'nullable|string',
            'ghc_quantity' => 'nullable|string',
            'expected_felicitation_date' => 'required|string',
            'actual_felicitation_date' => 'required|string',
            'image_url' => 'nullable|string',
            'zone' => 'required|string',
            'status' => 'required|string',
            'created' => 'required|string',
            'updated' => 'nullable|string',
            'first_purchase_date' => 'required|string',
            'created_date_time' => 'nullable|string',
            'updated_date_time' => 'nullable|string',
        ]);

        // Always update the updated_date_time when updating a record
        $validated['updated_date_time'] = now();

        $goldenHome->update($validated);

        return redirect()->route('golden-homes.index');
    }

    public function destroy(GoldenHomes $goldenHome)
    {
        $goldenHome->delete();

        return redirect()->route('golden-homes.index');
    }
}
