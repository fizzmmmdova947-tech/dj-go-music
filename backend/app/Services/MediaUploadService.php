<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class MediaUploadService
{
    protected string $disk = 'public';

    /**
     * Store an uploaded file on the public disk and return its stored path.
     */
    public function store(UploadedFile $file, string $directory): string
    {
        return $file->store($directory, $this->disk);
    }

    /**
     * Delete a previously stored file from the public disk, if it exists.
     */
    public function delete(?string $path): void
    {
        if ($path !== null && Storage::disk($this->disk)->exists($path)) {
            Storage::disk($this->disk)->delete($path);
        }
    }

    /**
     * Resolve the public URL for a stored path.
     */
    public function url(?string $path): ?string
    {
        return $path !== null ? Storage::disk($this->disk)->url($path) : null;
    }
}
