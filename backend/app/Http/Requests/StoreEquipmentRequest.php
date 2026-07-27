<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreEquipmentRequest extends FormRequest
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
            'image' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:8192'],
            'category' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:1000'],
            'specs' => ['nullable', 'array'],
            'specs.*' => ['string', 'max:255'],
            'icon_name' => ['nullable', 'string', 'max:100'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['nullable', 'boolean'],
        ];
    }

    /**
     * Non-file attributes mapped to the model's columns.
     *
     * The admin UI only collects name + image; category/description/specs/
     * icon_name are not exposed there, so sensible defaults are applied when
     * they are absent from the request.
     */
    public function mappedAttributes(): array
    {
        $validated = $this->validated();

        return [
            'name' => $validated['name'],
            'category' => $validated['category'] ?? 'Avadanlıq',
            'description' => $validated['description'] ?? '',
            'specs' => $validated['specs'] ?? [],
            'icon_name' => $validated['icon_name'] ?? 'Disc3',
            'sort_order' => $validated['sort_order'] ?? 0,
            'is_active' => filter_var($validated['is_active'] ?? true, FILTER_VALIDATE_BOOLEAN),
        ];
    }
}
