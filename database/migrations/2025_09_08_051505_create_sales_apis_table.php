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
        Schema::create('sales_apis', function (Blueprint $table) {
            $table->id();
            $table->string('customer_name');
            $table->string('customer_mobile', 20);
            $table->string('distributor_name');
            $table->string('distributor_id');
            $table->string('mapped_aso_name');
            $table->string('mapped_aso_mobile', 20);
            $table->string('customer_state');
            $table->string('customer_district');
            $table->string('customer_taluka');
            $table->string('address');
            $table->string('customer_pincode', 10);
            $table->string('dealer_name');
            $table->string('dealer_code');
            $table->string('dealer_mobile', 20);
            $table->date('date_of_purchase')->nullable();
            $table->string('created_month');
            $table->dateTime('created_date');
            $table->date('last_modification_date');
            $table->decimal('quantity_in_mt', 10, 5);
            $table->string('customer_zone')->nullable();
            $table->dateTime('create_date');
            $table->dateTime('update_date')->nullable();
            $table->timestamps();
        });
       
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('sales_apis');
    }
};
