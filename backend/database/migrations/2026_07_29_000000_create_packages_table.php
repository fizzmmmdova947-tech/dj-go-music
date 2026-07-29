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
        Schema::create('packages', function (Blueprint $table) {
            // String primary key (not auto-increment) so seeded rows can reuse
            // the exact ids already in use as bookings.package_id (e.g.
            // 'pkg-disko-500'), keeping every existing/future booking valid
            // without any remapping.
            $table->string('id')->primary();
            $table->string('name');
            $table->string('subtitle');
            $table->string('category')->nullable();
            $table->unsignedInteger('starting_price');
            $table->unsignedInteger('duration_hours')->nullable();
            $table->boolean('popular')->default(false);
            $table->text('ideal_for');
            $table->json('features');
            $table->json('gifts')->nullable();
            $table->json('not_included')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->index(['is_active', 'sort_order']);
            $table->index('category');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('packages');
    }
};
