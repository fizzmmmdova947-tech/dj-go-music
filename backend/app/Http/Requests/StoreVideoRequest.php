<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreVideoRequest extends FormRequest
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
            'title' => ['required', 'string', 'max:255'],
            'category' => ['required', 'string', 'max:255'],
            'video' => ['required_without:video_url', 'nullable', 'file', 'mimes:mp4,mov,avi,webm', 'max:102400'],
            'video_url' => ['required_without:video', 'nullable', 'url', 'max:2048'],
            'thumbnail' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:8192'],
            'duration' => ['nullable', 'string', 'max:50'],
            'views' => ['nullable', 'string', 'max:50'],
            'location' => ['nullable', 'string', 'max:255'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['nullable', 'boolean'],
        ];
    }

    /**
     * Non-file attributes mapped to the model's columns.
     */
    public function mappedAttributes(): array
    {
        $validated = $this->validated();

        return [
            'title' => $validated['title'],
            'category' => $validated['category'],
            'video_url' => $validated['video_url'] ?? null,
            'duration' => $validated['duration'] ?? null,
            'views' => $validated['views'] ?? null,
            'location' => $validated['location'] ?? null,
            'sort_order' => $validated['sort_order'] ?? 0,
            'is_active' => filter_var($validated['is_active'] ?? true, FILTER_VALIDATE_BOOLEAN),
        ];
    }
}
