import { apiClient, resolveMediaUrl } from './client';
import {
  ApiItemResponse,
  ApiListResponse,
  EquipmentItem,
  CreateEquipmentPayload,
  UpdateEquipmentPayload,
} from '../types';

// Equipment showcase (the "Equipment" section), backed by the Laravel
// Equipment API (Equipment model, storage-backed image uploads). Reuses the
// same upload pattern as the Portfolio photo/video endpoints.

const BASE_PATH = '/v1/equipment';

const toFormData = (payload: Partial<CreateEquipmentPayload>): FormData => {
  const formData = new FormData();
  if (payload.name !== undefined) formData.append('name', payload.name);
  if (payload.image) formData.append('image', payload.image);
  return formData;
};

// The API should return an absolute imageUrl, but resolve it defensively in
// case a relative storage path ever comes through.
const mapEquipment = (item: EquipmentItem): EquipmentItem => ({
  ...item,
  imageUrl: resolveMediaUrl(item.imageUrl) ?? item.imageUrl,
});

export const getEquipment = async (): Promise<EquipmentItem[]> => {
  const { data } = await apiClient.get<ApiListResponse<EquipmentItem>>(BASE_PATH);
  return data.data.map(mapEquipment);
};

export const getEquipmentItem = async (id: string): Promise<EquipmentItem> => {
  const { data } = await apiClient.get<ApiItemResponse<EquipmentItem>>(`${BASE_PATH}/${id}`);
  return mapEquipment(data.data);
};

export const createEquipment = async (payload: CreateEquipmentPayload): Promise<EquipmentItem> => {
  const { data } = await apiClient.post<ApiItemResponse<EquipmentItem>>(BASE_PATH, toFormData(payload), {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return mapEquipment(data.data);
};

export const updateEquipment = async (
  id: string,
  payload: UpdateEquipmentPayload
): Promise<EquipmentItem> => {
  // PHP does not populate uploaded files for native PUT requests, so file
  // updates are sent as POST with a Laravel _method=PUT override.
  const formData = toFormData(payload);
  formData.append('_method', 'PUT');
  const { data } = await apiClient.post<ApiItemResponse<EquipmentItem>>(`${BASE_PATH}/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return mapEquipment(data.data);
};

export const deleteEquipment = async (id: string): Promise<void> => {
  await apiClient.delete(`${BASE_PATH}/${id}`);
};
