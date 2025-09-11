<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class GoldenHomes extends Model
{
    public $timestamps = false;

    protected $fillable = [
        'ghc_name',
        'ghc_mobile',
        'distributor_name',
        'distributor_id',
        'mapped_aso_name',
        'mapped_aso_mobile',
        'ghc_state',
        'ghc_district',
        'ghc_taluka',
        'ghc_address',
        'ghc_pincode',
        'dealer_name',
        'dealer_id',
        'dealer_mobile',
        'ghc_creation_month',
        'ghc_date',
        'quantity_in_mt',
        'ghc_quantity',
        'expected_felicitation_date',
        'actual_felicitation_date',
        'image_url',
        'zone',
        'status',
        'created',
        'updated',
        'first_purchase_date',
        'created_date_time',
        'updated_date_time',
    ];
}
