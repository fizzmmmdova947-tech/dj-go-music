<?php

use App\Http\Controllers\Api\V1\BookingController;
use App\Http\Controllers\Api\V1\EquipmentController;
use App\Http\Controllers\Api\V1\PackageController;
use App\Http\Controllers\Api\V1\PhotoController;
use App\Http\Controllers\Api\V1\VideoController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::prefix('v1')->group(function () {
    Route::get('bookings', [BookingController::class, 'index']);
    Route::get('bookings/{booking}', [BookingController::class, 'show']);
    Route::post('bookings', [BookingController::class, 'store']);
    Route::patch('bookings/{booking}/status', [BookingController::class, 'updateStatus']);
    Route::delete('bookings/{booking}', [BookingController::class, 'destroy']);

    Route::prefix('portfolio')->group(function () {
        Route::get('photos', [PhotoController::class, 'index']);
        Route::post('photos', [PhotoController::class, 'store']);
        Route::get('photos/{photo}', [PhotoController::class, 'show']);
        Route::put('photos/{photo}', [PhotoController::class, 'update']);
        Route::delete('photos/{photo}', [PhotoController::class, 'destroy']);

        Route::get('videos', [VideoController::class, 'index']);
        Route::post('videos', [VideoController::class, 'store']);
        Route::get('videos/{video}', [VideoController::class, 'show']);
        Route::put('videos/{video}', [VideoController::class, 'update']);
        Route::delete('videos/{video}', [VideoController::class, 'destroy']);
    });

    Route::get('equipment', [EquipmentController::class, 'index']);
    Route::post('equipment', [EquipmentController::class, 'store']);
    Route::get('equipment/{equipment}', [EquipmentController::class, 'show']);
    Route::put('equipment/{equipment}', [EquipmentController::class, 'update']);
    Route::delete('equipment/{equipment}', [EquipmentController::class, 'destroy']);

    Route::get('packages', [PackageController::class, 'index']);
    Route::post('packages', [PackageController::class, 'store']);
    Route::get('packages/{package}', [PackageController::class, 'show']);
    Route::patch('packages/{package}', [PackageController::class, 'update']);
    Route::delete('packages/{package}', [PackageController::class, 'destroy']);
});
