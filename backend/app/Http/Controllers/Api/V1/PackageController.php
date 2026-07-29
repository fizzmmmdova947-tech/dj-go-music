<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePackageRequest;
use App\Http\Requests\UpdatePackageRequest;
use App\Http\Resources\PackageResource;
use App\Models\Package;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Str;

class PackageController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * Not paginated (unlike Equipment/Photo/Video): the frontend renders the
     * full package list in one filterable grid with no pagination UI, so
     * truncating to Laravel's default page size would silently hide packages.
     */
    public function index(): AnonymousResourceCollection
    {
        $packages = Package::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('starting_price')
            ->get();

        return PackageResource::collection($packages);
    }

    /**
     * Display the specified resource.
     */
    public function show(Package $package): PackageResource
    {
        return new PackageResource($package);
    }

    /**
     * Store a newly created resource in storage.
     *
     * The id is a string primary key (not auto-increment, see the packages
     * migration), so it is generated here from the name rather than accepted
     * from the client.
     */
    public function store(StorePackageRequest $request): JsonResponse
    {
        $attributes = $request->mappedAttributes();
        $attributes['id'] = $this->generateId($attributes['name']);
        $attributes['sort_order'] ??= (int) (Package::max('sort_order') ?? -1) + 1;

        $package = Package::create($attributes);

        return (new PackageResource($package))
            ->response()
            ->setStatusCode(Response::HTTP_CREATED);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdatePackageRequest $request, Package $package): PackageResource
    {
        $package->update($request->mappedAttributes());

        return new PackageResource($package);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Package $package): Response
    {
        $package->delete();

        return response()->noContent();
    }

    /**
     * Slugify the name into a stable id, disambiguating collisions with a
     * numeric suffix (e.g. 'pkg-vip-paket', 'pkg-vip-paket-2', ...).
     */
    private function generateId(string $name): string
    {
        $slug = 'pkg-' . Str::slug($name);
        $id = $slug;
        $suffix = 2;

        while (Package::whereKey($id)->exists()) {
            $id = "{$slug}-{$suffix}";
            $suffix++;
        }

        return $id;
    }
}
