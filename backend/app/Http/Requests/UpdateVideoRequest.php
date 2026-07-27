<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UpdateVideoRequest extends FormRequest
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
            'title' => ['sometimes', 'required', 'string', 'max:255'],
            'category' => ['sometimes', 'required', 'string', 'max:255'],
            'video' => ['nullable', 'file', 'mimes:mp4,mov,avi,webm', 'max:102400'],
            'video_url' => ['nullable', 'url', 'max:2048'],
            'thumbnail' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:8192'],
            'duration' => ['sometimes', 'nullable', 'string', 'max:50'],
            'views' => ['sometimes', 'nullable', 'string', 'max:50'],
            'location' => ['sometimes', 'nullable', 'string', 'max:255'],
            'sort_order' => ['sometimes', 'integer', 'min:0'],
            'is_active' => ['sometimes', 'boolean'],
        ];
    }

    /**
     * Non-file attributes mapped to the model's columns.
     */
    public function mappedAttributes(): array
    {
        $validated = $this->validated();
        $attributes = [];

        foreach (['title', 'category', 'duration', 'views', 'location', 'sort_order'] as $field) {
            if (array_key_exists($field, $validated)) {
                $attributes[$field] = $validated[$field];
            }
        }

        if (array_key_exists('video_url', $validated)) {
            $attributes['video_url'] = $validated['video_url'];
        }

        if (array_key_exists('is_active', $validated)) {
            $attributes['is_active'] = filter_var($validated['is_active'], FILTER_VALIDATE_BOOLEAN);
        }

        return $attributes;
    }
}
