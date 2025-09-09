<?php

// Put your CSV file in the same folder as this file
$csvFile = 'sql.csv';  // Change this to your actual CSV filename

// Check if file exists
if (!file_exists($csvFile)) {
    echo "CSV file '$csvFile' not found!\n";
    echo "Please put your CSV file in the same folder as this script.\n";
    exit;
}

// Load Laravel
require_once 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

// Read CSV
$csvData = array_map('str_getcsv', file($csvFile));
$headers = array_shift($csvData); // Get first row (column names)

echo "CSV Headers found: " . implode(', ', $headers) . "\n";
echo "Found " . count($csvData) . " rows to import...\n";

$successCount = 0;
$errorCount = 0;

// Import each row
foreach ($csvData as $index => $row) {
    try {
        $data = array_combine($headers, $row);
        
        // Insert into database - MODIFY THESE MAPPINGS BASED ON YOUR CSV COLUMNS
        DB::table('sales_apis')->insert([
            'customer_name' => $data['customer_name'] ?? '',
            'customer_mobile' => $data['customer_mobile'] ?? '',
            'distributor_name' => $data['distributor_name'] ?? '',
            'distributor_id' => $data['distributor_id'] ?? '',
            'mapped_aso_name' => $data['mapped_aso_name'] ?? '',
            'mapped_aso_mobile' => $data['mapped_aso_mobile'] ?? '',
            'customer_state' => $data['customer_state'] ?? '',
            'customer_district' => $data['customer_district'] ?? '',
            'customer_taluka' => $data['customer_taluka'] ?? '',
            'address' => $data['address'] ?? '',
            'customer_pincode' => $data['customer_pincode'] ?? '',
            'dealer_name' => $data['dealer_name'] ?? '',
            'dealer_code' => $data['dealer_code'] ?? '',
            'dealer_mobile' => $data['dealer_mobile'] ?? '',
            'date_of_purchase' => !empty($data['date_of_purchase']) ? Carbon::parse($data['date_of_purchase'])->format('Y-m-d') : null,
            'created_month' => $data['created_month'] ?? '',
            'created_date' => !empty($data['created_date']) ? Carbon::parse($data['created_date']) : now(),
            'last_modification_date' => !empty($data['last_modification_date']) ? Carbon::parse($data['last_modification_date'])->format('Y-m-d') : now()->format('Y-m-d'),
            'quantity_in_mt' => $data['quantity_in_mt'] ?? 0,
            'customer_zone' => $data['customer_zone'] ?? null,
            'create_date' => !empty($data['create_date']) ? Carbon::parse($data['create_date']) : now(),
            'update_date' => !empty($data['update_date']) ? Carbon::parse($data['update_date']) : null,
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        
        $successCount++;
        
        // Show progress every 100 rows
        if (($index + 1) % 100 == 0) {
            echo "Processed " . ($index + 1) . " rows...\n";
        }
        
    } catch (Exception $e) {
        $errorCount++;
        echo "Error on row " . ($index + 2) . ": " . $e->getMessage() . "\n";
    }
}

echo "\nImport completed!\n";
echo "Successfully imported: $successCount rows\n";
echo "Errors: $errorCount rows\n";
echo "Total processed: " . count($csvData) . " rows\n";