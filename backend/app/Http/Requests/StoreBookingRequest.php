<?php

namespace App\Http\Requests;

use App\Enums\BookingStatus;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreBookingRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:50'],
            'whatsapp' => ['nullable', 'string', 'max:50'],
            'email' => ['required', 'email', 'max:255'],
            'eventType' => ['required', 'string', 'max:255'],
            'eventDate' => ['required', 'date'],
            'location' => ['nullable', 'string', 'max:255'],
            'packageId' => ['nullable', 'string', 'max:255'],
            'estimatedGuests' => ['nullable', 'string', 'max:255'],
            'musicPreferences' => ['nullable', 'string', 'max:1000'],
            'message' => ['nullable', 'string', 'max:2000'],
        ];
    }

    /**
     * Map the validated camelCase payload to the model's snake_case columns.
     */
    public function mappedAttributes(): array
    {
        $validated = $this->validated();

        return [
            'name' => $validated['name'],
            'phone' => $validated['phone'],
            'whatsapp' => $validated['whatsapp'] ?? null,
            'email' => $validated['email'],
            'event_type' => $validated['eventType'],
            'event_date' => $validated['eventDate'],
            'location' => $validated['location'] ?? null,
            'package_id' => $validated['packageId'] ?? null,
            'estimated_guests' => $validated['estimatedGuests'] ?? null,
            'music_preferences' => $validated['musicPreferences'] ?? null,
            'message' => $validated['message'] ?? null,
            'status' => BookingStatus::Pending,
        ];
    }
}
