<?php

use App\Http\Controllers\FrontEndControllr;
use Illuminate\Support\Facades\Route;


Route::get('/', function () {
    return view('welcome');
});

Route::fallback([FrontEndControllr::class, 'index']);
Route::get('/', [FrontEndControllr::class, 'index'])->middleware('verify.shopify')->name('home');


   