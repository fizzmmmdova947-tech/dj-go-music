<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreEquipmentRequest;
use App\Http\Requests\UpdateEquipmentRequest;
use App\Http\Resources\EquipmentResource;
use App\Models\Equipment;
use App\Services\MediaUploadService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class EquipmentController extends Controller
{
    protected const DIRECTORY = 'equipment';

    public function __construct(protected MediaUploadService $mediaUploadService)
    {
    }

    /**
     * Display a listing of the resource.
     */
    public function index(): AnonymousResourceCollection
    {
        $equipment = Equipment::query()->orderBy('sort_order')->orderByDesc('created_at')->paginate();

        return EquipmentResource::collection($equipment);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreEquipmentRequest $request): JsonResponse
    {
        $attributes = $request->mappedAttributes();
        $attributes['image_path'] = $this->mediaUploadService->store($request->file('image'), self::DIRECTORY);

        $equipment = Equipment::create($attributes);

        return (new EquipmentResource($equipment))
            ->response()
            ->setStatusCode(Response::HTTP_CREATED);
    }

    /**
     * Display the specified resource.
     */
    public function show(Equipment $equipment): EquipmentResource
    {
        return new EquipmentResource($equipment);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateEquipmentRequest $request, Equipment $equipment): EquipmentResource
    {
        $attributes = $request->mappedAttributes();

        if ($request->hasFile('image')) {
            $this->mediaUploadService->delete($equipment->image_path);
            $attributes['image_path'] = $this->mediaUploadService->store($request->file('image'), self::DIRECTORY);
        }

        $equipment->update($attributes);

        return new EquipmentResource($equipment);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Equipment $equipment): Response
    {
        $this->mediaUploadService->delete($equipment->image_path);
        $equipment->delete();

        return response()->noContent();
    }
}
