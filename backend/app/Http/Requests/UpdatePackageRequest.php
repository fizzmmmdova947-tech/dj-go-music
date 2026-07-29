<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UpdatePackageRequest extends FormRequest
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
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'subtitle' => ['sometimes', 'required', 'string', 'max:255'],
            'category' => ['sometimes', 'nullable', 'string', 'max:255'],
            'startingPrice' => ['sometimes', 'required', 'integer', 'min:0'],
            'durationHours' => ['sometimes', 'nullable', 'integer', 'min:0'],
            'popular' => ['sometimes', 'boolean'],
            'idealFor' => ['sometimes', 'required', 'string', 'max:1000'],
            'features' => ['sometimes', 'required', 'array', 'min:1'],
            'features.*' => ['string', 'max:500'],
            'gifts' => ['sometimes', 'nullable', 'array'],
            'gifts.*' => ['string', 'max:500'],
            'notIncluded' => ['sometimes', 'nullable', 'array'],
            'notIncluded.*' => ['string', 'max:500'],
            'sortOrder' => ['sometimes', 'integer', 'min:0'],
        ];
    }

    /**
     * Non-id attributes mapped to the model's snake_case columns, only
     * including keys that were actually present in the request.
     */
    public function mappedAttributes(): array
    {
        $validated = $this->validated();
        $attributes = [];

        $map = [
            'name' => 'name',
            'subtitle' => 'subtitle',
            'category' => 'category',
            'startingPrice' => 'starting_price',
            'durationHours' => 'duration_hours',
            'idealFor' => 'ideal_for',
            'features' => 'features',
            'gifts' => 'gifts',
            'notIncluded' => 'not_included',
            'sortOrder' => 'sort_order',
        ];

        foreach ($map as $inputKey => $column) {
            if (array_key_exists($inputKey, $validated)) {
                $attributes[$column] = $validated[$inputKey];
            }
        }

        if (array_key_exists('popular', $validated)) {
            $attributes['popular'] = filter_var($validated['popular'], FILTER_VALIDATE_BOOLEAN);
        }

        return $attributes;
    }
}
