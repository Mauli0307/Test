<?php

use App\Http\Controllers\FrontEndControllr;
use App\Http\Controllers\ProductController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/get', [FrontEndControllr::class, 'getdata'])->middleware('verify.shopify');
Route::post('/create-product', [FrontEndControllr::class, 'createProduct'])->middleware('verify.shopify');
Route::post('/update-product', [FrontEndControllr::class, 'updateProduct'])->middleware('verify.shopify');

Route::post('/save-metafield', [ProductController::class, 'saveBundle'])->middleware(['verify.shopify']);
Route::get('/get-bundles', [ProductController::class, 'getBundles'])->middleware(['verify.shopify']);
Route::delete('/delete-bundle/{id}', [ProductController::class, 'deleteBundle'])->middleware(['verify.shopify']);


