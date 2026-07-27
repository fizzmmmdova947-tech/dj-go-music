<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class VideoResource extends JsonResource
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
            'title' => $this->title,
            'category' => $this->category,
            'videoUrl' => $this->video_path
                ? Storage::disk('public')->url($this->video_path)
                : $this->video_url,
            'thumbnail' => $this->thumbnail_path ? Storage::disk('public')->url($this->thumbnail_path) : null,
            'duration' => $this->duration,
            'views' => $this->views,
            'location' => $this->location,
            'sortOrder' => $this->sort_order,
            'isActive' => $this->is_active,
            'createdAt' => $this->created_at?->toJSON(),
        ];
    }
}
