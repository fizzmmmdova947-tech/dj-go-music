<?php

use App\Enums\BookingStatus;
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
        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('phone');
            $table->string('whatsapp')->nullable();
            $table->string('email');
            $table->string('event_type');
            $table->date('event_date');
            $table->string('location')->nullable();
            $table->string('package_id')->nullable();
            $table->string('estimated_guests')->nullable();
            $table->string('music_preferences')->nullable();
            $table->text('message')->nullable();
            $table->string('status')->default(BookingStatus::Pending->value);
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->index('status');
            $table->index('event_date');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bookings');
    }
};
