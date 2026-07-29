<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PackageResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * Keys match the frontend's PackageItem type (src/types/package.ts)
     * exactly, so this can be dropped in as the response for
     * src/api/packages.ts without changing the frontend's data shape.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'subtitle' => $this->subtitle,
            'startingPrice' => $this->starting_price,
            'durationHours' => $this->duration_hours,
            'popular' => $this->popular,
            'category' => $this->category,
            'features' => $this->features ?? [],
            'gifts' => $this->gifts,
            'notIncluded' => $this->not_included,
            'idealFor' => $this->ideal_for,
            'sortOrder' => $this->sort_order,
        ];
    }
}
