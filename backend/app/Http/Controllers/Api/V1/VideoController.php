<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreVideoRequest;
use App\Http\Requests\UpdateVideoRequest;
use App\Http\Resources\VideoResource;
use App\Models\Video;
use App\Services\MediaUploadService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class VideoController extends Controller
{
    protected const VIDEO_DIRECTORY = 'portfolio/videos';

    protected const THUMBNAIL_DIRECTORY = 'portfolio/thumbnails';

    public function __construct(protected MediaUploadService $mediaUploadService)
    {
    }

    /**
     * Display a listing of the resource.
     */
    public function index(): AnonymousResourceCollection
    {
        $videos = Video::query()->orderBy('sort_order')->orderByDesc('created_at')->paginate();

        return VideoResource::collection($videos);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreVideoRequest $request): JsonResponse
    {
        $attributes = $request->mappedAttributes();

        if ($request->hasFile('video')) {
            $attributes['video_path'] = $this->mediaUploadService->store($request->file('video'), self::VIDEO_DIRECTORY);
        }

        $attributes['thumbnail_path'] = $this->mediaUploadService->store($request->file('thumbnail'), self::THUMBNAIL_DIRECTORY);

        $video = Video::create($attributes);

        return (new VideoResource($video))
            ->response()
            ->setStatusCode(Response::HTTP_CREATED);
    }

    /**
     * Display the specified resource.
     */
    public function show(Video $video): VideoResource
    {
        return new VideoResource($video);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateVideoRequest $request, Video $video): VideoResource
    {
        $attributes = $request->mappedAttributes();

        if ($request->hasFile('video')) {
            $this->mediaUploadService->delete($video->video_path);
            $attributes['video_path'] = $this->mediaUploadService->store($request->file('video'), self::VIDEO_DIRECTORY);
            $attributes['video_url'] = null;
        } elseif (array_key_exists('video_url', $attributes) && $video->video_path) {
            // Switching from an uploaded file to an external URL: drop the stored file.
            $this->mediaUploadService->delete($video->video_path);
            $attributes['video_path'] = null;
        }

        if ($request->hasFile('thumbnail')) {
            $this->mediaUploadService->delete($video->thumbnail_path);
            $attributes['thumbnail_path'] = $this->mediaUploadService->store($request->file('thumbnail'), self::THUMBNAIL_DIRECTORY);
        }

        $video->update($attributes);

        return new VideoResource($video);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Video $video): Response
    {
        $this->mediaUploadService->delete($video->video_path);
        $this->mediaUploadService->delete($video->thumbnail_path);
        $video->delete();

        return response()->noContent();
    }
}
