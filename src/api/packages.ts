import { apiClient } from './client';
import {
  ApiItemResponse,
  ApiListResponse,
  PackageItem,
  CreatePackagePayload,
  UpdatePackagePayload,
} from '../types';

// Packages are now backed by the Laravel API (Package model, seeded from the
// same data that used to live only in PACKAGES_DATA). Managed from the React
// admin panel's Paketlər tab via the CRUD endpoints below.

const BASE_PATH = '/v1/packages';

// Packages.tsx falls back to PACKAGES_DATA on any failure, so a hung request
// shouldn't be left open indefinitely.
const LIST_TIMEOUT_MS = 8000;

export const getPackages = async (): Promise<PackageItem[]> => {
  const { data } = await apiClient.get<ApiListResponse<PackageItem>>(BASE_PATH, {
    timeout: LIST_TIMEOUT_MS,
  });
  return data.data;
};

export const getPackage = async (id: string): Promise<PackageItem> => {
  const { data } = await apiClient.get<ApiItemResponse<PackageItem>>(`${BASE_PATH}/${id}`);
  return data.data;
};

export const createPackage = async (payload: CreatePackagePayload): Promise<PackageItem> => {
  const { data } = await apiClient.post<ApiItemResponse<PackageItem>>(BASE_PATH, payload);
  return data.data;
};

export const updatePackage = async (
  id: string,
  payload: UpdatePackagePayload
): Promise<PackageItem> => {
  const { data } = await apiClient.patch<ApiItemResponse<PackageItem>>(`${BASE_PATH}/${id}`, payload);
  return data.data;
};

export const deletePackage = async (id: string): Promise<void> => {
  await apiClient.delete(`${BASE_PATH}/${id}`);
};
