<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Package extends Model
{
    use HasFactory;

    protected $table = 'packages';

    public $incrementing = false;

    protected $keyType = 'string';

    protected $fillable = [
        'id',
        'name',
        'subtitle',
        'category',
        'starting_price',
        'duration_hours',
        'popular',
        'ideal_for',
        'features',
        'gifts',
        'not_included',
        'sort_order',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'starting_price' => 'integer',
            'duration_hours' => 'integer',
            'popular' => 'boolean',
            'features' => 'array',
            'gifts' => 'array',
            'not_included' => 'array',
            'sort_order' => 'integer',
            'is_active' => 'boolean',
        ];
    }
}
