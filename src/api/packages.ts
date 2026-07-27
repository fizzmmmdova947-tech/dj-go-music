import { apiClient } from './client';
import {
  ApiItemResponse,
  ApiListResponse,
  PackageItem,
  CreatePackagePayload,
  UpdatePackagePayload,
} from '../types';

// NOTE: packages currently come from static mock data (PACKAGES_DATA in
// data/mockData.ts). These endpoints are prepared for when that is
// replaced by the Laravel API — not wired up to the UI yet.

export const getPackages = async (): Promise<PackageItem[]> => {
  const { data } = await apiClient.get<ApiListResponse<PackageItem>>('/packages');
  return data.data;
};

export const getPackage = async (id: string): Promise<PackageItem> => {
  const { data } = await apiClient.get<ApiItemResponse<PackageItem>>(`/packages/${id}`);
  return data.data;
};

export const createPackage = async (payload: CreatePackagePayload): Promise<PackageItem> => {
  const { data } = await apiClient.post<ApiItemResponse<PackageItem>>('/packages', payload);
  return data.data;
};

export const updatePackage = async (
  id: string,
  payload: UpdatePackagePayload
): Promise<PackageItem> => {
  const { data } = await apiClient.patch<ApiItemResponse<PackageItem>>(`/packages/${id}`, payload);
  return data.data;
};

export const deletePackage = async (id: string): Promise<void> => {
  await apiClient.delete(`/packages/${id}`);
};
