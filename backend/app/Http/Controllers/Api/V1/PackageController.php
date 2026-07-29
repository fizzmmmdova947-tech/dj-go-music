<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\PackageResource;
use App\Models\Package;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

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
}
