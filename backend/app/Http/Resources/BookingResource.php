<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BookingResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => (string) $this->id,
            'name' => $this->name,
            'phone' => $this->phone,
            'whatsapp' => $this->whatsapp,
            'email' => $this->email,
            'eventType' => $this->event_type,
            'eventDate' => $this->event_date?->format('Y-m-d'),
            'location' => $this->location,
            'packageId' => $this->package_id,
            'estimatedGuests' => $this->estimated_guests,
            'musicPreferences' => $this->music_preferences,
            'message' => $this->message,
            'status' => $this->status->value,
            'notes' => $this->notes,
            'createdAt' => $this->created_at?->toJSON(),
        ];
    }
}
