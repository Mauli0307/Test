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
    Schema::create('products', function (Blueprint $table) {
      $table->id();
      $table->json('main_product_id');
       $table->string('session_id');
      $table->json('bundle_products_ids');
      $table->timestamps();
    });
  }

  /**
   * Reverse the migrations.
   */
  public function down(): void
  {
    Schema::dropIfExists('products');
  }
};
