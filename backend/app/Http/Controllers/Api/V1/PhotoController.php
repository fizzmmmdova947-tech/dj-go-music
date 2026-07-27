<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePhotoRequest;
use App\Http\Requests\UpdatePhotoRequest;
use App\Http\Resources\PhotoResource;
use App\Models\Photo;
use App\Services\MediaUploadService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class PhotoController extends Controller
{
    protected const DIRECTORY = 'portfolio/photos';

    public function __construct(protected MediaUploadService $mediaUploadService)
    {
    }

    /**
     * Display a listing of the resource.
     */
    public function index(): AnonymousResourceCollection
    {
        $photos = Photo::query()->orderBy('sort_order')->orderByDesc('created_at')->paginate();

        return PhotoResource::collection($photos);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StorePhotoRequest $request): JsonResponse
    {
        $attributes = $request->mappedAttributes();
        $attributes['image_path'] = $this->mediaUploadService->store($request->file('image'), self::DIRECTORY);

        $photo = Photo::create($attributes);

        return (new PhotoResource($photo))
            ->response()
            ->setStatusCode(Response::HTTP_CREATED);
    }

    /**
     * Display the specified resource.
     */
    public function show(Photo $photo): PhotoResource
    {
        return new PhotoResource($photo);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdatePhotoRequest $request, Photo $photo): PhotoResource
    {
        $attributes = $request->mappedAttributes();

        if ($request->hasFile('image')) {
            $this->mediaUploadService->delete($photo->image_path);
            $attributes['image_path'] = $this->mediaUploadService->store($request->file('image'), self::DIRECTORY);
        }

        $photo->update($attributes);

        return new PhotoResource($photo);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Photo $photo): Response
    {
        $this->mediaUploadService->delete($photo->image_path);
        $photo->delete();

        return response()->noContent();
    }
}
