<?php

use Illuminate\Support\Facades\Route;

Route::get('/php/health', function () {
    return response()->json([
        'service' => 'laravel-php',
        'framework' => app()->version(),
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
    ]);
});

Route::get('/php/compute', function () {
    $checksum = 0;
    for ($i = 0; $i < 100000; $i++) {
        $checksum = ($checksum + (($i * 17) % 997)) % 1000003;
    }

    return response()->json([
        'service' => 'laravel-php',
        'status' => 'ok',
        'iterations' => 100000,
        'checksum' => $checksum,
        'timestamp' => now()->toISOString(),
    ]);
});
