<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('golden_homes', function (Blueprint $table) {
            $table->id();
            $table->string('ghc_name')->nullable();
            $table->string('ghc_mobile', 20)->nullable();
            $table->string('distributor_name')->nullable();
            $table->unsignedBigInteger('distributor_id')->nullable();
            $table->string('mapped_aso_name')->nullable();
            $table->string('mapped_aso_mobile', 20)->nullable();
            $table->string('ghc_state')->nullable();
            $table->string('ghc_district')->nullable();
            $table->string('ghc_taluka')->nullable();
            $table->string('ghc_address')->nullable();
            $table->string('ghc_pincode', 10)->nullable();
            $table->string('dealer_name')->nullable();
            $table->string('dealer_id')->nullable();
            $table->string('dealer_mobile', 20)->nullable();
            $table->string('ghc_creation_month')->nullable();
            $table->date('ghc_date')->nullable();
            $table->float('quantity_in_mt')->nullable();
            $table->float('ghc_quantity')->nullable();
            $table->date('expected_felicitation_date')->nullable();
            $table->date('actual_felicitation_date')->nullable();
            $table->string('image_url')->nullable();
            $table->string('zone')->nullable();
            $table->string('status')->nullable();
            $table->string('created')->nullable();
            $table->string('updated')->nullable();
            $table->date('first_purchase_date')->nullable();
            $table->dateTime('created_date_time')->nullable();
            $table->dateTime('updated_date_time')->nullable();
        });
       
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('golden_homes');
    }
};
