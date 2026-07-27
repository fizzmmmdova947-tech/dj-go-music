<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class EquipmentResource extends JsonResource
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
            'category' => $this->category ?? '',
            'description' => $this->description ?? '',
            'specs' => $this->specs ?? [],
            'iconName' => $this->icon_name ?? 'Disc3',
            'imageUrl' => Storage::disk('public')->url($this->image_path),
            'sortOrder' => $this->sort_order,
            'isActive' => $this->is_active,
            'createdAt' => $this->created_at?->toJSON(),
        ];
    }
}
