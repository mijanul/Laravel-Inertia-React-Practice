<?php

// Put your CSV file in the same folder as this file
$csvFile = 'golden-homes-5001-50000.csv';  // Change this to your actual CSV filename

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
        DB::table('golden_homes')->insert([
            'ghc_name' => $data['ghc_name'] ?? '',
            'ghc_mobile' => $data['ghc_mobile'] ?? '',
            'distributor_name' => $data['distributor_name'] ?? '',
            'distributor_id' => !empty($data['distributor_id']) ? (int)$data['distributor_id'] : null,
            'mapped_aso_name' => $data['mapped_aso_name'] ?? '',
            'mapped_aso_mobile' => $data['mapped_aso_mobile'] ?? '',
            'ghc_state' => $data['ghc_state'] ?? '',
            'ghc_district' => $data['ghc_district'] ?? '',
            'ghc_taluka' => $data['ghc_taluka'] ?? '',
            'ghc_address' => $data['ghc_address'] ?? '',
            'ghc_pincode' => $data['ghc_pincode'] ?? '',
            'dealer_name' => $data['dealer_name'] ?? '',
            'dealer_id' => $data['dealer_id'] ?? '',
            'dealer_mobile' => $data['dealer_mobile'] ?? '',
            'ghc_creation_month' => $data['ghc_creation_month'] ?? '',
            'ghc_date' => (empty($data['ghc_date']) || strtolower($data['ghc_date']) === 'null') ? null : $data['ghc_date'],
            'quantity_in_mt' => !empty($data['quantity_in_mt']) ? (float)$data['quantity_in_mt'] : null,
            'ghc_quantity' => !empty($data['ghc_quantity']) ? (float)$data['ghc_quantity'] : null,
            'expected_felicitation_date' => (empty($data['expected_felicitation_date']) || strtolower($data['expected_felicitation_date']) === 'null') ? null : $data['expected_felicitation_date'],
            'actual_felicitation_date' => (empty($data['actual_felicitation_date']) || strtolower($data['actual_felicitation_date']) === 'null') ? null : $data['actual_felicitation_date'],
            'image_url' => $data['image_url'] ?? '',
            'zone' => $data['zone'] ?? '',
            'status' => $data['status'] ?? '',
            'created' => $data['created'] ?? '',
            'updated' => $data['updated'] ?? '',
            'first_purchase_date' => (empty($data['first_purchase_date']) || strtolower($data['first_purchase_date']) === 'null') ? null : $data['first_purchase_date'],
            'created_date_time' => (empty($data['created_date_time']) || strtolower($data['created_date_time']) === 'null') ? null : $data['created_date_time'],
            'updated_date_time' => (empty($data['updated_date_time']) || strtolower($data['updated_date_time']) === 'null' || trim($data['updated_date_time']) === '') ? null : $data['updated_date_time'],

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
